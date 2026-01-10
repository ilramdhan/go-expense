package main

import (
	"context"
	"flag"
	"fmt"
	"log"
	"math/rand"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/ilramdhan/expense-tracker/services/expense/config"
)

func main() {
	// Parse command line flags
	userIDStr := flag.String("user-id", "", "User UUID to seed data for (required)")
	flag.Parse()

	if *userIDStr == "" {
		log.Fatal("Error: --user-id is required. Usage: go run cmd/seeder/main.go --user-id=<UUID>")
	}

	userID, err := uuid.Parse(*userIDStr)
	if err != nil {
		log.Fatalf("Error: Invalid user ID format: %v", err)
	}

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

	// Run seeder
	seeder := NewSeeder(pool, userID)
	if err := seeder.Seed(ctx); err != nil {
		log.Fatalf("Failed to seed data: %v", err)
	}

	log.Println("✅ Seeding completed successfully!")
}

type Seeder struct {
	db     *pgxpool.Pool
	userID uuid.UUID
	now    time.Time
}

func NewSeeder(db *pgxpool.Pool, userID uuid.UUID) *Seeder {
	return &Seeder{
		db:     db,
		userID: userID,
		now:    time.Now(),
	}
}

func (s *Seeder) Seed(ctx context.Context) error {
	log.Printf("Seeding data for user: %s", s.userID)

	// Clean up existing data first
	if err := s.cleanup(ctx); err != nil {
		return fmt.Errorf("failed to cleanup existing data: %w", err)
	}
	log.Println("✓ Cleaned up existing data")

	// Seed categories and get their IDs
	expenseCatIDs, err := s.seedExpenseCategories(ctx)
	if err != nil {
		return fmt.Errorf("failed to seed expense categories: %w", err)
	}
	log.Printf("✓ Created %d expense categories", len(expenseCatIDs))

	incomeCatIDs, err := s.seedIncomeCategories(ctx)
	if err != nil {
		return fmt.Errorf("failed to seed income categories: %w", err)
	}
	log.Printf("✓ Created %d income categories", len(incomeCatIDs))

	// Seed wallets
	walletIDs, err := s.seedWallets(ctx)
	if err != nil {
		return fmt.Errorf("failed to seed wallets: %w", err)
	}
	log.Printf("✓ Created %d wallets", len(walletIDs))

	// Seed budgets
	budgetCount, err := s.seedBudgets(ctx, expenseCatIDs)
	if err != nil {
		return fmt.Errorf("failed to seed budgets: %w", err)
	}
	log.Printf("✓ Created %d budgets", budgetCount)

	// Seed transactions
	txCount, err := s.seedTransactions(ctx, walletIDs, expenseCatIDs, incomeCatIDs)
	if err != nil {
		return fmt.Errorf("failed to seed transactions: %w", err)
	}
	log.Printf("✓ Created %d transactions", txCount)

	return nil
}

// cleanup removes all existing seeded data for the user
func (s *Seeder) cleanup(ctx context.Context) error {
	// Delete in correct order due to foreign key constraints
	queries := []string{
		"DELETE FROM transactions WHERE user_id = $1",
		"DELETE FROM budgets WHERE user_id = $1",
		"DELETE FROM wallets WHERE user_id = $1",
		"DELETE FROM categories WHERE user_id = $1",
	}

	for _, query := range queries {
		if _, err := s.db.Exec(ctx, query, s.userID); err != nil {
			return err
		}
	}
	return nil
}

func (s *Seeder) seedExpenseCategories(ctx context.Context) ([]uuid.UUID, error) {
	categories := []struct {
		Name     string
		Icon     string
		ColorHex string
	}{
		{"Food & Dining", "restaurant", "#10B981"},
		{"Transportation", "directions_car", "#F59E0B"},
		{"Shopping", "shopping_bag", "#EC4899"},
		{"Entertainment", "movie", "#8B5CF6"},
		{"Bills & Utilities", "receipt", "#6366F1"},
		{"Health", "local_hospital", "#EF4444"},
		{"Travel", "flight", "#06B6D4"},
		{"Education", "school", "#84CC16"},
		{"Groceries", "shopping_cart", "#14B8A6"},
		{"Others", "category", "#6B7280"},
	}

	var ids []uuid.UUID
	for _, c := range categories {
		id := uuid.New()
		query := `
			INSERT INTO categories (id, user_id, name, type, icon, color_hex, is_default, created_at, updated_at)
			VALUES ($1, $2, $3, 'EXPENSE', $4, $5, true, $6, $6)
		`
		_, err := s.db.Exec(ctx, query, id, s.userID, c.Name, c.Icon, c.ColorHex, s.now)
		if err != nil {
			return nil, err
		}
		ids = append(ids, id)
	}
	return ids, nil
}

func (s *Seeder) seedIncomeCategories(ctx context.Context) ([]uuid.UUID, error) {
	categories := []struct {
		Name     string
		Icon     string
		ColorHex string
	}{
		{"Salary", "payments", "#10B981"},
		{"Freelance", "work", "#06B6D4"},
		{"Investments", "trending_up", "#8B5CF6"},
		{"Business", "storefront", "#F59E0B"},
		{"Other Income", "add_circle", "#6B7280"},
	}

	var ids []uuid.UUID
	for _, c := range categories {
		id := uuid.New()
		query := `
			INSERT INTO categories (id, user_id, name, type, icon, color_hex, is_default, created_at, updated_at)
			VALUES ($1, $2, $3, 'INCOME', $4, $5, true, $6, $6)
		`
		_, err := s.db.Exec(ctx, query, id, s.userID, c.Name, c.Icon, c.ColorHex, s.now)
		if err != nil {
			return nil, err
		}
		ids = append(ids, id)
	}
	return ids, nil
}

