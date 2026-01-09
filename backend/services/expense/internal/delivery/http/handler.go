package http

import (
	"net/http"
	"strconv"
	"time"

	"github.com/google/uuid"
	"github.com/labstack/echo/v4"

	"github.com/ilramdhan/expense-tracker/services/expense/internal/domain"
	"github.com/ilramdhan/expense-tracker/services/expense/internal/usecase"
)

// Handler handles HTTP requests for expense operations
type Handler struct {
	expenseUsecase *usecase.ExpenseUsecase
}

// NewHandler creates a new expense handler
func NewHandler(expenseUsecase *usecase.ExpenseUsecase) *Handler {
	return &Handler{expenseUsecase: expenseUsecase}
}

// Response represents a standard API response
type Response struct {
	Success bool        `json:"success"`
	Message string      `json:"message,omitempty"`
	Data    interface{} `json:"data,omitempty"`
	Errors  interface{} `json:"errors,omitempty"`
}

func successResponse(c echo.Context, data interface{}) error {
	return c.JSON(http.StatusOK, Response{Success: true, Data: data})
}

func createdResponse(c echo.Context, data interface{}) error {
	return c.JSON(http.StatusCreated, Response{Success: true, Data: data})
}

func errorResponse(c echo.Context, status int, message string, errs interface{}) error {
	return c.JSON(status, Response{Success: false, Message: message, Errors: errs})
}

func (h *Handler) getUserID(c echo.Context) uuid.UUID {
	userIDStr := c.Get("user_id")
	if userIDStr == nil {
		return uuid.Nil
	}
	userID, ok := userIDStr.(uuid.UUID)
	if !ok {
		return uuid.Nil
	}
	return userID
}

// ===== DASHBOARD HANDLERS =====

func (h *Handler) GetDashboardSummary(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	period := c.QueryParam("period")
	if period == "" {
		period = "current_month"
	}

	summary, err := h.expenseUsecase.GetDashboardSummary(c.Request().Context(), userID, period)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to get dashboard summary", nil)
	}

	return successResponse(c, summary)
}

func (h *Handler) GetKPIStats(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	stats, err := h.expenseUsecase.GetKPIStats(c.Request().Context(), userID)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to get KPI stats", nil)
	}

	return successResponse(c, stats)
}

func (h *Handler) GetRecentTransactions(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	limit, _ := strconv.Atoi(c.QueryParam("limit"))
	if limit < 1 {
		limit = 10
	}

	transactions, err := h.expenseUsecase.GetRecentTransactions(c.Request().Context(), userID, limit)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to get recent transactions", nil)
	}

	return successResponse(c, transactions)
}

// ===== WALLET HANDLERS =====

func (h *Handler) CreateWallet(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	var req domain.CreateWalletRequest
	if err := c.Bind(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid request body", nil)
	}

	wallet, err := h.expenseUsecase.CreateWallet(c.Request().Context(), userID, &req)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to create wallet", nil)
	}

	return createdResponse(c, wallet)
}

func (h *Handler) GetWallets(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	wallets, err := h.expenseUsecase.GetWallets(c.Request().Context(), userID)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to get wallets", nil)
	}

	return successResponse(c, wallets)
}

func (h *Handler) GetWallet(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid wallet ID", nil)
	}

	wallet, err := h.expenseUsecase.GetWallet(c.Request().Context(), id, userID)
	if err != nil {
		if err == usecase.ErrNotFound {
			return errorResponse(c, http.StatusNotFound, "Wallet not found", nil)
		}
		return errorResponse(c, http.StatusInternalServerError, "Failed to get wallet", nil)
	}

	return successResponse(c, wallet)
}

func (h *Handler) UpdateWallet(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid wallet ID", nil)
	}

	var req domain.UpdateWalletRequest
	if err := c.Bind(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid request body", nil)
	}

	wallet, err := h.expenseUsecase.UpdateWallet(c.Request().Context(), id, userID, &req)
	if err != nil {
		if err == usecase.ErrNotFound {
			return errorResponse(c, http.StatusNotFound, "Wallet not found", nil)
		}
		return errorResponse(c, http.StatusInternalServerError, "Failed to update wallet", nil)
	}

	return successResponse(c, wallet)
}

