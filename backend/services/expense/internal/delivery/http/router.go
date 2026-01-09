package http

import (
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
	"github.com/labstack/echo/v4"
	"github.com/labstack/echo/v4/middleware"

	"github.com/ilramdhan/expense-tracker/services/expense/config"
)

// SetupRouter configures the Echo router with all routes
func SetupRouter(e *echo.Echo, h *Handler, cfg *config.Config) {
	// Middleware
	e.Use(middleware.Logger())
	e.Use(middleware.Recover())
	e.Use(middleware.RequestID())

	// CORS
	e.Use(middleware.CORSWithConfig(middleware.CORSConfig{
		AllowOrigins:     cfg.AllowedOrigins,
		AllowMethods:     []string{http.MethodGet, http.MethodPost, http.MethodPut, http.MethodDelete, http.MethodOptions},
		AllowHeaders:     []string{echo.HeaderOrigin, echo.HeaderContentType, echo.HeaderAccept, echo.HeaderAuthorization},
		AllowCredentials: true,
	}))

	// Rate limiter
	e.Use(middleware.RateLimiter(middleware.NewRateLimiterMemoryStore(100)))

	// Health check
	e.GET("/health", func(c echo.Context) error {
		return c.JSON(http.StatusOK, map[string]string{"status": "healthy"})
	})

	// API v1 routes - all protected
	api := e.Group("/api/v1")
	api.Use(JWTMiddleware(cfg.JWTSecretKey))

	// Dashboard routes
	dashboard := api.Group("/dashboard")
	dashboard.GET("/summary", h.GetDashboardSummary)
	dashboard.GET("/stats", h.GetKPIStats)
	dashboard.GET("/recent-transactions", h.GetRecentTransactions)

	// Wallet routes
	wallets := api.Group("/wallets")
	wallets.GET("", h.GetWallets)
	wallets.POST("", h.CreateWallet)
	wallets.GET("/:id", h.GetWallet)
	wallets.PUT("/:id", h.UpdateWallet)
	wallets.DELETE("/:id", h.DeleteWallet)

	// Category routes
	categories := api.Group("/categories")
	categories.GET("", h.GetCategories)
	categories.POST("", h.CreateCategory)
	categories.PUT("/:id", h.UpdateCategory)
	categories.DELETE("/:id", h.DeleteCategory)
	categories.POST("/initialize", h.InitializeCategories)

	// Transaction routes
	transactions := api.Group("/transactions")
	transactions.GET("", h.GetTransactions)
	transactions.POST("", h.CreateTransaction)
	transactions.GET("/:id", h.GetTransaction)
	transactions.PUT("/:id", h.UpdateTransaction)
	transactions.DELETE("/:id", h.DeleteTransaction)

	// Budget routes
	budgets := api.Group("/budgets")
	budgets.GET("", h.GetBudgets)
	budgets.POST("", h.CreateBudget)
	budgets.GET("/:id", h.GetBudget)
	budgets.PUT("/:id", h.UpdateBudget)
	budgets.DELETE("/:id", h.DeleteBudget)
}

// Claims represents the JWT claims
type Claims struct {
	UserID uuid.UUID `json:"user_id"`
	Email  string    `json:"email"`
	jwt.RegisteredClaims
}

// JWTMiddleware creates a middleware that validates JWT tokens
func JWTMiddleware(secretKey string) echo.MiddlewareFunc {
	return func(next echo.HandlerFunc) echo.HandlerFunc {
		return func(c echo.Context) error {
			authHeader := c.Request().Header.Get("Authorization")
			if authHeader == "" {
				return c.JSON(http.StatusUnauthorized, map[string]interface{}{
					"success": false,
					"message": "Missing authorization header",
				})
			}

			parts := strings.Split(authHeader, " ")
			if len(parts) != 2 || parts[0] != "Bearer" {
				return c.JSON(http.StatusUnauthorized, map[string]interface{}{
					"success": false,
					"message": "Invalid authorization header format",
				})
			}

			token, err := jwt.ParseWithClaims(parts[1], &Claims{}, func(token *jwt.Token) (interface{}, error) {
				if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
					return nil, echo.ErrUnauthorized
				}
				return []byte(secretKey), nil
			})

			if err != nil {
				return c.JSON(http.StatusUnauthorized, map[string]interface{}{
					"success": false,
					"message": "Invalid or expired token",
				})
			}

			claims, ok := token.Claims.(*Claims)
			if !ok || !token.Valid {
				return c.JSON(http.StatusUnauthorized, map[string]interface{}{
					"success": false,
					"message": "Invalid token claims",
				})
			}

			// Set user info in context
			c.Set("user_id", claims.UserID)
			c.Set("email", claims.Email)

			return next(c)
		}
	}
}
