package repository

import (
	"context"
	"errors"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/ilramdhan/expense-tracker/services/auth/internal/domain"
)

var (
	ErrUserNotFound  = errors.New("user not found")
	ErrEmailExists   = errors.New("email already exists")
	ErrTokenNotFound = errors.New("token not found")
)

// PostgresUserRepository implements UserRepository for PostgreSQL
type PostgresUserRepository struct {
	db *pgxpool.Pool
}

// NewPostgresUserRepository creates a new PostgreSQL user repository
func NewPostgresUserRepository(db *pgxpool.Pool) *PostgresUserRepository {
	return &PostgresUserRepository{db: db}
}

func (r *PostgresUserRepository) Create(ctx context.Context, user *domain.User) error {
	user.ID = uuid.New()
	user.CreatedAt = time.Now()
	user.UpdatedAt = time.Now()

	query := `
		INSERT INTO users (id, email, password_hash, full_name, first_name, last_name, bio, avatar_url, provider, provider_id, created_at, updated_at)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
	`
	_, err := r.db.Exec(ctx, query,
		user.ID,
		user.Email,
		user.PasswordHash,
		user.FullName,
		user.FirstName,
		user.LastName,
		user.Bio,
		user.AvatarURL,
		user.Provider,
		user.ProviderID,
		user.CreatedAt,
		user.UpdatedAt,
	)

	if err != nil {
		if err.Error() == "ERROR: duplicate key value violates unique constraint \"users_email_key\" (SQLSTATE 23505)" {
			return ErrEmailExists
		}
		return err
	}
	return nil
}

func (r *PostgresUserRepository) FindByID(ctx context.Context, id uuid.UUID) (*domain.User, error) {
	query := `
		SELECT id, email, password_hash, full_name, first_name, last_name, bio, avatar_url, provider, provider_id, created_at, updated_at
		FROM users WHERE id = $1
	`
	user := &domain.User{}
	err := r.db.QueryRow(ctx, query, id).Scan(
		&user.ID,
		&user.Email,
		&user.PasswordHash,
		&user.FullName,
		&user.FirstName,
		&user.LastName,
		&user.Bio,
		&user.AvatarURL,
		&user.Provider,
		&user.ProviderID,
		&user.CreatedAt,
		&user.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrUserNotFound
		}
		return nil, err
	}
	return user, nil
}

func (r *PostgresUserRepository) FindByEmail(ctx context.Context, email string) (*domain.User, error) {
	query := `
		SELECT id, email, password_hash, full_name, first_name, last_name, bio, avatar_url, provider, provider_id, created_at, updated_at
		FROM users WHERE email = $1
	`
	user := &domain.User{}
	err := r.db.QueryRow(ctx, query, email).Scan(
		&user.ID,
		&user.Email,
		&user.PasswordHash,
		&user.FullName,
		&user.FirstName,
		&user.LastName,
		&user.Bio,
		&user.AvatarURL,
		&user.Provider,
		&user.ProviderID,
		&user.CreatedAt,
		&user.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrUserNotFound
		}
		return nil, err
	}
	return user, nil
}

func (r *PostgresUserRepository) FindByProviderID(ctx context.Context, provider, providerID string) (*domain.User, error) {
	query := `
		SELECT id, email, password_hash, full_name, first_name, last_name, bio, avatar_url, provider, provider_id, created_at, updated_at
		FROM users WHERE provider = $1 AND provider_id = $2
	`
	user := &domain.User{}
	err := r.db.QueryRow(ctx, query, provider, providerID).Scan(
		&user.ID,
		&user.Email,
		&user.PasswordHash,
		&user.FullName,
		&user.FirstName,
		&user.LastName,
		&user.Bio,
		&user.AvatarURL,
		&user.Provider,
		&user.ProviderID,
		&user.CreatedAt,
		&user.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrUserNotFound
		}
		return nil, err
	}
	return user, nil
}

func (r *PostgresUserRepository) Update(ctx context.Context, user *domain.User) error {
	user.UpdatedAt = time.Now()
	query := `
		UPDATE users 
		SET email = $2, password_hash = $3, full_name = $4, first_name = $5, last_name = $6, bio = $7, avatar_url = $8, updated_at = $9
		WHERE id = $1
	`
	result, err := r.db.Exec(ctx, query,
		user.ID,
		user.Email,
		user.PasswordHash,
		user.FullName,
		user.FirstName,
		user.LastName,
		user.Bio,
		user.AvatarURL,
		user.UpdatedAt,
	)
	if err != nil {
		return err
	}
	if result.RowsAffected() == 0 {
		return ErrUserNotFound
	}
	return nil
}

func (r *PostgresUserRepository) Delete(ctx context.Context, id uuid.UUID) error {
	query := `DELETE FROM users WHERE id = $1`
	result, err := r.db.Exec(ctx, query, id)
	if err != nil {
		return err
	}
	if result.RowsAffected() == 0 {
		return ErrUserNotFound
	}
	return nil
}

// PostgresRefreshTokenRepository implements RefreshTokenRepository for PostgreSQL
type PostgresRefreshTokenRepository struct {
	db *pgxpool.Pool
}

