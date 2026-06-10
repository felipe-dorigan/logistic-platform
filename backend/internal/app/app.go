package app

import (
	"context"
	"fmt"
	"net/http"
	"os/signal"
	"syscall"
	"time"

	authhandlers "logistic-platform/backend/internal/domain/auth/handlers"
	authrepositories "logistic-platform/backend/internal/domain/auth/repositories"
	authusecases "logistic-platform/backend/internal/domain/auth/usecases"
	"logistic-platform/backend/internal/platform/config"
	"logistic-platform/backend/internal/platform/database"
	"logistic-platform/backend/internal/platform/httpserver"
	"logistic-platform/backend/internal/platform/migrations"
	"logistic-platform/backend/pkg/logger"
)

const shutdownTimeout = 5 * time.Second

func Run() error {
	cfg := config.Load()
	log := logger.New()

	db, err := database.Open(cfg.Database)
	if err != nil {
		return fmt.Errorf("open database: %w", err)
	}
	defer db.Close()

	if err := database.EnsureSchema(context.Background(), db, cfg.Database.Schema); err != nil {
		return fmt.Errorf("ensure schema: %w", err)
	}

	if err := migrations.Apply(context.Background(), db, cfg.Database.MigrationsPath); err != nil {
		return fmt.Errorf("apply migrations: %w", err)
	}

	authRepository := authrepositories.NewPostgresUserRepository(db)
	authService := authusecases.NewService(
		authRepository,
		authusecases.NewBCryptPasswordHasher(),
		authusecases.NewHMACTokenGenerator(cfg.AuthTokenSecret),
	)
	authHandler := authhandlers.New(authService)

	server := httpserver.New(cfg.HTTPPort, log)
	server.RegisterRoutes(func(mux *http.ServeMux) {
		authHandler.RegisterRoutes(mux)
	})
	errCh := make(chan error, 1)

	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()

	go func() {
		errCh <- server.Start()
	}()

	select {
	case err := <-errCh:
		return err
	case <-ctx.Done():
		log.Println("shutdown signal received")
	}

	shutdownCtx, cancel := context.WithTimeout(context.Background(), shutdownTimeout)
	defer cancel()

	if err := server.Shutdown(shutdownCtx); err != nil {
		return fmt.Errorf("shutdown failed: %w", err)
	}

	if err := <-errCh; err != nil {
		return err
	}

	log.Println("server stopped gracefully")
	return nil
}
