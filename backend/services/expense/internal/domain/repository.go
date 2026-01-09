package domain

import (
	"context"
	"time"

	"github.com/google/uuid"
)

// WalletRepository defines the interface for wallet data access
type WalletRepository interface {
	Create(ctx context.Context, wallet *Wallet) error
	FindByID(ctx context.Context, id, userID uuid.UUID) (*Wallet, error)
	FindByUserID(ctx context.Context, userID uuid.UUID) ([]*Wallet, error)
	Update(ctx context.Context, wallet *Wallet) error
	Delete(ctx context.Context, id, userID uuid.UUID) error
	UpdateBalance(ctx context.Context, id uuid.UUID, amount float64) error
}

// CategoryRepository defines the interface for category data access
type CategoryRepository interface {
	Create(ctx context.Context, category *Category) error
	FindByID(ctx context.Context, id, userID uuid.UUID) (*Category, error)
	FindByUserID(ctx context.Context, userID uuid.UUID, categoryType *CategoryType) ([]*Category, error)
	Update(ctx context.Context, category *Category) error
	Delete(ctx context.Context, id, userID uuid.UUID) error
	CreateDefaults(ctx context.Context, userID uuid.UUID) error
}

// TransactionRepository defines the interface for transaction data access
type TransactionRepository interface {
	Create(ctx context.Context, transaction *Transaction) error
	FindByID(ctx context.Context, id, userID uuid.UUID) (*Transaction, error)
	FindByUserID(ctx context.Context, userID uuid.UUID, filter *TransactionFilter) ([]*Transaction, int64, error)
	Update(ctx context.Context, transaction *Transaction) error
	Delete(ctx context.Context, id, userID uuid.UUID) error
	GetRecentByUserID(ctx context.Context, userID uuid.UUID, limit int) ([]*Transaction, error)
	GetSumByType(ctx context.Context, userID uuid.UUID, txType TransactionType, startDate, endDate time.Time) (float64, error)
	GetSpendingTrend(ctx context.Context, userID uuid.UUID, startDate, endDate time.Time) ([]SpendingPoint, error)
	GetExpenseBreakdown(ctx context.Context, userID uuid.UUID, startDate, endDate time.Time) ([]CategoryBreakdown, error)
}

// BudgetRepository defines the interface for budget data access
type BudgetRepository interface {
	Create(ctx context.Context, budget *Budget) error
	FindByID(ctx context.Context, id, userID uuid.UUID) (*Budget, error)
	FindByUserID(ctx context.Context, userID uuid.UUID) ([]*Budget, error)
	Update(ctx context.Context, budget *Budget) error
	Delete(ctx context.Context, id, userID uuid.UUID) error
	GetWithSpending(ctx context.Context, userID uuid.UUID, startDate, endDate time.Time) ([]*Budget, error)
}
