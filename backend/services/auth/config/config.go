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

	// JWT
	JWTSecretKey        string
	JWTAccessExpireMin  int
	JWTRefreshExpireDay int

	// OAuth - Google
	GoogleClientID     string
	GoogleClientSecret string
	GoogleRedirectURL  string

	// OAuth - GitHub
	GitHubClientID     string
	GitHubClientSecret string
	GitHubRedirectURL  string

	// Frontend URL for redirect after OAuth
	FrontendURL string

	// CORS
	AllowedOrigins []string
}

func Load() (*Config, error) {
	// Load .env file if exists
	_ = godotenv.Load()

	accessExpire, _ := strconv.Atoi(getEnv("JWT_ACCESS_EXPIRE_MIN", "15"))
	refreshExpire, _ := strconv.Atoi(getEnv("JWT_REFRESH_EXPIRE_DAY", "7"))

	return &Config{
		ServerPort:          getEnv("SERVER_PORT", "8080"),
		ServerHost:          getEnv("SERVER_HOST", "0.0.0.0"),
		DatabaseURL:         getEnv("DATABASE_URL", "postgres://postgres:postgres@localhost:5432/db_auth?sslmode=disable"),
		JWTSecretKey:        getEnv("JWT_SECRET_KEY", "your-super-secret-key-change-in-production"),
		JWTAccessExpireMin:  accessExpire,
		JWTRefreshExpireDay: refreshExpire,
		GoogleClientID:      getEnv("GOOGLE_CLIENT_ID", ""),
		GoogleClientSecret:  getEnv("GOOGLE_CLIENT_SECRET", ""),
		GoogleRedirectURL:   getEnv("GOOGLE_REDIRECT_URL", "http://localhost:8080/api/v1/auth/google/callback"),
		GitHubClientID:      getEnv("GITHUB_CLIENT_ID", ""),
		GitHubClientSecret:  getEnv("GITHUB_CLIENT_SECRET", ""),
		GitHubRedirectURL:   getEnv("GITHUB_REDIRECT_URL", "http://localhost:8080/api/v1/auth/github/callback"),
		FrontendURL:         getEnv("FRONTEND_URL", "http://localhost:3000"),
		AllowedOrigins:      []string{getEnv("FRONTEND_URL", "http://localhost:3000")},
	}, nil
}

func getEnv(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}
