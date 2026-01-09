package domain

import (
	"time"

	"github.com/google/uuid"
)

// TransactionType represents the type of transaction
type TransactionType string

const (
	TransactionTypeIncome  TransactionType = "INCOME"
	TransactionTypeExpense TransactionType = "EXPENSE"
)

// CategoryType represents the type of category
type CategoryType string

const (
	CategoryTypeIncome  CategoryType = "INCOME"
	CategoryTypeExpense CategoryType = "EXPENSE"
)

// BudgetPeriod represents the budget period
type BudgetPeriod string

const (
	BudgetPeriodMonthly BudgetPeriod = "MONTHLY"
	BudgetPeriodWeekly  BudgetPeriod = "WEEKLY"
)

// Wallet represents a user's wallet/account
type Wallet struct {
	ID         uuid.UUID `json:"id"`
	UserID     uuid.UUID `json:"user_id"`
	Name       string    `json:"name"`
	Currency   string    `json:"currency"`
	Balance    float64   `json:"balance"`
	CardNumber string    `json:"card_number,omitempty"`
	Expiry     string    `json:"expiry,omitempty"`
	Provider   string    `json:"provider,omitempty"` // visa, mastercard, other
	Icon       string    `json:"icon,omitempty"`
	WalletType string    `json:"wallet_type"` // dark, light, primary
	IsActive   bool      `json:"is_active"`
	CreatedAt  time.Time `json:"created_at"`
	UpdatedAt  time.Time `json:"updated_at"`
}

// Category represents a transaction category
type Category struct {
	ID        uuid.UUID    `json:"id"`
	UserID    uuid.UUID    `json:"user_id"`
	Name      string       `json:"name"`
	Type      CategoryType `json:"type"`
	Icon      string       `json:"icon,omitempty"`
	ColorHex  string       `json:"color_hex,omitempty"`
	IsDefault bool         `json:"is_default"`
	CreatedAt time.Time    `json:"created_at"`
	UpdatedAt time.Time    `json:"updated_at"`
}

// Transaction represents a financial transaction
type Transaction struct {
	ID              uuid.UUID       `json:"id"`
	UserID          uuid.UUID       `json:"user_id"`
	WalletID        *uuid.UUID      `json:"wallet_id,omitempty"`
	CategoryID      *uuid.UUID      `json:"category_id,omitempty"`
	Amount          float64         `json:"amount"`
	Type            TransactionType `json:"type"`
	Description     string          `json:"description,omitempty"`
	TransactionDate time.Time       `json:"transaction_date"`
	CreatedAt       time.Time       `json:"created_at"`
	UpdatedAt       time.Time       `json:"updated_at"`

	// Joined fields for display
	CategoryName  string `json:"category_name,omitempty"`
	CategoryIcon  string `json:"category_icon,omitempty"`
	CategoryColor string `json:"category_color,omitempty"`
	WalletName    string `json:"wallet_name,omitempty"`
}

// Budget represents a spending budget
type Budget struct {
	ID          uuid.UUID    `json:"id"`
	UserID      uuid.UUID    `json:"user_id"`
	CategoryID  *uuid.UUID   `json:"category_id,omitempty"`
	AmountLimit float64      `json:"amount_limit"`
	Period      BudgetPeriod `json:"period"`
	ColorHex    string       `json:"color_hex,omitempty"`
	CreatedAt   time.Time    `json:"created_at"`
	UpdatedAt   time.Time    `json:"updated_at"`

	// Calculated fields
	SpentAmount     float64 `json:"spent_amount,omitempty"`
	RemainingAmount float64 `json:"remaining_amount,omitempty"`
	SpentPercentage float64 `json:"spent_percentage,omitempty"`
	CategoryName    string  `json:"category_name,omitempty"`
	CategoryIcon    string  `json:"category_icon,omitempty"`
}

// DashboardSummary represents the dashboard summary data
type DashboardSummary struct {
	TotalBalance     float64             `json:"total_balance"`
	TotalIncome      float64             `json:"total_income"`
	TotalExpense     float64             `json:"total_expense"`
	BalanceChange    float64             `json:"balance_change"` // percentage change
	IncomeChange     float64             `json:"income_change"`  // percentage change
	ExpenseChange    float64             `json:"expense_change"` // percentage change
	SpendingTrend    []SpendingPoint     `json:"spending_trend"`
	ExpenseBreakdown []CategoryBreakdown `json:"expense_breakdown"`
}

// SpendingPoint represents a point on the spending trend chart
type SpendingPoint struct {
	Date   string  `json:"date"`
	Amount float64 `json:"amount"`
}

// CategoryBreakdown represents category breakdown for charts
type CategoryBreakdown struct {
	Name       string  `json:"name"`
	Amount     float64 `json:"amount"`
	Percentage float64 `json:"percentage"`
	Color      string  `json:"color"`
}

// KPIStat represents a KPI statistic card
type KPIStat struct {
	Label      string  `json:"label"`
	Value      float64 `json:"value"`
	Change     float64 `json:"change"`
	ChangeType string  `json:"change_type"` // increase, decrease
	Period     string  `json:"period"`
	Icon       string  `json:"icon"`
	Trend      string  `json:"trend"` // up, down
}
