package http

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"time"

	"github.com/google/uuid"
	"github.com/labstack/echo/v4"
	"golang.org/x/oauth2"
	"golang.org/x/oauth2/github"
	"golang.org/x/oauth2/google"

	"github.com/ilramdhan/expense-tracker/services/auth/config"
	"github.com/ilramdhan/expense-tracker/services/auth/internal/domain"
	"github.com/ilramdhan/expense-tracker/services/auth/internal/usecase"
	"github.com/ilramdhan/expense-tracker/services/auth/pkg/jwt"
	"github.com/ilramdhan/expense-tracker/services/auth/pkg/validator"
)

// Handler handles HTTP requests for auth
type Handler struct {
	authUsecase  *usecase.AuthUsecase
	jwtManager   *jwt.Manager
	validator    *validator.Validator
	cfg          *config.Config
	googleConfig *oauth2.Config
	githubConfig *oauth2.Config
}

// NewHandler creates a new auth handler
func NewHandler(authUsecase *usecase.AuthUsecase, jwtManager *jwt.Manager, cfg *config.Config) *Handler {
	var googleConfig *oauth2.Config
	if cfg.GoogleClientID != "" {
		googleConfig = &oauth2.Config{
			ClientID:     cfg.GoogleClientID,
			ClientSecret: cfg.GoogleClientSecret,
			RedirectURL:  cfg.GoogleRedirectURL,
			Scopes:       []string{"email", "profile"},
			Endpoint:     google.Endpoint,
		}
	}

	var githubConfig *oauth2.Config
	if cfg.GitHubClientID != "" {
		githubConfig = &oauth2.Config{
			ClientID:     cfg.GitHubClientID,
			ClientSecret: cfg.GitHubClientSecret,
			RedirectURL:  cfg.GitHubRedirectURL,
			Scopes:       []string{"user:email", "read:user"},
			Endpoint:     github.Endpoint,
		}
	}

	return &Handler{
		authUsecase:  authUsecase,
		jwtManager:   jwtManager,
		validator:    validator.New(),
		cfg:          cfg,
		googleConfig: googleConfig,
		githubConfig: githubConfig,
	}
}

// Response represents a standard API response
type Response struct {
	Success bool        `json:"success"`
	Message string      `json:"message,omitempty"`
	Data    interface{} `json:"data,omitempty"`
	Errors  interface{} `json:"errors,omitempty"`
}

func successResponse(c echo.Context, data interface{}) error {
	return c.JSON(http.StatusOK, Response{
		Success: true,
		Data:    data,
	})
}

func createdResponse(c echo.Context, data interface{}) error {
	return c.JSON(http.StatusCreated, Response{
		Success: true,
		Data:    data,
	})
}

func errorResponse(c echo.Context, status int, message string, errs interface{}) error {
	return c.JSON(status, Response{
		Success: false,
		Message: message,
		Errors:  errs,
	})
}

// Register handles user registration
func (h *Handler) Register(c echo.Context) error {
	var req domain.RegisterRequest
	if err := c.Bind(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid request body", nil)
	}

	if err := h.validator.Validate(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Validation failed", h.validator.ValidationErrors(err))
	}

	authResp, err := h.authUsecase.Register(c.Request().Context(), &req)
	if err != nil {
		if errors.Is(err, usecase.ErrUserAlreadyExists) {
			return errorResponse(c, http.StatusConflict, "Email already registered", nil)
		}
		return errorResponse(c, http.StatusInternalServerError, "Registration failed", nil)
	}

	// Set refresh token as HTTP-only cookie
	h.setRefreshTokenCookie(c, authResp.RefreshToken)

	return createdResponse(c, map[string]interface{}{
		"access_token": authResp.AccessToken,
		"user":         authResp.User,
	})
}

// Login handles user login
func (h *Handler) Login(c echo.Context) error {
	var req domain.LoginRequest
	if err := c.Bind(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid request body", nil)
	}

	if err := h.validator.Validate(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Validation failed", h.validator.ValidationErrors(err))
	}

	authResp, err := h.authUsecase.Login(c.Request().Context(), &req)
	if err != nil {
		if errors.Is(err, usecase.ErrInvalidCredentials) {
			return errorResponse(c, http.StatusUnauthorized, "Invalid email or password", nil)
		}
		return errorResponse(c, http.StatusInternalServerError, err.Error(), nil)
	}

	// Set refresh token as HTTP-only cookie
	h.setRefreshTokenCookie(c, authResp.RefreshToken)

	return successResponse(c, map[string]interface{}{
		"access_token": authResp.AccessToken,
		"user":         authResp.User,
	})
}

