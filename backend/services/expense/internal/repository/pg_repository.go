package repository

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/ilramdhan/expense-tracker/services/expense/internal/domain"
)

var (
	ErrNotFound = errors.New("record not found")
)

// PostgresWalletRepository implements WalletRepository
type PostgresWalletRepository struct {
	db *pgxpool.Pool
}

func NewPostgresWalletRepository(db *pgxpool.Pool) *PostgresWalletRepository {
	return &PostgresWalletRepository{db: db}
}

func (r *PostgresWalletRepository) Create(ctx context.Context, wallet *domain.Wallet) error {
	wallet.ID = uuid.New()
	wallet.CreatedAt = time.Now()
	wallet.UpdatedAt = time.Now()
	if wallet.Currency == "" {
		wallet.Currency = "USD"
	}
	if wallet.WalletType == "" {
		wallet.WalletType = "light"
	}
	wallet.IsActive = true

	query := `
		INSERT INTO wallets (id, user_id, name, currency, balance, card_number, expiry, provider, icon, wallet_type, is_active, created_at, updated_at)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
	`
	_, err := r.db.Exec(ctx, query,
		wallet.ID, wallet.UserID, wallet.Name, wallet.Currency, wallet.Balance,
		wallet.CardNumber, wallet.Expiry, wallet.Provider, wallet.Icon, wallet.WalletType,
		wallet.IsActive, wallet.CreatedAt, wallet.UpdatedAt,
	)
	return err
}

func (r *PostgresWalletRepository) FindByID(ctx context.Context, id, userID uuid.UUID) (*domain.Wallet, error) {
	query := `
		SELECT id, user_id, name, currency, balance, 
		       COALESCE(card_number, '') as card_number, 
		       COALESCE(expiry, '') as expiry, 
		       COALESCE(provider, '') as provider, 
		       COALESCE(icon, '') as icon, 
		       COALESCE(wallet_type, 'light') as wallet_type, 
		       is_active, created_at, updated_at
		FROM wallets WHERE id = $1 AND user_id = $2 AND is_active = true
	`
	wallet := &domain.Wallet{}
	err := r.db.QueryRow(ctx, query, id, userID).Scan(
		&wallet.ID, &wallet.UserID, &wallet.Name, &wallet.Currency, &wallet.Balance,
		&wallet.CardNumber, &wallet.Expiry, &wallet.Provider, &wallet.Icon, &wallet.WalletType,
		&wallet.IsActive, &wallet.CreatedAt, &wallet.UpdatedAt,
	)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, ErrNotFound
	}
	return wallet, err
}