func NewPostgresRefreshTokenRepository(db *pgxpool.Pool) *PostgresRefreshTokenRepository {
	return &PostgresRefreshTokenRepository{db: db}
}

func (r *PostgresRefreshTokenRepository) Create(ctx context.Context, token *domain.RefreshToken) error {
	token.ID = uuid.New()
	token.CreatedAt = time.Now()

	// Delete existing tokens for this user first
	_, _ = r.db.Exec(ctx, `DELETE FROM refresh_tokens WHERE user_id = $1`, token.UserID)

	query := `
		INSERT INTO refresh_tokens (id, user_id, token_hash, expires_at, created_at)
		VALUES ($1, $2, $3, $4, $5)
	`
	_, err := r.db.Exec(ctx, query,
		token.ID,
		token.UserID,
		token.TokenHash,
		token.ExpiresAt,
		token.CreatedAt,
	)
	return err
}

func (r *PostgresRefreshTokenRepository) FindByUserID(ctx context.Context, userID uuid.UUID) (*domain.RefreshToken, error) {
	query := `
		SELECT id, user_id, token_hash, expires_at, created_at
		FROM refresh_tokens WHERE user_id = $1 AND expires_at > NOW()
	`
	token := &domain.RefreshToken{}
	err := r.db.QueryRow(ctx, query, userID).Scan(
		&token.ID,
		&token.UserID,
		&token.TokenHash,
		&token.ExpiresAt,
		&token.CreatedAt,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrTokenNotFound
		}
		return nil, err
	}
	return token, nil
}

func (r *PostgresRefreshTokenRepository) DeleteByUserID(ctx context.Context, userID uuid.UUID) error {
	query := `DELETE FROM refresh_tokens WHERE user_id = $1`
	_, err := r.db.Exec(ctx, query, userID)
	return err
}

func (r *PostgresRefreshTokenRepository) DeleteExpired(ctx context.Context) error {
	query := `DELETE FROM refresh_tokens WHERE expires_at < NOW()`
	_, err := r.db.Exec(ctx, query)
	return err
}

// PostgresPreferencesRepository implements PreferencesRepository for PostgreSQL
type PostgresPreferencesRepository struct {
	db *pgxpool.Pool
}

func NewPostgresPreferencesRepository(db *pgxpool.Pool) *PostgresPreferencesRepository {
	return &PostgresPreferencesRepository{db: db}
}

func (r *PostgresPreferencesRepository) Create(ctx context.Context, prefs *domain.UserPreferences) error {
	prefs.ID = uuid.New()
	prefs.CreatedAt = time.Now()
	prefs.UpdatedAt = time.Now()

	query := `
		INSERT INTO user_preferences (id, user_id, currency, date_format, email_notifications, budget_alerts, monthly_reports, created_at, updated_at)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
	`
	_, err := r.db.Exec(ctx, query,
		prefs.ID,
		prefs.UserID,
		prefs.Currency,
		prefs.DateFormat,
		prefs.EmailNotifications,
		prefs.BudgetAlerts,
		prefs.MonthlyReports,
		prefs.CreatedAt,
		prefs.UpdatedAt,
	)
	return err
}

func (r *PostgresPreferencesRepository) FindByUserID(ctx context.Context, userID uuid.UUID) (*domain.UserPreferences, error) {
	query := `
		SELECT id, user_id, currency, date_format, email_notifications, budget_alerts, monthly_reports, created_at, updated_at
		FROM user_preferences WHERE user_id = $1
	`
	prefs := &domain.UserPreferences{}
	err := r.db.QueryRow(ctx, query, userID).Scan(
		&prefs.ID,
		&prefs.UserID,
		&prefs.Currency,
		&prefs.DateFormat,
		&prefs.EmailNotifications,
		&prefs.BudgetAlerts,
		&prefs.MonthlyReports,
		&prefs.CreatedAt,
		&prefs.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			// Return default preferences if not found
			return &domain.UserPreferences{
				UserID:             userID,
				Currency:           "USD",
				DateFormat:         "MM/DD/YYYY",
				EmailNotifications: true,
				BudgetAlerts:       false,
				MonthlyReports:     true,
			}, nil
		}
		return nil, err
	}
	return prefs, nil
}

func (r *PostgresPreferencesRepository) Update(ctx context.Context, prefs *domain.UserPreferences) error {
	prefs.UpdatedAt = time.Now()
	query := `
		UPDATE user_preferences 
		SET currency = $2, date_format = $3, email_notifications = $4, budget_alerts = $5, monthly_reports = $6, updated_at = $7
		WHERE user_id = $1
	`
	result, err := r.db.Exec(ctx, query,
		prefs.UserID,
		prefs.Currency,
		prefs.DateFormat,
		prefs.EmailNotifications,
		prefs.BudgetAlerts,
		prefs.MonthlyReports,
		prefs.UpdatedAt,
	)
	if err != nil {
		return err
	}
	if result.RowsAffected() == 0 {
		// Create if not exists
		return r.Create(ctx, prefs)
	}
	return nil
}