// RefreshToken handles token refresh
func (h *Handler) RefreshToken(c echo.Context) error {
	// Get refresh token from cookie
	cookie, err := c.Cookie("refresh_token")
	if err != nil {
		return errorResponse(c, http.StatusUnauthorized, "Refresh token not found", nil)
	}

	authResp, err := h.authUsecase.RefreshToken(c.Request().Context(), cookie.Value)
	if err != nil {
		return errorResponse(c, http.StatusUnauthorized, "Invalid or expired refresh token", nil)
	}

	// Set new refresh token cookie
	h.setRefreshTokenCookie(c, authResp.RefreshToken)

	return successResponse(c, map[string]interface{}{
		"access_token": authResp.AccessToken,
	})
}

// Logout handles user logout
func (h *Handler) Logout(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	if err := h.authUsecase.Logout(c.Request().Context(), userID); err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Logout failed", nil)
	}

	// Clear refresh token cookie
	c.SetCookie(&http.Cookie{
		Name:     "refresh_token",
		Value:    "",
		Path:     "/",
		MaxAge:   -1,
		HttpOnly: true,
		Secure:   false, // Set to true in production with HTTPS
		SameSite: http.SameSiteLaxMode,
	})

	return successResponse(c, map[string]string{"message": "Logged out successfully"})
}

// GetMe returns the current user
func (h *Handler) GetMe(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	user, err := h.authUsecase.GetCurrentUser(c.Request().Context(), userID)
	if err != nil {
		return errorResponse(c, http.StatusNotFound, "User not found", nil)
	}

	return successResponse(c, user)
}

// UpdateProfile updates the user profile
func (h *Handler) UpdateProfile(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	var req domain.UpdateProfileRequest
	if err := c.Bind(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid request body", nil)
	}

	user, err := h.authUsecase.UpdateProfile(c.Request().Context(), userID, &req)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to update profile", nil)
	}

	return successResponse(c, user)
}

// ChangePassword changes the user password
func (h *Handler) ChangePassword(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	var req domain.ChangePasswordRequest
	if err := c.Bind(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid request body", nil)
	}

	if err := h.validator.Validate(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Validation failed", h.validator.ValidationErrors(err))
	}

	if err := h.authUsecase.ChangePassword(c.Request().Context(), userID, &req); err != nil {
		if errors.Is(err, usecase.ErrInvalidCredentials) {
			return errorResponse(c, http.StatusBadRequest, "Current password is incorrect", nil)
		}
		return errorResponse(c, http.StatusInternalServerError, "Failed to change password", nil)
	}

	return successResponse(c, map[string]string{"message": "Password changed successfully"})
}

// GetPreferences returns user preferences
func (h *Handler) GetPreferences(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	prefs, err := h.authUsecase.GetPreferences(c.Request().Context(), userID)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to get preferences", nil)
	}

	return successResponse(c, prefs)
}

// UpdatePreferences updates user preferences
func (h *Handler) UpdatePreferences(c echo.Context) error {
	userID := h.getUserID(c)
	if userID == uuid.Nil {
		return errorResponse(c, http.StatusUnauthorized, "Unauthorized", nil)
	}

	var req domain.UpdatePreferencesRequest
	if err := c.Bind(&req); err != nil {
		return errorResponse(c, http.StatusBadRequest, "Invalid request body", nil)
	}

	prefs, err := h.authUsecase.UpdatePreferences(c.Request().Context(), userID, &req)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to update preferences", nil)
	}

	return successResponse(c, prefs)
}

// GoogleLogin initiates Google OAuth flow
func (h *Handler) GoogleLogin(c echo.Context) error {
	if h.googleConfig == nil {
		return errorResponse(c, http.StatusNotImplemented, "Google OAuth not configured", nil)
	}

	state := generateState()
	c.SetCookie(&http.Cookie{
		Name:     "oauth_state",
		Value:    state,
		Path:     "/",
		MaxAge:   300,
		HttpOnly: true,
		Secure:   false,
		SameSite: http.SameSiteLaxMode,
	})

	url := h.googleConfig.AuthCodeURL(state)
	return c.Redirect(http.StatusTemporaryRedirect, url)
}

// GoogleCallback handles Google OAuth callback
func (h *Handler) GoogleCallback(c echo.Context) error {
	if h.googleConfig == nil {
		return errorResponse(c, http.StatusNotImplemented, "Google OAuth not configured", nil)
	}

	// Verify state
	stateCookie, err := c.Cookie("oauth_state")
	if err != nil || stateCookie.Value != c.QueryParam("state") {
		return errorResponse(c, http.StatusBadRequest, "Invalid state", nil)
	}

	code := c.QueryParam("code")
	if code == "" {
		return errorResponse(c, http.StatusBadRequest, "Missing authorization code", nil)
	}

	token, err := h.googleConfig.Exchange(context.Background(), code)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to exchange token", nil)
	}

	// Get user info from Google
	client := h.googleConfig.Client(context.Background(), token)
	resp, err := client.Get("https://www.googleapis.com/oauth2/v2/userinfo")
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to get user info", nil)
	}
	defer resp.Body.Close()

	body, _ := io.ReadAll(resp.Body)

	var googleUser struct {
		ID      string `json:"id"`
		Email   string `json:"email"`
		Name    string `json:"name"`
		Picture string `json:"picture"`
	}
	if err := json.Unmarshal(body, &googleUser); err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to parse user info", nil)
	}

	oauthInfo := &domain.OAuthUserInfo{
		ID:        googleUser.ID,
		Email:     googleUser.Email,
		Name:      googleUser.Name,
		AvatarURL: googleUser.Picture,
	}

	authResp, err := h.authUsecase.OAuthLogin(c.Request().Context(), "google", oauthInfo)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "OAuth login failed", nil)
	}

	// Set refresh token cookie
	h.setRefreshTokenCookie(c, authResp.RefreshToken)

	// Redirect to frontend with access token
	redirectURL := h.cfg.FrontendURL + "/auth/callback?access_token=" + authResp.AccessToken
	return c.Redirect(http.StatusTemporaryRedirect, redirectURL)
}