func (r *PostgresWalletRepository) FindByUserID(ctx context.Context, userID uuid.UUID) ([]*domain.Wallet, error) {
	query := `
		SELECT id, user_id, name, currency, balance, 
		       COALESCE(card_number, '') as card_number, 
		       COALESCE(expiry, '') as expiry, 
		       COALESCE(provider, '') as provider, 
		       COALESCE(icon, '') as icon, 
		       COALESCE(wallet_type, 'light') as wallet_type, 
		       is_active, created_at, updated_at
		FROM wallets WHERE user_id = $1 AND is_active = true ORDER BY created_at DESC
	`
	rows, err := r.db.Query(ctx, query, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var wallets []*domain.Wallet
	for rows.Next() {
		wallet := &domain.Wallet{}
		if err := rows.Scan(
			&wallet.ID, &wallet.UserID, &wallet.Name, &wallet.Currency, &wallet.Balance,
			&wallet.CardNumber, &wallet.Expiry, &wallet.Provider, &wallet.Icon, &wallet.WalletType,
			&wallet.IsActive, &wallet.CreatedAt, &wallet.UpdatedAt,
		); err != nil {
			return nil, err
		}
		wallets = append(wallets, wallet)
	}
	return wallets, nil
}

func (r *PostgresWalletRepository) Update(ctx context.Context, wallet *domain.Wallet) error {
	wallet.UpdatedAt = time.Now()
	query := `
		UPDATE wallets SET name = $3, currency = $4, card_number = $5, expiry = $6, provider = $7, icon = $8, wallet_type = $9, updated_at = $10
		WHERE id = $1 AND user_id = $2
	`
	result, err := r.db.Exec(ctx, query,
		wallet.ID, wallet.UserID, wallet.Name, wallet.Currency, wallet.CardNumber,
		wallet.Expiry, wallet.Provider, wallet.Icon, wallet.WalletType, wallet.UpdatedAt,
	)
	if err != nil {
		return err
	}
	if result.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}

func (r *PostgresWalletRepository) Delete(ctx context.Context, id, userID uuid.UUID) error {
	query := `UPDATE wallets SET is_active = false, updated_at = $3 WHERE id = $1 AND user_id = $2`
	result, err := r.db.Exec(ctx, query, id, userID, time.Now())
	if err != nil {
		return err
	}
	if result.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}

func (r *PostgresWalletRepository) UpdateBalance(ctx context.Context, id uuid.UUID, amount float64) error {
	query := `UPDATE wallets SET balance = balance + $2, updated_at = $3 WHERE id = $1`
	_, err := r.db.Exec(ctx, query, id, amount, time.Now())
	return err
}

// PostgresCategoryRepository implements CategoryRepository
type PostgresCategoryRepository struct {
	db *pgxpool.Pool
}

func NewPostgresCategoryRepository(db *pgxpool.Pool) *PostgresCategoryRepository {
	return &PostgresCategoryRepository{db: db}
}

func (r *PostgresCategoryRepository) Create(ctx context.Context, category *domain.Category) error {
	category.ID = uuid.New()
	category.CreatedAt = time.Now()
	category.UpdatedAt = time.Now()

	query := `
		INSERT INTO categories (id, user_id, name, type, icon, color_hex, is_default, created_at, updated_at)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
	`
	_, err := r.db.Exec(ctx, query,
		category.ID, category.UserID, category.Name, category.Type, category.Icon,
		category.ColorHex, category.IsDefault, category.CreatedAt, category.UpdatedAt,
	)
	return err
}

func (r *PostgresCategoryRepository) FindByID(ctx context.Context, id, userID uuid.UUID) (*domain.Category, error) {
	query := `
		SELECT id, user_id, name, type, icon, color_hex, is_default, created_at, updated_at
		FROM categories WHERE id = $1 AND user_id = $2
	`
	category := &domain.Category{}
	err := r.db.QueryRow(ctx, query, id, userID).Scan(
		&category.ID, &category.UserID, &category.Name, &category.Type, &category.Icon,
		&category.ColorHex, &category.IsDefault, &category.CreatedAt, &category.UpdatedAt,
	)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, ErrNotFound
	}
	return category, err
}

