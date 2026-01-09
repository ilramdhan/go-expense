package domain

import (
	"time"

	"github.com/google/uuid"
)

// CreateWalletRequest represents the request to create a wallet
type CreateWalletRequest struct {
	Name       string  `json:"name" validate:"required,min=1,max=50"`
	Currency   string  `json:"currency" validate:"required,len=3"`
	Balance    float64 `json:"balance"`
	CardNumber string  `json:"card_number,omitempty"`
	Expiry     string  `json:"expiry,omitempty"`
	Provider   string  `json:"provider,omitempty"`
	Icon       string  `json:"icon,omitempty"`
	WalletType string  `json:"wallet_type,omitempty"`
}

// UpdateWalletRequest represents the request to update a wallet
type UpdateWalletRequest struct {
	Name       string `json:"name,omitempty"`
	Currency   string `json:"currency,omitempty"`
	CardNumber string `json:"card_number,omitempty"`
	Expiry     string `json:"expiry,omitempty"`
	Provider   string `json:"provider,omitempty"`
	Icon       string `json:"icon,omitempty"`
	WalletType string `json:"wallet_type,omitempty"`
}

// CreateCategoryRequest represents the request to create a category
type CreateCategoryRequest struct {
	Name     string       `json:"name" validate:"required,min=1,max=50"`
	Type     CategoryType `json:"type" validate:"required,oneof=INCOME EXPENSE"`
	Icon     string       `json:"icon,omitempty"`
	ColorHex string       `json:"color_hex,omitempty"`
}

// UpdateCategoryRequest represents the request to update a category
type UpdateCategoryRequest struct {
	Name     string `json:"name,omitempty"`
	Icon     string `json:"icon,omitempty"`
	ColorHex string `json:"color_hex,omitempty"`
}

// CreateTransactionRequest represents the request to create a transaction
type CreateTransactionRequest struct {
	WalletID        *uuid.UUID      `json:"wallet_id,omitempty"`
	CategoryID      *uuid.UUID      `json:"category_id,omitempty"`
	Amount          float64         `json:"amount" validate:"required,gt=0"`
	Type            TransactionType `json:"type" validate:"required,oneof=INCOME EXPENSE"`
	Description     string          `json:"description,omitempty"`
	TransactionDate time.Time       `json:"transaction_date" validate:"required"`
}

// UpdateTransactionRequest represents the request to update a transaction
type UpdateTransactionRequest struct {
	WalletID        *uuid.UUID       `json:"wallet_id,omitempty"`
	CategoryID      *uuid.UUID       `json:"category_id,omitempty"`
	Amount          *float64         `json:"amount,omitempty"`
	Type            *TransactionType `json:"type,omitempty"`
	Description     *string          `json:"description,omitempty"`
	TransactionDate *time.Time       `json:"transaction_date,omitempty"`
}

// TransactionFilter represents filter options for transactions
type TransactionFilter struct {
	Type       *TransactionType
	CategoryID *uuid.UUID
	WalletID   *uuid.UUID
	StartDate  *time.Time
	EndDate    *time.Time
	Search     string
	Page       int
	Limit      int
}

// CreateBudgetRequest represents the request to create a budget
type CreateBudgetRequest struct {
	CategoryID  *uuid.UUID   `json:"category_id,omitempty"`
	AmountLimit float64      `json:"amount_limit" validate:"required,gt=0"`
	Period      BudgetPeriod `json:"period" validate:"required,oneof=MONTHLY WEEKLY"`
	ColorHex    string       `json:"color_hex,omitempty"`
}

// UpdateBudgetRequest represents the request to update a budget
type UpdateBudgetRequest struct {
	AmountLimit *float64 `json:"amount_limit,omitempty"`
	ColorHex    *string  `json:"color_hex,omitempty"`
}

// PaginatedResponse represents a paginated response
type PaginatedResponse struct {
	Data       interface{} `json:"data"`
	Total      int64       `json:"total"`
	Page       int         `json:"page"`
	Limit      int         `json:"limit"`
	TotalPages int         `json:"total_pages"`
}

// DashboardRequest represents the request for dashboard data
type DashboardRequest struct {
	Period string `json:"period"` // current_month, last_month, current_week, etc.
}