// GitHubLogin initiates GitHub OAuth flow
func (h *Handler) GitHubLogin(c echo.Context) error {
	if h.githubConfig == nil {
		return errorResponse(c, http.StatusNotImplemented, "GitHub OAuth not configured", nil)
	}

	state := generateState()
	c.SetCookie(&http.Cookie{
		Name:     "oauth_state",
		Value:    state,
		Path:     "/",
		MaxAge:   300,
		HttpOnly: true,
		Secure:   false,
		SameSite: http.SameSiteLaxMode,
	})

	url := h.githubConfig.AuthCodeURL(state)
	return c.Redirect(http.StatusTemporaryRedirect, url)
}

// GitHubCallback handles GitHub OAuth callback
func (h *Handler) GitHubCallback(c echo.Context) error {
	if h.githubConfig == nil {
		return errorResponse(c, http.StatusNotImplemented, "GitHub OAuth not configured", nil)
	}

	// Verify state
	stateCookie, err := c.Cookie("oauth_state")
	if err != nil || stateCookie.Value != c.QueryParam("state") {
		return errorResponse(c, http.StatusBadRequest, "Invalid state", nil)
	}

	code := c.QueryParam("code")
	if code == "" {
		return errorResponse(c, http.StatusBadRequest, "Missing authorization code", nil)
	}

	token, err := h.githubConfig.Exchange(context.Background(), code)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to exchange token", nil)
	}

	// Get user info from GitHub
	client := h.githubConfig.Client(context.Background(), token)
	resp, err := client.Get("https://api.github.com/user")
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to get user info", nil)
	}
	defer resp.Body.Close()

	body, _ := io.ReadAll(resp.Body)

	var githubUser struct {
		ID        int    `json:"id"`
		Login     string `json:"login"`
		Name      string `json:"name"`
		Email     string `json:"email"`
		AvatarURL string `json:"avatar_url"`
	}
	if err := json.Unmarshal(body, &githubUser); err != nil {
		return errorResponse(c, http.StatusInternalServerError, "Failed to parse user info", nil)
	}

	// If email is not public, get primary email
	if githubUser.Email == "" {
		emailResp, err := client.Get("https://api.github.com/user/emails")
		if err == nil {
			defer emailResp.Body.Close()
			emailBody, _ := io.ReadAll(emailResp.Body)
			var emails []struct {
				Email    string `json:"email"`
				Primary  bool   `json:"primary"`
				Verified bool   `json:"verified"`
			}
			if json.Unmarshal(emailBody, &emails) == nil {
				for _, e := range emails {
					if e.Primary && e.Verified {
						githubUser.Email = e.Email
						break
					}
				}
			}
		}
	}

	name := githubUser.Name
	if name == "" {
		name = githubUser.Login
	}

	oauthInfo := &domain.OAuthUserInfo{
		ID:        string(rune(githubUser.ID)),
		Email:     githubUser.Email,
		Name:      name,
		AvatarURL: githubUser.AvatarURL,
	}

	authResp, err := h.authUsecase.OAuthLogin(c.Request().Context(), "github", oauthInfo)
	if err != nil {
		return errorResponse(c, http.StatusInternalServerError, "OAuth login failed", nil)
	}

	// Set refresh token cookie
	h.setRefreshTokenCookie(c, authResp.RefreshToken)

	// Redirect to frontend with access token
	redirectURL := h.cfg.FrontendURL + "/auth/callback?access_token=" + authResp.AccessToken
	return c.Redirect(http.StatusTemporaryRedirect, redirectURL)
}

func (h *Handler) setRefreshTokenCookie(c echo.Context, token string) {
	c.SetCookie(&http.Cookie{
		Name:     "refresh_token",
		Value:    token,
		Path:     "/",
		MaxAge:   7 * 24 * 60 * 60, // 7 days
		HttpOnly: true,
		Secure:   false, // Set to true in production with HTTPS
		SameSite: http.SameSiteLaxMode,
	})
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

func generateState() string {
	return uuid.New().String()[:16] + time.Now().Format("20060102150405")
}
