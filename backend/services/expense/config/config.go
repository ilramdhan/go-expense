package config

import (
	"os"
	"strconv"

	"github.com/joho/godotenv"
)

type Config struct {
	// Server
	ServerPort string
	ServerHost string

	// Database
	DatabaseURL string

	// JWT (for validation only - tokens issued by Auth Service)
	JWTSecretKey string

	// Auth Service URL (for potential internal calls)
	AuthServiceURL string

	// Frontend URL for CORS
	FrontendURL string

	// CORS
	AllowedOrigins []string
}

func Load() (*Config, error) {
	_ = godotenv.Load()

	return &Config{
		ServerPort:     getEnv("SERVER_PORT", "8081"),
		ServerHost:     getEnv("SERVER_HOST", "0.0.0.0"),
		DatabaseURL:    getEnv("DATABASE_URL", "postgres://postgres:postgres@localhost:5432/db_expense?sslmode=disable"),
		JWTSecretKey:   getEnv("JWT_SECRET_KEY", "your-super-secret-key-change-in-production"),
		AuthServiceURL: getEnv("AUTH_SERVICE_URL", "http://localhost:8080"),
		FrontendURL:    getEnv("FRONTEND_URL", "http://localhost:3000"),
		AllowedOrigins: []string{getEnv("FRONTEND_URL", "http://localhost:3000")},
	}, nil
}

func getEnv(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}

func getEnvInt(key string, defaultValue int) int {
	if value := os.Getenv(key); value != "" {
		if intVal, err := strconv.Atoi(value); err == nil {
			return intVal
		}
	}
	return defaultValue
}
