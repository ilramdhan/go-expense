package usecase

import (
	"context"
	"errors"
	"time"

	"github.com/google/uuid"

	"github.com/ilramdhan/expense-tracker/services/expense/internal/domain"
	"github.com/ilramdhan/expense-tracker/services/expense/internal/repository"
)

var (
	ErrNotFound     = errors.New("not found")
	ErrUnauthorized = errors.New("unauthorized")
)

// ExpenseUsecase handles all expense-related business logic
type ExpenseUsecase struct {
	walletRepo      domain.WalletRepository
	categoryRepo    domain.CategoryRepository
	transactionRepo domain.TransactionRepository
	budgetRepo      domain.BudgetRepository
}

// NewExpenseUsecase creates a new expense usecase
func NewExpenseUsecase(
	walletRepo domain.WalletRepository,
	categoryRepo domain.CategoryRepository,
	transactionRepo domain.TransactionRepository,
	budgetRepo domain.BudgetRepository,
) *ExpenseUsecase {
	return &ExpenseUsecase{
		walletRepo:      walletRepo,
		categoryRepo:    categoryRepo,
		transactionRepo: transactionRepo,
		budgetRepo:      budgetRepo,
	}
}

// ===== WALLET OPERATIONS =====

func (uc *ExpenseUsecase) CreateWallet(ctx context.Context, userID uuid.UUID, req *domain.CreateWalletRequest) (*domain.Wallet, error) {
	wallet := &domain.Wallet{
		UserID:     userID,
		Name:       req.Name,
		Currency:   req.Currency,
		Balance:    req.Balance,
		CardNumber: req.CardNumber,
		Expiry:     req.Expiry,
		Provider:   req.Provider,
		Icon:       req.Icon,
		WalletType: req.WalletType,
	}
	if err := uc.walletRepo.Create(ctx, wallet); err != nil {
		return nil, err
	}
	return wallet, nil
}

func (uc *ExpenseUsecase) GetWallet(ctx context.Context, id, userID uuid.UUID) (*domain.Wallet, error) {
	wallet, err := uc.walletRepo.FindByID(ctx, id, userID)
	if errors.Is(err, repository.ErrNotFound) {
		return nil, ErrNotFound
	}
	return wallet, err
}

func (uc *ExpenseUsecase) GetWallets(ctx context.Context, userID uuid.UUID) ([]*domain.Wallet, error) {
	return uc.walletRepo.FindByUserID(ctx, userID)
}

