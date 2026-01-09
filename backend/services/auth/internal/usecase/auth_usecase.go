package usecase

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"

	"github.com/google/uuid"
	"golang.org/x/crypto/bcrypt"

	"github.com/ilramdhan/expense-tracker/services/auth/internal/domain"
	"github.com/ilramdhan/expense-tracker/services/auth/internal/repository"
	"github.com/ilramdhan/expense-tracker/services/auth/pkg/jwt"
)

var (
	ErrInvalidCredentials = errors.New("invalid email or password")
	ErrUserAlreadyExists  = errors.New("user with this email already exists")
	ErrUnauthorized       = errors.New("unauthorized")
)

// AuthUsecase handles authentication business logic
type AuthUsecase struct {
	userRepo         domain.UserRepository
	refreshTokenRepo domain.RefreshTokenRepository
	prefsRepo        domain.PreferencesRepository
	jwtManager       *jwt.Manager
}

// NewAuthUsecase creates a new auth usecase
func NewAuthUsecase(
	userRepo domain.UserRepository,
	refreshTokenRepo domain.RefreshTokenRepository,
	prefsRepo domain.PreferencesRepository,
	jwtManager *jwt.Manager,
) *AuthUsecase {
	return &AuthUsecase{
		userRepo:         userRepo,
		refreshTokenRepo: refreshTokenRepo,
		prefsRepo:        prefsRepo,
		jwtManager:       jwtManager,
	}
}

// Register registers a new user
func (uc *AuthUsecase) Register(ctx context.Context, req *domain.RegisterRequest) (*domain.AuthResponse, error) {
	// Check if user already exists
	_, err := uc.userRepo.FindByEmail(ctx, req.Email)
	if err == nil {
		return nil, ErrUserAlreadyExists
	}
	if !errors.Is(err, repository.ErrUserNotFound) {
		return nil, err
	}

	// Hash password
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
	if err != nil {
		return nil, err
	}

	// Create user
	user := &domain.User{
		Email:        req.Email,
		PasswordHash: string(hashedPassword),
		FullName:     req.FullName,
		Provider:     "local",
	}

	if err := uc.userRepo.Create(ctx, user); err != nil {
		return nil, err
	}

	// Create default preferences
	prefs := &domain.UserPreferences{
		UserID:             user.ID,
		Currency:           "USD",
		DateFormat:         "MM/DD/YYYY",
		EmailNotifications: true,
		BudgetAlerts:       false,
		MonthlyReports:     true,
	}
	_ = uc.prefsRepo.Create(ctx, prefs)

	// Generate tokens
	return uc.generateAuthResponse(ctx, user)
}

// Login authenticates a user
func (uc *AuthUsecase) Login(ctx context.Context, req *domain.LoginRequest) (*domain.AuthResponse, error) {
	user, err := uc.userRepo.FindByEmail(ctx, req.Email)
	if err != nil {
		if errors.Is(err, repository.ErrUserNotFound) {
			return nil, ErrInvalidCredentials
		}
		return nil, err
	}

	// Check if user registered via OAuth
	if user.Provider != "local" && user.PasswordHash == "" {
		return nil, errors.New("please login with " + user.Provider)
	}

	// Verify password
	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(req.Password)); err != nil {
		return nil, ErrInvalidCredentials
	}

	return uc.generateAuthResponse(ctx, user)
}

// RefreshToken refreshes the access token
func (uc *AuthUsecase) RefreshToken(ctx context.Context, refreshToken string) (*domain.AuthResponse, error) {
	// Validate refresh token
	claims, err := uc.jwtManager.ValidateToken(refreshToken)
	if err != nil {
		return nil, ErrUnauthorized
	}

	// Find stored refresh token
	storedToken, err := uc.refreshTokenRepo.FindByUserID(ctx, claims.UserID)
	if err != nil {
		return nil, ErrUnauthorized
	}

	// Verify token hash
	hash := sha256.Sum256([]byte(refreshToken))
	hashStr := hex.EncodeToString(hash[:])
	if storedToken.TokenHash != hashStr {
		return nil, ErrUnauthorized
	}

	// Get user
	user, err := uc.userRepo.FindByID(ctx, claims.UserID)
	if err != nil {
		return nil, ErrUnauthorized
	}

	return uc.generateAuthResponse(ctx, user)
}

// Logout invalidates the refresh token
func (uc *AuthUsecase) Logout(ctx context.Context, userID uuid.UUID) error {
	return uc.refreshTokenRepo.DeleteByUserID(ctx, userID)
}

// GetCurrentUser returns the current user
func (uc *AuthUsecase) GetCurrentUser(ctx context.Context, userID uuid.UUID) (*domain.User, error) {
	return uc.userRepo.FindByID(ctx, userID)
}

