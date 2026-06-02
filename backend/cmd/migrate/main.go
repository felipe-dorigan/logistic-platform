package main

import (
	"context"
	"flag"
	"log"

	"logistic-platform/backend/internal/platform/config"
	"logistic-platform/backend/internal/platform/database"
	"logistic-platform/backend/internal/platform/migrations"
)

func main() {
	migrationsPath := flag.String("path", "migrations", "path to migration files")
	flag.Parse()

	cfg := config.Load()
	if *migrationsPath != "" {
		cfg.Database.MigrationsPath = *migrationsPath
	}

	db, err := database.Open(cfg.Database)
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()

	if err := migrations.Apply(context.Background(), db, cfg.Database.MigrationsPath); err != nil {
		log.Fatal(err)
	}

	log.Println("migrations applied successfully")
}