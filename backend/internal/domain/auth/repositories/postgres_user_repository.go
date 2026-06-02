package repositories

import (
	"context"
	"database/sql"
	"errors"

	"github.com/jackc/pgconn"

	"logistic-platform/backend/internal/domain/auth/entities"
)

type PostgresUserRepository struct {
	db *sql.DB
}

func NewPostgresUserRepository(db *sql.DB) *PostgresUserRepository {
	return &PostgresUserRepository{db: db}
}

func (r *PostgresUserRepository) Create(ctx context.Context, user entities.User) (entities.User, error) {
	query := `
INSERT INTO users (id, name, email, password_hash, role, avatar_url, created_at, updated_at)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
RETURNING id, name, email, password_hash, role, COALESCE(avatar_url, ''), created_at, updated_at`

	row := r.db.QueryRowContext(
		ctx,
		query,
		user.ID,
		user.Name,
		user.Email,
		user.PasswordHash,
		user.Role,
		user.AvatarURL,
		user.CreatedAt,
		user.UpdatedAt,
	)

	createdUser, err := scanUser(row)
	if err != nil {
		if isUniqueViolation(err) {
			return entities.User{}, ErrUserAlreadyExists
		}
		return entities.User{}, err
	}

	return createdUser, nil
}

func (r *PostgresUserRepository) FindByEmail(ctx context.Context, email string) (entities.User, error) {
	query := `
SELECT id, name, email, password_hash, role, COALESCE(avatar_url, ''), created_at, updated_at
FROM users
WHERE email = $1 AND deleted_at IS NULL`

	row := r.db.QueryRowContext(ctx, query, email)
	user, err := scanUser(row)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return entities.User{}, ErrUserNotFound
		}
		return entities.User{}, err
	}

	return user, nil
}

type scanner interface {
	Scan(dest ...any) error
}

func scanUser(row scanner) (entities.User, error) {
	var user entities.User
	if err := row.Scan(
		&user.ID,
		&user.Name,
		&user.Email,
		&user.PasswordHash,
		&user.Role,
		&user.AvatarURL,
		&user.CreatedAt,
		&user.UpdatedAt,
	); err != nil {
		return entities.User{}, err
	}

	return user, nil
}

func isUniqueViolation(err error) bool {
	var pgErr *pgconn.PgError
	if errors.As(err, &pgErr) {
		return pgErr.Code == "23505"
	}

	return false
}