func (uc *ExpenseUsecase) UpdateWallet(ctx context.Context, id, userID uuid.UUID, req *domain.UpdateWalletRequest) (*domain.Wallet, error) {
	wallet, err := uc.walletRepo.FindByID(ctx, id, userID)
	if err != nil {
		if errors.Is(err, repository.ErrNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}

	if req.Name != "" {
		wallet.Name = req.Name
	}
	if req.Currency != "" {
		wallet.Currency = req.Currency
	}
	if req.CardNumber != "" {
		wallet.CardNumber = req.CardNumber
	}
	if req.Expiry != "" {
		wallet.Expiry = req.Expiry
	}
	if req.Provider != "" {
		wallet.Provider = req.Provider
	}
	if req.Icon != "" {
		wallet.Icon = req.Icon
	}
	if req.WalletType != "" {
		wallet.WalletType = req.WalletType
	}

	if err := uc.walletRepo.Update(ctx, wallet); err != nil {
		return nil, err
	}
	return wallet, nil
}

func (uc *ExpenseUsecase) DeleteWallet(ctx context.Context, id, userID uuid.UUID) error {
	err := uc.walletRepo.Delete(ctx, id, userID)
	if errors.Is(err, repository.ErrNotFound) {
		return ErrNotFound
	}
	return err
}

// ===== CATEGORY OPERATIONS =====

func (uc *ExpenseUsecase) CreateCategory(ctx context.Context, userID uuid.UUID, req *domain.CreateCategoryRequest) (*domain.Category, error) {
	category := &domain.Category{
		UserID:   userID,
		Name:     req.Name,
		Type:     req.Type,
		Icon:     req.Icon,
		ColorHex: req.ColorHex,
	}
	if err := uc.categoryRepo.Create(ctx, category); err != nil {
		return nil, err
	}
	return category, nil
}

func (uc *ExpenseUsecase) GetCategory(ctx context.Context, id, userID uuid.UUID) (*domain.Category, error) {
	category, err := uc.categoryRepo.FindByID(ctx, id, userID)
	if errors.Is(err, repository.ErrNotFound) {
		return nil, ErrNotFound
	}
	return category, err
}

func (uc *ExpenseUsecase) GetCategories(ctx context.Context, userID uuid.UUID, categoryType *domain.CategoryType) ([]*domain.Category, error) {
	return uc.categoryRepo.FindByUserID(ctx, userID, categoryType)
}

func (uc *ExpenseUsecase) UpdateCategory(ctx context.Context, id, userID uuid.UUID, req *domain.UpdateCategoryRequest) (*domain.Category, error) {
	category, err := uc.categoryRepo.FindByID(ctx, id, userID)
	if err != nil {
		if errors.Is(err, repository.ErrNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}

	if req.Name != "" {
		category.Name = req.Name
	}
	if req.Icon != "" {
		category.Icon = req.Icon
	}
	if req.ColorHex != "" {
		category.ColorHex = req.ColorHex
	}

	if err := uc.categoryRepo.Update(ctx, category); err != nil {
		return nil, err
	}
	return category, nil
}

func (uc *ExpenseUsecase) DeleteCategory(ctx context.Context, id, userID uuid.UUID) error {
	err := uc.categoryRepo.Delete(ctx, id, userID)
	if errors.Is(err, repository.ErrNotFound) {
		return ErrNotFound
	}
	return err
}

func (uc *ExpenseUsecase) InitializeCategories(ctx context.Context, userID uuid.UUID) error {
	// Check if user has categories
	categories, err := uc.categoryRepo.FindByUserID(ctx, userID, nil)
	if err != nil {
		return err
	}
	if len(categories) > 0 {
		return nil // Already has categories
	}
	return uc.categoryRepo.CreateDefaults(ctx, userID)
}

// ===== TRANSACTION OPERATIONS =====

func (uc *ExpenseUsecase) CreateTransaction(ctx context.Context, userID uuid.UUID, req *domain.CreateTransactionRequest) (*domain.Transaction, error) {
	tx := &domain.Transaction{
		UserID:          userID,
		WalletID:        req.WalletID,
		CategoryID:      req.CategoryID,
		Amount:          req.Amount,
		Type:            req.Type,
		Description:     req.Description,
		TransactionDate: req.TransactionDate,
	}

	if err := uc.transactionRepo.Create(ctx, tx); err != nil {
		return nil, err
	}

	// Update wallet balance if wallet is specified
	if req.WalletID != nil {
		amount := req.Amount
		if req.Type == domain.TransactionTypeExpense {
			amount = -amount
		}
		_ = uc.walletRepo.UpdateBalance(ctx, *req.WalletID, amount)
	}

	return tx, nil
}

func (uc *ExpenseUsecase) GetTransaction(ctx context.Context, id, userID uuid.UUID) (*domain.Transaction, error) {
	tx, err := uc.transactionRepo.FindByID(ctx, id, userID)
	if errors.Is(err, repository.ErrNotFound) {
		return nil, ErrNotFound
	}
	return tx, err
}

func (uc *ExpenseUsecase) GetTransactions(ctx context.Context, userID uuid.UUID, filter *domain.TransactionFilter) (*domain.PaginatedResponse, error) {
	if filter.Page < 1 {
		filter.Page = 1
	}
	if filter.Limit < 1 {
		filter.Limit = 10
	}

	transactions, total, err := uc.transactionRepo.FindByUserID(ctx, userID, filter)
	if err != nil {
		return nil, err
	}

	totalPages := int(total) / filter.Limit
	if int(total)%filter.Limit > 0 {
		totalPages++
	}

	return &domain.PaginatedResponse{
		Data:       transactions,
		Total:      total,
		Page:       filter.Page,
		Limit:      filter.Limit,
		TotalPages: totalPages,
	}, nil
}

func (uc *ExpenseUsecase) UpdateTransaction(ctx context.Context, id, userID uuid.UUID, req *domain.UpdateTransactionRequest) (*domain.Transaction, error) {
	tx, err := uc.transactionRepo.FindByID(ctx, id, userID)
	if err != nil {
		if errors.Is(err, repository.ErrNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}

	oldAmount := tx.Amount
	oldType := tx.Type
	oldWalletID := tx.WalletID

	if req.WalletID != nil {
		tx.WalletID = req.WalletID
	}
	if req.CategoryID != nil {
		tx.CategoryID = req.CategoryID
	}
	if req.Amount != nil {
		tx.Amount = *req.Amount
	}
	if req.Type != nil {
		tx.Type = *req.Type
	}
	if req.Description != nil {
		tx.Description = *req.Description
	}
	if req.TransactionDate != nil {
		tx.TransactionDate = *req.TransactionDate
	}

	if err := uc.transactionRepo.Update(ctx, tx); err != nil {
		return nil, err
	}

	// Update wallet balances if needed
	if oldWalletID != nil {
		// Reverse old transaction
		reverseAmount := oldAmount
		if oldType == domain.TransactionTypeIncome {
			reverseAmount = -reverseAmount
		}
		_ = uc.walletRepo.UpdateBalance(ctx, *oldWalletID, reverseAmount)
	}

	if tx.WalletID != nil {
		// Apply new transaction
		newAmount := tx.Amount
		if tx.Type == domain.TransactionTypeExpense {
			newAmount = -newAmount
		}
		_ = uc.walletRepo.UpdateBalance(ctx, *tx.WalletID, newAmount)
	}

	return tx, nil
}

func (uc *ExpenseUsecase) DeleteTransaction(ctx context.Context, id, userID uuid.UUID) error {
	tx, err := uc.transactionRepo.FindByID(ctx, id, userID)
	if err != nil {
		if errors.Is(err, repository.ErrNotFound) {
			return ErrNotFound
		}
		return err
	}

	if err := uc.transactionRepo.Delete(ctx, id, userID); err != nil {
		return err
	}

	// Update wallet balance
	if tx.WalletID != nil {
		reverseAmount := tx.Amount
		if tx.Type == domain.TransactionTypeIncome {
			reverseAmount = -reverseAmount
		}
		_ = uc.walletRepo.UpdateBalance(ctx, *tx.WalletID, reverseAmount)
	}

	return nil
}

// ===== BUDGET OPERATIONS =====

func (uc *ExpenseUsecase) CreateBudget(ctx context.Context, userID uuid.UUID, req *domain.CreateBudgetRequest) (*domain.Budget, error) {
	budget := &domain.Budget{
		UserID:      userID,
		CategoryID:  req.CategoryID,
		AmountLimit: req.AmountLimit,
		Period:      req.Period,
		ColorHex:    req.ColorHex,
	}
	if err := uc.budgetRepo.Create(ctx, budget); err != nil {
		return nil, err
	}
	return budget, nil
}

func (uc *ExpenseUsecase) GetBudget(ctx context.Context, id, userID uuid.UUID) (*domain.Budget, error) {
	budget, err := uc.budgetRepo.FindByID(ctx, id, userID)
	if errors.Is(err, repository.ErrNotFound) {
		return nil, ErrNotFound
	}
	return budget, err
}

func (uc *ExpenseUsecase) GetBudgets(ctx context.Context, userID uuid.UUID) ([]*domain.Budget, error) {
	now := time.Now()
	startOfMonth := time.Date(now.Year(), now.Month(), 1, 0, 0, 0, 0, now.Location())
	endOfMonth := startOfMonth.AddDate(0, 1, 0).Add(-time.Second)

	return uc.budgetRepo.GetWithSpending(ctx, userID, startOfMonth, endOfMonth)
}

func (uc *ExpenseUsecase) UpdateBudget(ctx context.Context, id, userID uuid.UUID, req *domain.UpdateBudgetRequest) (*domain.Budget, error) {
	budget, err := uc.budgetRepo.FindByID(ctx, id, userID)
	if err != nil {
		if errors.Is(err, repository.ErrNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}

	if req.AmountLimit != nil {
		budget.AmountLimit = *req.AmountLimit
	}
	if req.ColorHex != nil {
		budget.ColorHex = *req.ColorHex
	}

	if err := uc.budgetRepo.Update(ctx, budget); err != nil {
		return nil, err
	}
	return budget, nil
}

func (uc *ExpenseUsecase) DeleteBudget(ctx context.Context, id, userID uuid.UUID) error {
	err := uc.budgetRepo.Delete(ctx, id, userID)
	if errors.Is(err, repository.ErrNotFound) {
		return ErrNotFound
	}
	return err
}

// ===== DASHBOARD OPERATIONS =====

func (uc *ExpenseUsecase) GetDashboardSummary(ctx context.Context, userID uuid.UUID, period string) (*domain.DashboardSummary, error) {
	now := time.Now()
	var startDate, endDate, prevStartDate, prevEndDate time.Time

	switch period {
	case "current_week":
		startDate = now.AddDate(0, 0, -int(now.Weekday()))
		endDate = now
		prevStartDate = startDate.AddDate(0, 0, -7)
		prevEndDate = startDate.Add(-time.Second)
	case "last_month":
		startDate = time.Date(now.Year(), now.Month()-1, 1, 0, 0, 0, 0, now.Location())
		endDate = time.Date(now.Year(), now.Month(), 1, 0, 0, 0, 0, now.Location()).Add(-time.Second)
		prevStartDate = time.Date(now.Year(), now.Month()-2, 1, 0, 0, 0, 0, now.Location())
		prevEndDate = startDate.Add(-time.Second)
	default: // current_month
		startDate = time.Date(now.Year(), now.Month(), 1, 0, 0, 0, 0, now.Location())
		endDate = now
		prevStartDate = time.Date(now.Year(), now.Month()-1, 1, 0, 0, 0, 0, now.Location())
		prevEndDate = startDate.Add(-time.Second)
	}

	// Get current period stats
	income, _ := uc.transactionRepo.GetSumByType(ctx, userID, domain.TransactionTypeIncome, startDate, endDate)
	expense, _ := uc.transactionRepo.GetSumByType(ctx, userID, domain.TransactionTypeExpense, startDate, endDate)

	// Get previous period stats for comparison
	prevIncome, _ := uc.transactionRepo.GetSumByType(ctx, userID, domain.TransactionTypeIncome, prevStartDate, prevEndDate)
	prevExpense, _ := uc.transactionRepo.GetSumByType(ctx, userID, domain.TransactionTypeExpense, prevStartDate, prevEndDate)

	// Calculate changes
	incomeChange := calculatePercentageChange(prevIncome, income)
	expenseChange := calculatePercentageChange(prevExpense, expense)

	// Get total balance from wallets
	wallets, _ := uc.walletRepo.FindByUserID(ctx, userID)
	var totalBalance float64
	for _, w := range wallets {
		totalBalance += w.Balance
	}

	// Get spending trend
	spendingTrend, _ := uc.transactionRepo.GetSpendingTrend(ctx, userID, startDate, endDate)

	// Get expense breakdown
	expenseBreakdown, _ := uc.transactionRepo.GetExpenseBreakdown(ctx, userID, startDate, endDate)

	return &domain.DashboardSummary{
		TotalBalance:     totalBalance,
		TotalIncome:      income,
		TotalExpense:     expense,
		IncomeChange:     incomeChange,
		ExpenseChange:    expenseChange,
		SpendingTrend:    spendingTrend,
		ExpenseBreakdown: expenseBreakdown,
	}, nil
}

func (uc *ExpenseUsecase) GetRecentTransactions(ctx context.Context, userID uuid.UUID, limit int) ([]*domain.Transaction, error) {
	if limit < 1 {
		limit = 10
	}
	return uc.transactionRepo.GetRecentByUserID(ctx, userID, limit)
}

func (uc *ExpenseUsecase) GetKPIStats(ctx context.Context, userID uuid.UUID) ([]domain.KPIStat, error) {
	now := time.Now()
	startOfMonth := time.Date(now.Year(), now.Month(), 1, 0, 0, 0, 0, now.Location())
	endOfMonth := now
	startOfPrevMonth := time.Date(now.Year(), now.Month()-1, 1, 0, 0, 0, 0, now.Location())
	endOfPrevMonth := startOfMonth.Add(-time.Second)

	// Get wallets for total balance
	wallets, _ := uc.walletRepo.FindByUserID(ctx, userID)
	var totalBalance float64
	for _, w := range wallets {
		totalBalance += w.Balance
	}

	// Get income
	income, _ := uc.transactionRepo.GetSumByType(ctx, userID, domain.TransactionTypeIncome, startOfMonth, endOfMonth)
	prevIncome, _ := uc.transactionRepo.GetSumByType(ctx, userID, domain.TransactionTypeIncome, startOfPrevMonth, endOfPrevMonth)

	// Get expense
	expense, _ := uc.transactionRepo.GetSumByType(ctx, userID, domain.TransactionTypeExpense, startOfMonth, endOfMonth)
	prevExpense, _ := uc.transactionRepo.GetSumByType(ctx, userID, domain.TransactionTypeExpense, startOfPrevMonth, endOfPrevMonth)

	incomeChange := calculatePercentageChange(prevIncome, income)
	expenseChange := calculatePercentageChange(prevExpense, expense)
	balanceChange := calculatePercentageChange(prevIncome-prevExpense, income-expense)

	stats := []domain.KPIStat{
		{
			Label:      "Total Balance",
			Value:      totalBalance,
			Change:     balanceChange,
			ChangeType: changeType(balanceChange),
			Period:     "vs last month",
			Icon:       "account_balance",
			Trend:      trend(balanceChange),
		},
		{
			Label:      "Income (Month)",
			Value:      income,
			Change:     incomeChange,
			ChangeType: changeType(incomeChange),
			Period:     "vs last month",
			Icon:       "arrow_downward",
			Trend:      trend(incomeChange),
		},
		{
			Label:      "Expense (Month)",
			Value:      expense,
			Change:     expenseChange,
			ChangeType: changeType(-expenseChange), // Lower expense is better
			Period:     "vs last month",
			Icon:       "arrow_upward",
			Trend:      trend(-expenseChange),
		},
	}

	return stats, nil
}

func calculatePercentageChange(oldValue, newValue float64) float64 {
	if oldValue == 0 {
		if newValue > 0 {
			return 100
		}
		return 0
	}
	return ((newValue - oldValue) / oldValue) * 100
}

func changeType(change float64) string {
	if change >= 0 {
		return "increase"
	}
	return "decrease"
}

func trend(change float64) string {
	if change >= 0 {
		return "up"
	}
	return "down"
}
