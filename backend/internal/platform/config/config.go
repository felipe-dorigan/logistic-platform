package config

import "os"

const (
	defaultEnv      = "development"
	defaultHTTPPort = "8080"
)

type Config struct {
	Environment string
	HTTPPort    string
}

func Load() Config {
	return Config{
		Environment: getEnv("APP_ENV", defaultEnv),
		HTTPPort:    getEnv("HTTP_PORT", defaultHTTPPort),
	}
}

func getEnv(key, fallback string) string {
	value := os.Getenv(key)
	if value == "" {
		return fallback
	}

	return value
}
