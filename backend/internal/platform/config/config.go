package config

import (
	"fmt"
	"os"
	"strconv"
)

const (
	defaultEnv        = "development"
	defaultHTTPPort   = "8080"
	defaultAuthKey    = "development-auth-secret"
	defaultDBHost     = "localhost"
	defaultDBPort     = "5432"
	defaultDBUser     = "postgres"
	defaultDBPassword = "acesse"
	defaultDBName     = "logistic_platform"
	defaultDBSchema   = "logistic"
	defaultDBSSLMode  = "disable"
	defaultMigrations = "migrations"
	defaultMaxOpen    = 10
	defaultMaxIdle    = 5
)

type DatabaseConfig struct {
	Host           string
	Port           string
	User           string
	Password       string
	Name           string
	Schema         string
	SSLMode        string
	MaxOpenConns   int
	MaxIdleConns   int
	MigrationsPath string
}

type Config struct {
	Environment     string
	HTTPPort        string
	AuthTokenSecret string
	Database        DatabaseConfig
}

func Load() Config {
	return Config{
		Environment:     getEnv("APP_ENV", defaultEnv),
		HTTPPort:        getEnv("HTTP_PORT", defaultHTTPPort),
		AuthTokenSecret: getEnv("AUTH_TOKEN_SECRET", defaultAuthKey),
		Database: DatabaseConfig{
			Host:           getEnv("DB_HOST", defaultDBHost),
			Port:           getEnv("DB_PORT", defaultDBPort),
			User:           getEnv("DB_USER", defaultDBUser),
			Password:       getEnv("DB_PASSWORD", defaultDBPassword),
			Name:           getEnv("DB_NAME", defaultDBName),
			Schema:         getEnv("DB_SCHEMA", defaultDBSchema),
			SSLMode:        getEnv("DB_SSLMODE", defaultDBSSLMode),
			MaxOpenConns:   getEnvInt("DB_MAX_OPEN_CONNS", defaultMaxOpen),
			MaxIdleConns:   getEnvInt("DB_MAX_IDLE_CONNS", defaultMaxIdle),
			MigrationsPath: getEnv("DB_MIGRATIONS_PATH", defaultMigrations),
		},
	}
}

func (cfg DatabaseConfig) DSN() string {
	return fmt.Sprintf(
		"postgres://%s:%s@%s:%s/%s?sslmode=%s&search_path=%s,public",
		cfg.User,
		cfg.Password,
		cfg.Host,
		cfg.Port,
		cfg.Name,
		cfg.SSLMode,
		cfg.Schema,
	)
}

func getEnv(key, fallback string) string {
	value := os.Getenv(key)
	if value == "" {
		return fallback
	}

	return value
}

func getEnvInt(key string, fallback int) int {
	value := os.Getenv(key)
	if value == "" {
		return fallback
	}

	parsed, err := strconv.Atoi(value)
	if err != nil {
		return fallback
	}

	return parsed
}