func (r *PostgresCategoryRepository) FindByUserID(ctx context.Context, userID uuid.UUID, categoryType *domain.CategoryType) ([]*domain.Category, error) {
	query := `
		SELECT id, user_id, name, type, icon, color_hex, is_default, created_at, updated_at
		FROM categories WHERE user_id = $1
	`
	args := []interface{}{userID}

	if categoryType != nil {
		query += " AND type = $2"
		args = append(args, *categoryType)
	}
	query += " ORDER BY is_default DESC, name ASC"

	rows, err := r.db.Query(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var categories []*domain.Category
	for rows.Next() {
		category := &domain.Category{}
		if err := rows.Scan(
			&category.ID, &category.UserID, &category.Name, &category.Type, &category.Icon,
			&category.ColorHex, &category.IsDefault, &category.CreatedAt, &category.UpdatedAt,
		); err != nil {
			return nil, err
		}
		categories = append(categories, category)
	}
	return categories, nil
}

func (r *PostgresCategoryRepository) Update(ctx context.Context, category *domain.Category) error {
	category.UpdatedAt = time.Now()
	query := `
		UPDATE categories SET name = $3, icon = $4, color_hex = $5, updated_at = $6
		WHERE id = $1 AND user_id = $2
	`
	result, err := r.db.Exec(ctx, query,
		category.ID, category.UserID, category.Name, category.Icon, category.ColorHex, category.UpdatedAt,
	)
	if err != nil {
		return err
	}
	if result.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}

func (r *PostgresCategoryRepository) Delete(ctx context.Context, id, userID uuid.UUID) error {
	query := `DELETE FROM categories WHERE id = $1 AND user_id = $2 AND is_default = false`
	result, err := r.db.Exec(ctx, query, id, userID)
	if err != nil {
		return err
	}
	if result.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}

func (r *PostgresCategoryRepository) CreateDefaults(ctx context.Context, userID uuid.UUID) error {
	expenseCategories := []struct {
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

	incomeCategories := []struct {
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

	for _, c := range expenseCategories {
		category := &domain.Category{
			UserID:    userID,
			Name:      c.Name,
			Type:      domain.CategoryTypeExpense,
			Icon:      c.Icon,
			ColorHex:  c.ColorHex,
			IsDefault: true,
		}
		if err := r.Create(ctx, category); err != nil {
			return err
		}
	}

	for _, c := range incomeCategories {
		category := &domain.Category{
			UserID:    userID,
			Name:      c.Name,
			Type:      domain.CategoryTypeIncome,
			Icon:      c.Icon,
			ColorHex:  c.ColorHex,
			IsDefault: true,
		}
		if err := r.Create(ctx, category); err != nil {
			return err
		}
	}

	return nil
}

// PostgresTransactionRepository implements TransactionRepository
type PostgresTransactionRepository struct {
	db *pgxpool.Pool
}

func NewPostgresTransactionRepository(db *pgxpool.Pool) *PostgresTransactionRepository {
	return &PostgresTransactionRepository{db: db}
}

func (r *PostgresTransactionRepository) Create(ctx context.Context, tx *domain.Transaction) error {
	tx.ID = uuid.New()
	tx.CreatedAt = time.Now()
	tx.UpdatedAt = time.Now()

	query := `
		INSERT INTO transactions (id, user_id, wallet_id, category_id, amount, type, description, transaction_date, created_at, updated_at)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
	`
	_, err := r.db.Exec(ctx, query,
		tx.ID, tx.UserID, tx.WalletID, tx.CategoryID, tx.Amount, tx.Type,
		tx.Description, tx.TransactionDate, tx.CreatedAt, tx.UpdatedAt,
	)
	return err
}

func (r *PostgresTransactionRepository) FindByID(ctx context.Context, id, userID uuid.UUID) (*domain.Transaction, error) {
	query := `
		SELECT t.id, t.user_id, t.wallet_id, t.category_id, t.amount, t.type, t.description, t.transaction_date, t.created_at, t.updated_at,
		       COALESCE(c.name, '') as category_name, COALESCE(c.icon, '') as category_icon, COALESCE(c.color_hex, '') as category_color,
		       COALESCE(w.name, '') as wallet_name
		FROM transactions t
		LEFT JOIN categories c ON t.category_id = c.id
		LEFT JOIN wallets w ON t.wallet_id = w.id
		WHERE t.id = $1 AND t.user_id = $2
	`
	tx := &domain.Transaction{}
	err := r.db.QueryRow(ctx, query, id, userID).Scan(
		&tx.ID, &tx.UserID, &tx.WalletID, &tx.CategoryID, &tx.Amount, &tx.Type,
		&tx.Description, &tx.TransactionDate, &tx.CreatedAt, &tx.UpdatedAt,
		&tx.CategoryName, &tx.CategoryIcon, &tx.CategoryColor, &tx.WalletName,
	)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, ErrNotFound
	}
	return tx, err
}

func (r *PostgresTransactionRepository) FindByUserID(ctx context.Context, userID uuid.UUID, filter *domain.TransactionFilter) ([]*domain.Transaction, int64, error) {
	baseQuery := `
		FROM transactions t
		LEFT JOIN categories c ON t.category_id = c.id
		LEFT JOIN wallets w ON t.wallet_id = w.id
		WHERE t.user_id = $1
	`
	args := []interface{}{userID}
	argIndex := 2

	var conditions []string

	if filter.Type != nil {
		conditions = append(conditions, fmt.Sprintf("t.type = $%d", argIndex))
		args = append(args, *filter.Type)
		argIndex++
	}
	if filter.CategoryID != nil {
		conditions = append(conditions, fmt.Sprintf("t.category_id = $%d", argIndex))
		args = append(args, *filter.CategoryID)
		argIndex++
	}
	if filter.WalletID != nil {
		conditions = append(conditions, fmt.Sprintf("t.wallet_id = $%d", argIndex))
		args = append(args, *filter.WalletID)
		argIndex++
	}
	if filter.StartDate != nil {
		conditions = append(conditions, fmt.Sprintf("t.transaction_date >= $%d", argIndex))
		args = append(args, *filter.StartDate)
		argIndex++
	}
	if filter.EndDate != nil {
		conditions = append(conditions, fmt.Sprintf("t.transaction_date <= $%d", argIndex))
		args = append(args, *filter.EndDate)
		argIndex++
	}
	if filter.Search != "" {
		conditions = append(conditions, fmt.Sprintf("t.description ILIKE $%d", argIndex))
		args = append(args, "%"+filter.Search+"%")
		argIndex++
	}

	if len(conditions) > 0 {
		baseQuery += " AND " + strings.Join(conditions, " AND ")
	}

	// Count total
	countQuery := "SELECT COUNT(*) " + baseQuery
	var total int64
	if err := r.db.QueryRow(ctx, countQuery, args...).Scan(&total); err != nil {
		return nil, 0, err
	}

	// Get paginated results
	selectQuery := `
		SELECT t.id, t.user_id, t.wallet_id, t.category_id, t.amount, t.type, t.description, t.transaction_date, t.created_at, t.updated_at,
		       COALESCE(c.name, '') as category_name, COALESCE(c.icon, '') as category_icon, COALESCE(c.color_hex, '') as category_color,
		       COALESCE(w.name, '') as wallet_name
	` + baseQuery + " ORDER BY t.transaction_date DESC, t.created_at DESC"

	if filter.Limit > 0 {
		selectQuery += fmt.Sprintf(" LIMIT %d OFFSET %d", filter.Limit, (filter.Page-1)*filter.Limit)
	}

	rows, err := r.db.Query(ctx, selectQuery, args...)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()

	var transactions []*domain.Transaction
	for rows.Next() {
		tx := &domain.Transaction{}
		if err := rows.Scan(
			&tx.ID, &tx.UserID, &tx.WalletID, &tx.CategoryID, &tx.Amount, &tx.Type,
			&tx.Description, &tx.TransactionDate, &tx.CreatedAt, &tx.UpdatedAt,
			&tx.CategoryName, &tx.CategoryIcon, &tx.CategoryColor, &tx.WalletName,
		); err != nil {
			return nil, 0, err
		}
		transactions = append(transactions, tx)
	}

	return transactions, total, nil
}

func (r *PostgresTransactionRepository) Update(ctx context.Context, tx *domain.Transaction) error {
	tx.UpdatedAt = time.Now()
	query := `
		UPDATE transactions SET wallet_id = $3, category_id = $4, amount = $5, type = $6, description = $7, transaction_date = $8, updated_at = $9
		WHERE id = $1 AND user_id = $2
	`
	result, err := r.db.Exec(ctx, query,
		tx.ID, tx.UserID, tx.WalletID, tx.CategoryID, tx.Amount, tx.Type,
		tx.Description, tx.TransactionDate, tx.UpdatedAt,
	)
	if err != nil {
		return err
	}
	if result.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}

func (r *PostgresTransactionRepository) Delete(ctx context.Context, id, userID uuid.UUID) error {
	query := `DELETE FROM transactions WHERE id = $1 AND user_id = $2`
	result, err := r.db.Exec(ctx, query, id, userID)
	if err != nil {
		return err
	}
	if result.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}

func (r *PostgresTransactionRepository) GetRecentByUserID(ctx context.Context, userID uuid.UUID, limit int) ([]*domain.Transaction, error) {
	query := `
		SELECT t.id, t.user_id, t.wallet_id, t.category_id, t.amount, t.type, t.description, t.transaction_date, t.created_at, t.updated_at,
		       COALESCE(c.name, '') as category_name, COALESCE(c.icon, '') as category_icon, COALESCE(c.color_hex, '') as category_color,
		       COALESCE(w.name, '') as wallet_name
		FROM transactions t
		LEFT JOIN categories c ON t.category_id = c.id
		LEFT JOIN wallets w ON t.wallet_id = w.id
		WHERE t.user_id = $1
		ORDER BY t.transaction_date DESC, t.created_at DESC
		LIMIT $2
	`
	rows, err := r.db.Query(ctx, query, userID, limit)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var transactions []*domain.Transaction
	for rows.Next() {
		tx := &domain.Transaction{}
		if err := rows.Scan(
			&tx.ID, &tx.UserID, &tx.WalletID, &tx.CategoryID, &tx.Amount, &tx.Type,
			&tx.Description, &tx.TransactionDate, &tx.CreatedAt, &tx.UpdatedAt,
			&tx.CategoryName, &tx.CategoryIcon, &tx.CategoryColor, &tx.WalletName,
		); err != nil {
			return nil, err
		}
		transactions = append(transactions, tx)
	}
	return transactions, nil
}

func (r *PostgresTransactionRepository) GetSumByType(ctx context.Context, userID uuid.UUID, txType domain.TransactionType, startDate, endDate time.Time) (float64, error) {
	query := `
		SELECT COALESCE(SUM(amount), 0)
		FROM transactions
		WHERE user_id = $1 AND type = $2 AND transaction_date >= $3 AND transaction_date <= $4
	`
	var sum float64
	err := r.db.QueryRow(ctx, query, userID, txType, startDate, endDate).Scan(&sum)
	return sum, err
}

func (r *PostgresTransactionRepository) GetSpendingTrend(ctx context.Context, userID uuid.UUID, startDate, endDate time.Time) ([]domain.SpendingPoint, error) {
	query := `
		SELECT DATE(transaction_date) as date, SUM(amount) as amount
		FROM transactions
		WHERE user_id = $1 AND type = 'EXPENSE' AND transaction_date >= $2 AND transaction_date <= $3
		GROUP BY DATE(transaction_date)
		ORDER BY date ASC
	`
	rows, err := r.db.Query(ctx, query, userID, startDate, endDate)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var points []domain.SpendingPoint
	for rows.Next() {
		var point domain.SpendingPoint
		var date time.Time
		if err := rows.Scan(&date, &point.Amount); err != nil {
			return nil, err
		}
		point.Date = date.Format("Jan 02")
		points = append(points, point)
	}
	return points, nil
}

func (r *PostgresTransactionRepository) GetExpenseBreakdown(ctx context.Context, userID uuid.UUID, startDate, endDate time.Time) ([]domain.CategoryBreakdown, error) {
	query := `
		SELECT c.name, COALESCE(c.color_hex, '#6B7280') as color, SUM(t.amount) as amount
		FROM transactions t
		LEFT JOIN categories c ON t.category_id = c.id
		WHERE t.user_id = $1 AND t.type = 'EXPENSE' AND t.transaction_date >= $2 AND t.transaction_date <= $3
		GROUP BY c.id, c.name, c.color_hex
		ORDER BY amount DESC
	`
	rows, err := r.db.Query(ctx, query, userID, startDate, endDate)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var breakdown []domain.CategoryBreakdown
	var total float64
	for rows.Next() {
		var b domain.CategoryBreakdown
		if err := rows.Scan(&b.Name, &b.Color, &b.Amount); err != nil {
			return nil, err
		}
		total += b.Amount
		breakdown = append(breakdown, b)
	}

	// Calculate percentages
	for i := range breakdown {
		if total > 0 {
			breakdown[i].Percentage = (breakdown[i].Amount / total) * 100
		}
	}

	return breakdown, nil
}

// PostgresBudgetRepository implements BudgetRepository
type PostgresBudgetRepository struct {
	db *pgxpool.Pool
}

func NewPostgresBudgetRepository(db *pgxpool.Pool) *PostgresBudgetRepository {
	return &PostgresBudgetRepository{db: db}
}

func (r *PostgresBudgetRepository) Create(ctx context.Context, budget *domain.Budget) error {
	budget.ID = uuid.New()
	budget.CreatedAt = time.Now()
	budget.UpdatedAt = time.Now()

	query := `
		INSERT INTO budgets (id, user_id, category_id, amount_limit, period, color_hex, created_at, updated_at)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
	`
	_, err := r.db.Exec(ctx, query,
		budget.ID, budget.UserID, budget.CategoryID, budget.AmountLimit, budget.Period,
		budget.ColorHex, budget.CreatedAt, budget.UpdatedAt,
	)
	return err
}

func (r *PostgresBudgetRepository) FindByID(ctx context.Context, id, userID uuid.UUID) (*domain.Budget, error) {
	query := `
		SELECT b.id, b.user_id, b.category_id, b.amount_limit, b.period, b.color_hex, b.created_at, b.updated_at,
		       COALESCE(c.name, 'All Categories') as category_name, COALESCE(c.icon, 'category') as category_icon
		FROM budgets b
		LEFT JOIN categories c ON b.category_id = c.id
		WHERE b.id = $1 AND b.user_id = $2
	`
	budget := &domain.Budget{}
	err := r.db.QueryRow(ctx, query, id, userID).Scan(
		&budget.ID, &budget.UserID, &budget.CategoryID, &budget.AmountLimit, &budget.Period,
		&budget.ColorHex, &budget.CreatedAt, &budget.UpdatedAt, &budget.CategoryName, &budget.CategoryIcon,
	)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, ErrNotFound
	}
	return budget, err
}

func (r *PostgresBudgetRepository) FindByUserID(ctx context.Context, userID uuid.UUID) ([]*domain.Budget, error) {
	query := `
		SELECT b.id, b.user_id, b.category_id, b.amount_limit, b.period, b.color_hex, b.created_at, b.updated_at,
		       COALESCE(c.name, 'All Categories') as category_name, COALESCE(c.icon, 'category') as category_icon
		FROM budgets b
		LEFT JOIN categories c ON b.category_id = c.id
		WHERE b.user_id = $1
		ORDER BY b.created_at DESC
	`
	rows, err := r.db.Query(ctx, query, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var budgets []*domain.Budget
	for rows.Next() {
		budget := &domain.Budget{}
		if err := rows.Scan(
			&budget.ID, &budget.UserID, &budget.CategoryID, &budget.AmountLimit, &budget.Period,
			&budget.ColorHex, &budget.CreatedAt, &budget.UpdatedAt, &budget.CategoryName, &budget.CategoryIcon,
		); err != nil {
			return nil, err
		}
		budgets = append(budgets, budget)
	}
	return budgets, nil
}

func (r *PostgresBudgetRepository) Update(ctx context.Context, budget *domain.Budget) error {
	budget.UpdatedAt = time.Now()
	query := `
		UPDATE budgets SET amount_limit = $3, color_hex = $4, updated_at = $5
		WHERE id = $1 AND user_id = $2
	`
	result, err := r.db.Exec(ctx, query,
		budget.ID, budget.UserID, budget.AmountLimit, budget.ColorHex, budget.UpdatedAt,
	)
	if err != nil {
		return err
	}
	if result.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}

func (r *PostgresBudgetRepository) Delete(ctx context.Context, id, userID uuid.UUID) error {
	query := `DELETE FROM budgets WHERE id = $1 AND user_id = $2`
	result, err := r.db.Exec(ctx, query, id, userID)
	if err != nil {
		return err
	}
	if result.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}

func (r *PostgresBudgetRepository) GetWithSpending(ctx context.Context, userID uuid.UUID, startDate, endDate time.Time) ([]*domain.Budget, error) {
	query := `
		SELECT b.id, b.user_id, b.category_id, b.amount_limit, b.period, b.color_hex, b.created_at, b.updated_at,
		       COALESCE(c.name, 'All Categories') as category_name, COALESCE(c.icon, 'category') as category_icon,
		       COALESCE(SUM(t.amount), 0) as spent_amount
		FROM budgets b
		LEFT JOIN categories c ON b.category_id = c.id
		LEFT JOIN transactions t ON (
			(b.category_id IS NULL OR t.category_id = b.category_id)
			AND t.user_id = b.user_id
			AND t.type = 'EXPENSE'
			AND t.transaction_date >= $2
			AND t.transaction_date <= $3
		)
		WHERE b.user_id = $1
		GROUP BY b.id, b.user_id, b.category_id, b.amount_limit, b.period, b.color_hex, b.created_at, b.updated_at, c.name, c.icon
		ORDER BY b.created_at DESC
	`
	rows, err := r.db.Query(ctx, query, userID, startDate, endDate)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var budgets []*domain.Budget
	for rows.Next() {
		budget := &domain.Budget{}
		if err := rows.Scan(
			&budget.ID, &budget.UserID, &budget.CategoryID, &budget.AmountLimit, &budget.Period,
			&budget.ColorHex, &budget.CreatedAt, &budget.UpdatedAt, &budget.CategoryName, &budget.CategoryIcon,
			&budget.SpentAmount,
		); err != nil {
			return nil, err
		}
		budget.RemainingAmount = budget.AmountLimit - budget.SpentAmount
		if budget.AmountLimit > 0 {
			budget.SpentPercentage = (budget.SpentAmount / budget.AmountLimit) * 100
		}
		budgets = append(budgets, budget)
	}
	return budgets, nil
}
