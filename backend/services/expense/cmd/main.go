package main

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/labstack/echo/v4"

	"github.com/ilramdhan/expense-tracker/services/expense/config"
	httpDelivery "github.com/ilramdhan/expense-tracker/services/expense/internal/delivery/http"
	"github.com/ilramdhan/expense-tracker/services/expense/internal/repository"
	"github.com/ilramdhan/expense-tracker/services/expense/internal/usecase"
)

func main() {
	// Load configuration
	cfg, err := config.Load()
	if err != nil {
		log.Fatalf("Failed to load config: %v", err)
	}

	// Connect to database
	ctx := context.Background()
	pool, err := pgxpool.New(ctx, cfg.DatabaseURL)
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}
	defer pool.Close()

	// Verify database connection
	if err := pool.Ping(ctx); err != nil {
		log.Fatalf("Failed to ping database: %v", err)
	}
	log.Println("Connected to database successfully")

	// Initialize repositories
	walletRepo := repository.NewPostgresWalletRepository(pool)
	categoryRepo := repository.NewPostgresCategoryRepository(pool)
	transactionRepo := repository.NewPostgresTransactionRepository(pool)
	budgetRepo := repository.NewPostgresBudgetRepository(pool)

	// Initialize usecase
	expenseUsecase := usecase.NewExpenseUsecase(walletRepo, categoryRepo, transactionRepo, budgetRepo)

	// Initialize handler
	handler := httpDelivery.NewHandler(expenseUsecase)

	// Setup Echo
	e := echo.New()
	e.HideBanner = true
	e.HidePort = true

	// Setup routes
	httpDelivery.SetupRouter(e, handler, cfg)

	// Start server
	serverAddr := fmt.Sprintf("%s:%s", cfg.ServerHost, cfg.ServerPort)
	go func() {
		log.Printf("Expense Service starting on %s", serverAddr)
		if err := e.Start(serverAddr); err != nil && err != http.ErrServerClosed {
			log.Fatalf("Failed to start server: %v", err)
		}
	}()

	// Graceful shutdown
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	log.Println("Shutting down server...")

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	if err := e.Shutdown(ctx); err != nil {
		log.Fatalf("Server forced to shutdown: %v", err)
	}

	log.Println("Server exited gracefully")
}