func (s *Seeder) seedWallets(ctx context.Context) ([]uuid.UUID, error) {
	wallets := []struct {
		Name       string
		Currency   string
		Balance    float64
		Provider   string
		WalletType string
	}{
		{"Cash Wallet", "USD", 5000.00, "cash", "light"},
		{"Main Bank Account", "USD", 15000.00, "bank", "dark"},
		{"Credit Card", "USD", 2500.00, "visa", "gradient"},
	}

	var ids []uuid.UUID
	for _, w := range wallets {
		id := uuid.New()
		query := `
			INSERT INTO wallets (id, user_id, name, currency, balance, provider, wallet_type, is_active, created_at, updated_at)
			VALUES ($1, $2, $3, $4, $5, $6, $7, true, $8, $8)
		`
		_, err := s.db.Exec(ctx, query, id, s.userID, w.Name, w.Currency, w.Balance, w.Provider, w.WalletType, s.now)
		if err != nil {
			return nil, err
		}
		ids = append(ids, id)
	}
	return ids, nil
}

func (s *Seeder) seedBudgets(ctx context.Context, expenseCatIDs []uuid.UUID) (int, error) {
	budgets := []struct {
		CategoryIndex int
		AmountLimit   float64
		ColorHex      string
	}{
		{0, 800.00, "#10B981"}, // Food & Dining
		{1, 400.00, "#F59E0B"}, // Transportation
		{2, 500.00, "#EC4899"}, // Shopping
		{3, 300.00, "#8B5CF6"}, // Entertainment
		{4, 600.00, "#6366F1"}, // Bills & Utilities
	}

	count := 0
	for _, b := range budgets {
		if b.CategoryIndex >= len(expenseCatIDs) {
			continue
		}
		id := uuid.New()
		query := `
			INSERT INTO budgets (id, user_id, category_id, amount_limit, period, color_hex, created_at, updated_at)
			VALUES ($1, $2, $3, $4, 'MONTHLY', $5, $6, $6)
		`
		_, err := s.db.Exec(ctx, query, id, s.userID, expenseCatIDs[b.CategoryIndex], b.AmountLimit, b.ColorHex, s.now)
		if err != nil {
			return 0, err
		}
		count++
	}
	return count, nil
}

func (s *Seeder) seedTransactions(ctx context.Context, walletIDs, expenseCatIDs, incomeCatIDs []uuid.UUID) (int, error) {
	if len(walletIDs) == 0 || len(expenseCatIDs) == 0 || len(incomeCatIDs) == 0 {
		return 0, fmt.Errorf("no wallets or categories available")
	}

	// Expense transactions with realistic data
	expenses := []struct {
		CategoryIndex int
		Amount        float64
		Description   string
		DaysAgo       int
	}{
		{0, 45.50, "Lunch at Italian Restaurant", 0},
		{0, 32.00, "Coffee and breakfast", 1},
		{0, 78.25, "Dinner with friends", 3},
		{1, 50.00, "Gas station fill-up", 2},
		{1, 35.00, "Uber ride to airport", 5},
		{2, 150.00, "New running shoes", 4},
		{2, 89.99, "Electronics accessories", 7},
		{3, 25.00, "Movie tickets", 6},
		{3, 59.99, "Netflix annual subscription", 10},
		{4, 120.00, "Electric bill", 8},
		{4, 85.00, "Internet service", 12},
		{5, 45.00, "Pharmacy - vitamins", 9},
		{6, 350.00, "Weekend trip hotel", 15},
		{7, 199.00, "Online course subscription", 20},
		{8, 156.75, "Weekly groceries", 1},
		{8, 89.50, "Grocery shopping", 7},
	}

	// Income transactions
	incomes := []struct {
		CategoryIndex int
		Amount        float64
		Description   string
		DaysAgo       int
	}{
		{0, 5500.00, "Monthly salary", 1},
		{1, 1200.00, "Freelance project payment", 5},
		{2, 350.00, "Stock dividends", 10},
		{4, 150.00, "Cashback rewards", 15},
	}

	count := 0
	mainWalletID := walletIDs[0]

	// Insert expense transactions
	for _, e := range expenses {
		if e.CategoryIndex >= len(expenseCatIDs) {
			continue
		}
		id := uuid.New()
		txDate := s.now.AddDate(0, 0, -e.DaysAgo)
		// Add some randomness to hours
		txDate = txDate.Add(time.Duration(rand.Intn(12)+8) * time.Hour)

		query := `
			INSERT INTO transactions (id, user_id, wallet_id, category_id, amount, type, description, transaction_date, created_at, updated_at)
			VALUES ($1, $2, $3, $4, $5, 'EXPENSE', $6, $7, $8, $8)
		`
		_, err := s.db.Exec(ctx, query, id, s.userID, mainWalletID, expenseCatIDs[e.CategoryIndex], e.Amount, e.Description, txDate, s.now)
		if err != nil {
			return 0, err
		}
		count++
	}

	// Insert income transactions
	for _, i := range incomes {
		if i.CategoryIndex >= len(incomeCatIDs) {
			continue
		}
		id := uuid.New()
		txDate := s.now.AddDate(0, 0, -i.DaysAgo)
		txDate = txDate.Add(time.Duration(rand.Intn(12)+8) * time.Hour)

		query := `
			INSERT INTO transactions (id, user_id, wallet_id, category_id, amount, type, description, transaction_date, created_at, updated_at)
			VALUES ($1, $2, $3, $4, $5, 'INCOME', $6, $7, $8, $8)
		`
		_, err := s.db.Exec(ctx, query, id, s.userID, mainWalletID, incomeCatIDs[i.CategoryIndex], i.Amount, i.Description, txDate, s.now)
		if err != nil {
			return 0, err
		}
		count++
	}

	return count, nil
}