func (h *Handler) DeleteWallet(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid wallet ID", nil)
	}

	if err := h.expenseUsecase.DeleteWallet(c.Request().Context(), id, userID); err != nil {
		if err == usecase.ErrNotFound {
			return errorResponse(c, http.StatusNotFound, "Wallet not found", nil)
		}
		return errorResponse(c, http.StatusInternalServerError, "Failed to delete wallet", nil)
	}

	return successResponse(c, map[string]string{"message": "Wallet deleted successfully"})
}

// ===== CATEGORY HANDLERS =====

func (h *Handler) CreateCategory(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	var req domain.CreateCategoryRequest
	if err := c.Bind(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid request body", nil)
	}

	category, err := h.expenseUsecase.CreateCategory(c.Request().Context(), userID, &req)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to create category", nil)
	}

	return createdResponse(c, category)
}

func (h *Handler) GetCategories(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	var categoryType *domain.CategoryType
	if typeStr := c.QueryParam("type"); typeStr != "" {
		t := domain.CategoryType(typeStr)
		categoryType = &t
	}

	categories, err := h.expenseUsecase.GetCategories(c.Request().Context(), userID, categoryType)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to get categories", nil)
	}

	return successResponse(c, categories)
}

func (h *Handler) UpdateCategory(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid category ID", nil)
	}

	var req domain.UpdateCategoryRequest
	if err := c.Bind(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid request body", nil)
	}

	category, err := h.expenseUsecase.UpdateCategory(c.Request().Context(), id, userID, &req)
	if err != nil {
		if err == usecase.ErrNotFound {
			return errorResponse(c, http.StatusNotFound, "Category not found", nil)
		}
		return errorResponse(c, http.StatusInternalServerError, "Failed to update category", nil)
	}

	return successResponse(c, category)
}

func (h *Handler) DeleteCategory(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid category ID", nil)
	}

	if err := h.expenseUsecase.DeleteCategory(c.Request().Context(), id, userID); err != nil {
		if err == usecase.ErrNotFound {
			return errorResponse(c, http.StatusNotFound, "Category not found", nil)
		}
		return errorResponse(c, http.StatusInternalServerError, "Failed to delete category", nil)
	}

	return successResponse(c, map[string]string{"message": "Category deleted successfully"})
}

func (h *Handler) InitializeCategories(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	if err := h.expenseUsecase.InitializeCategories(c.Request().Context(), userID); err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to initialize categories", nil)
	}

	return successResponse(c, map[string]string{"message": "Categories initialized successfully"})
}

// ===== TRANSACTION HANDLERS =====

func (h *Handler) CreateTransaction(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	var req domain.CreateTransactionRequest
	if err := c.Bind(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid request body", nil)
	}

	tx, err := h.expenseUsecase.CreateTransaction(c.Request().Context(), userID, &req)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to create transaction", nil)
	}

	return createdResponse(c, tx)
}

func (h *Handler) GetTransactions(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	filter := &domain.TransactionFilter{
		Page:   1,
		Limit:  10,
		Search: c.QueryParam("search"),
	}

	if page, err := strconv.Atoi(c.QueryParam("page")); err == nil {
		filter.Page = page
	}
	if limit, err := strconv.Atoi(c.QueryParam("limit")); err == nil {
		filter.Limit = limit
	}
	if typeStr := c.QueryParam("type"); typeStr != "" {
		t := domain.TransactionType(typeStr)
		filter.Type = &t
	}
	if catID := c.QueryParam("category_id"); catID != "" {
		if id, err := uuid.Parse(catID); err == nil {
			filter.CategoryID = &id
		}
	}
	if walletID := c.QueryParam("wallet_id"); walletID != "" {
		if id, err := uuid.Parse(walletID); err == nil {
			filter.WalletID = &id
		}
	}
	if startDate := c.QueryParam("start_date"); startDate != "" {
		if t, err := time.Parse("2006-01-02", startDate); err == nil {
			filter.StartDate = &t
		}
	}
	if endDate := c.QueryParam("end_date"); endDate != "" {
		if t, err := time.Parse("2006-01-02", endDate); err == nil {
			filter.EndDate = &t
		}
	}

	result, err := h.expenseUsecase.GetTransactions(c.Request().Context(), userID, filter)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to get transactions", nil)
	}

	return successResponse(c, result)
}