// UpdateProfile updates the user profile
func (uc *AuthUsecase) UpdateProfile(ctx context.Context, userID uuid.UUID, req *domain.UpdateProfileRequest) (*domain.User, error) {
	user, err := uc.userRepo.FindByID(ctx, userID)
	if err != nil {
		return nil, err
	}

	if req.FirstName != "" {
		user.FirstName = req.FirstName
	}
	if req.LastName != "" {
		user.LastName = req.LastName
	}
	if req.FirstName != "" || req.LastName != "" {
		user.FullName = req.FirstName + " " + req.LastName
	}
	if req.Bio != "" {
		user.Bio = req.Bio
	}
	if req.AvatarURL != "" {
		user.AvatarURL = req.AvatarURL
	}

	if err := uc.userRepo.Update(ctx, user); err != nil {
		return nil, err
	}

	return user, nil
}

// ChangePassword changes the user password
func (uc *AuthUsecase) ChangePassword(ctx context.Context, userID uuid.UUID, req *domain.ChangePasswordRequest) error {
	user, err := uc.userRepo.FindByID(ctx, userID)
	if err != nil {
		return err
	}

	// Verify old password
	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(req.OldPassword)); err != nil {
		return ErrInvalidCredentials
	}

	// Hash new password
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(req.NewPassword), bcrypt.DefaultCost)
	if err != nil {
		return err
	}

	user.PasswordHash = string(hashedPassword)
	return uc.userRepo.Update(ctx, user)
}

// GetPreferences returns user preferences
func (uc *AuthUsecase) GetPreferences(ctx context.Context, userID uuid.UUID) (*domain.UserPreferences, error) {
	return uc.prefsRepo.FindByUserID(ctx, userID)
}

// UpdatePreferences updates user preferences
func (uc *AuthUsecase) UpdatePreferences(ctx context.Context, userID uuid.UUID, req *domain.UpdatePreferencesRequest) (*domain.UserPreferences, error) {
	prefs, err := uc.prefsRepo.FindByUserID(ctx, userID)
	if err != nil {
		return nil, err
	}

	if req.Currency != "" {
		prefs.Currency = req.Currency
	}
	if req.DateFormat != "" {
		prefs.DateFormat = req.DateFormat
	}
	if req.EmailNotifications != nil {
		prefs.EmailNotifications = *req.EmailNotifications
	}
	if req.BudgetAlerts != nil {
		prefs.BudgetAlerts = *req.BudgetAlerts
	}
	if req.MonthlyReports != nil {
		prefs.MonthlyReports = *req.MonthlyReports
	}

	prefs.UserID = userID
	if err := uc.prefsRepo.Update(ctx, prefs); err != nil {
		return nil, err
	}

	return prefs, nil
}

// OAuthLogin handles OAuth login/register
func (uc *AuthUsecase) OAuthLogin(ctx context.Context, provider string, info *domain.OAuthUserInfo) (*domain.AuthResponse, error) {
	// Try to find existing user by provider ID
	user, err := uc.userRepo.FindByProviderID(ctx, provider, info.ID)
	if err == nil {
		// User exists, generate tokens
		return uc.generateAuthResponse(ctx, user)
	}

	if !errors.Is(err, repository.ErrUserNotFound) {
		return nil, err
	}

	// Check if user exists by email
	user, err = uc.userRepo.FindByEmail(ctx, info.Email)
	if err == nil {
		// Link OAuth to existing account
		user.Provider = provider
		user.ProviderID = info.ID
		if info.AvatarURL != "" && user.AvatarURL == "" {
			user.AvatarURL = info.AvatarURL
		}
		if err := uc.userRepo.Update(ctx, user); err != nil {
			return nil, err
		}
		return uc.generateAuthResponse(ctx, user)
	}

	if !errors.Is(err, repository.ErrUserNotFound) {
		return nil, err
	}

	// Create new user
	user = &domain.User{
		Email:      info.Email,
		FullName:   info.Name,
		AvatarURL:  info.AvatarURL,
		Provider:   provider,
		ProviderID: info.ID,
	}

	if err := uc.userRepo.Create(ctx, user); err != nil {
		return nil, err
	}

	// Create default preferences
	prefs := &domain.UserPreferences{
		UserID:             user.ID,
		Currency:           "USD",
		DateFormat:         "MM/DD/YYYY",
		EmailNotifications: true,
		BudgetAlerts:       false,
		MonthlyReports:     true,
	}
	_ = uc.prefsRepo.Create(ctx, prefs)

	return uc.generateAuthResponse(ctx, user)
}

func (uc *AuthUsecase) generateAuthResponse(ctx context.Context, user *domain.User) (*domain.AuthResponse, error) {
	accessToken, err := uc.jwtManager.GenerateAccessToken(user.ID, user.Email)
	if err != nil {
		return nil, err
	}

	refreshToken, expiresAt, err := uc.jwtManager.GenerateRefreshToken(user.ID, user.Email)
	if err != nil {
		return nil, err
	}

	// Store refresh token hash
	hash := sha256.Sum256([]byte(refreshToken))
	hashStr := hex.EncodeToString(hash[:])

	storedToken := &domain.RefreshToken{
		UserID:    user.ID,
		TokenHash: hashStr,
		ExpiresAt: expiresAt,
	}
	if err := uc.refreshTokenRepo.Create(ctx, storedToken); err != nil {
		return nil, err
	}

	return &domain.AuthResponse{
		AccessToken:  accessToken,
		RefreshToken: refreshToken,
		User:         user,
	}, nil
}
