package domain

import (
	"context"

	"github.com/google/uuid"
)

// UserRepository defines the interface for user data access
type UserRepository interface {
	Create(ctx context.Context, user *User) error
	FindByID(ctx context.Context, id uuid.UUID) (*User, error)
	FindByEmail(ctx context.Context, email string) (*User, error)
	FindByProviderID(ctx context.Context, provider, providerID string) (*User, error)
	Update(ctx context.Context, user *User) error
	Delete(ctx context.Context, id uuid.UUID) error
}

// RefreshTokenRepository defines the interface for refresh token data access
type RefreshTokenRepository interface {
	Create(ctx context.Context, token *RefreshToken) error
	FindByUserID(ctx context.Context, userID uuid.UUID) (*RefreshToken, error)
	DeleteByUserID(ctx context.Context, userID uuid.UUID) error
	DeleteExpired(ctx context.Context) error
}

// PreferencesRepository defines the interface for user preferences data access
type PreferencesRepository interface {
	Create(ctx context.Context, prefs *UserPreferences) error
	FindByUserID(ctx context.Context, userID uuid.UUID) (*UserPreferences, error)
	Update(ctx context.Context, prefs *UserPreferences) error
}