func (h *Handler) GetTransaction(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid transaction ID", nil)
	}

	tx, err := h.expenseUsecase.GetTransaction(c.Request().Context(), id, userID)
	if err != nil {
		if err == usecase.ErrNotFound {
			return errorResponse(c, http.StatusNotFound, "Transaction not found", nil)
		}
		return errorResponse(c, http.StatusInternalServerError, "Failed to get transaction", nil)
	}

	return successResponse(c, tx)
}

func (h *Handler) UpdateTransaction(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid transaction ID", nil)
	}

	var req domain.UpdateTransactionRequest
	if err := c.Bind(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid request body", nil)
	}

	tx, err := h.expenseUsecase.UpdateTransaction(c.Request().Context(), id, userID, &req)
	if err != nil {
		if err == usecase.ErrNotFound {
			return errorResponse(c, http.StatusNotFound, "Transaction not found", nil)
		}
		return errorResponse(c, http.StatusInternalServerError, "Failed to update transaction", nil)
	}

	return successResponse(c, tx)
}

func (h *Handler) DeleteTransaction(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid transaction ID", nil)
	}

	if err := h.expenseUsecase.DeleteTransaction(c.Request().Context(), id, userID); err != nil {
		if err == usecase.ErrNotFound {
			return errorResponse(c, http.StatusNotFound, "Transaction not found", nil)
		}
		return errorResponse(c, http.StatusInternalServerError, "Failed to delete transaction", nil)
	}

	return successResponse(c, map[string]string{"message": "Transaction deleted successfully"})
}

// ===== BUDGET HANDLERS =====

func (h *Handler) CreateBudget(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	var req domain.CreateBudgetRequest
	if err := c.Bind(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid request body", nil)
	}

	budget, err := h.expenseUsecase.CreateBudget(c.Request().Context(), userID, &req)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to create budget", nil)
	}

	return createdResponse(c, budget)
}

func (h *Handler) GetBudgets(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	budgets, err := h.expenseUsecase.GetBudgets(c.Request().Context(), userID)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to get budgets", nil)
	}

	return successResponse(c, budgets)
}

func (h *Handler) GetBudget(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid budget ID", nil)
	}

	budget, err := h.expenseUsecase.GetBudget(c.Request().Context(), id, userID)
	if err != nil {
		if err == usecase.ErrNotFound {
			return errorResponse(c, http.StatusNotFound, "Budget not found", nil)
		}
		return errorResponse(c, http.StatusInternalServerError, "Failed to get budget", nil)
	}

	return successResponse(c, budget)
}

func (h *Handler) UpdateBudget(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid budget ID", nil)
	}

	var req domain.UpdateBudgetRequest
	if err := c.Bind(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid request body", nil)
	}

	budget, err := h.expenseUsecase.UpdateBudget(c.Request().Context(), id, userID, &req)
	if err != nil {
		if err == usecase.ErrNotFound {
			return errorResponse(c, http.StatusNotFound, "Budget not found", nil)
		}
		return errorResponse(c, http.StatusInternalServerError, "Failed to update budget", nil)
	}

	return successResponse(c, budget)
}

func (h *Handler) DeleteBudget(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid budget ID", nil)
	}

	if err := h.expenseUsecase.DeleteBudget(c.Request().Context(), id, userID); err != nil {
		if err == usecase.ErrNotFound {
			return errorResponse(c, http.StatusNotFound, "Budget not found", nil)
		}
		return errorResponse(c, http.StatusInternalServerError, "Failed to delete budget", nil)
	}

	return successResponse(c, map[string]string{"message": "Budget deleted successfully"})
}
