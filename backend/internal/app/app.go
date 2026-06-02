package app

import (
	"context"
	"fmt"
	"os/signal"
	"syscall"
	"time"

	"logistic-platform-estudo/backend/internal/platform/config"
	"logistic-platform-estudo/backend/internal/platform/httpserver"
	"logistic-platform-estudo/backend/pkg/logger"
)

const shutdownTimeout = 5 * time.Second

func Run() error {
	cfg := config.Load()
	log := logger.New()

	server := httpserver.New(cfg.HTTPPort, log)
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
