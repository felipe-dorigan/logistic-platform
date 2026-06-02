package repositories

import (
	"context"
	"errors"
	"sync"

	"logistic-platform/backend/internal/domain/auth/entities"
)

var (
	ErrUserNotFound      = errors.New("user not found")
	ErrUserAlreadyExists = errors.New("user already exists")
)

type UserRepository interface {
	Create(ctx context.Context, user entities.User) (entities.User, error)
	FindByEmail(ctx context.Context, email string) (entities.User, error)
}

type MemoryUserRepository struct {
	mu      sync.RWMutex
	users   map[string]entities.User
	byEmail map[string]string
}

func NewMemoryUserRepository() *MemoryUserRepository {
	return &MemoryUserRepository{
		users:   make(map[string]entities.User),
		byEmail: make(map[string]string),
	}
}

func (r *MemoryUserRepository) Create(ctx context.Context, user entities.User) (entities.User, error) {
	r.mu.Lock()
	defer r.mu.Unlock()

	if _, exists := r.byEmail[user.Email]; exists {
		return entities.User{}, ErrUserAlreadyExists
	}

	r.users[user.ID] = user
	r.byEmail[user.Email] = user.ID

	return user, nil
}

func (r *MemoryUserRepository) FindByEmail(ctx context.Context, email string) (entities.User, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()

	userID, exists := r.byEmail[email]
	if !exists {
		return entities.User{}, ErrUserNotFound
	}

	user, exists := r.users[userID]
	if !exists {
		return entities.User{}, ErrUserNotFound
	}

	return user, nil
}
