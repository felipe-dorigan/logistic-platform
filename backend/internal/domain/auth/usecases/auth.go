package usecases

import (
	"context"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"strings"
	"time"

	"golang.org/x/crypto/bcrypt"

	"logistic-platform/backend/internal/domain/auth/dtos"
	"logistic-platform/backend/internal/domain/auth/entities"
	"logistic-platform/backend/internal/domain/auth/repositories"
	"logistic-platform/backend/internal/domain/auth/validators"
)

const (
	accessTokenLifetime  = 15 * time.Minute
	refreshTokenLifetime = 7 * 24 * time.Hour
)

var (
	ErrInvalidCredentials = errors.New("invalid email or password")
	ErrInvalidInput       = errors.New("invalid input")
)

type PasswordHasher interface {
	Hash(password string) (string, error)
	Compare(hash, password string) bool
}

type TokenGenerator interface {
	Generate(user entities.User) (dtos.AuthTokens, error)
}

type Service struct {
	repository     repositories.UserRepository
	passwordHasher PasswordHasher
	tokenGenerator TokenGenerator
}

func NewService(repository repositories.UserRepository, passwordHasher PasswordHasher, tokenGenerator TokenGenerator) *Service {
	return &Service{
		repository:     repository,
		passwordHasher: passwordHasher,
		tokenGenerator: tokenGenerator,
	}
}

func (s *Service) Register(ctx context.Context, input dtos.RegisterRequest) (dtos.AuthResponse, error) {
	if err := validators.ValidateName(input.Name); err != nil {
		return dtos.AuthResponse{}, err
	}
	if err := validators.ValidateEmail(input.Email); err != nil {
		return dtos.AuthResponse{}, err
	}
	if err := validators.ValidatePassword(input.Password); err != nil {
		return dtos.AuthResponse{}, err
	}
	if err := validators.ValidatePasswordConfirmation(input.Password, input.PasswordConfirmation); err != nil {
		return dtos.AuthResponse{}, err
	}

	passwordHash, err := s.passwordHasher.Hash(input.Password)
	if err != nil {
		return dtos.AuthResponse{}, fmt.Errorf("hash password: %w", err)
	}

	now := time.Now().UTC()
	user := entities.User{
		ID:           newUUID(),
		Name:         strings.TrimSpace(input.Name),
		Email:        normalizeEmail(input.Email),
		PasswordHash: passwordHash,
		Role:         entities.UserRoleStandard,
		AvatarURL:    "",
		CreatedAt:    now,
		UpdatedAt:    now,
	}

	createdUser, err := s.repository.Create(ctx, user)
	if err != nil {
		return dtos.AuthResponse{}, err
	}

	tokens, err := s.tokenGenerator.Generate(createdUser)
	if err != nil {
		return dtos.AuthResponse{}, fmt.Errorf("generate token: %w", err)
	}

	return dtos.AuthResponse{
		User:   createdUser.Public(),
		Tokens: tokens,
	}, nil
}

func (s *Service) Login(ctx context.Context, input dtos.LoginRequest) (dtos.AuthResponse, error) {
	if err := validators.ValidateEmail(input.Email); err != nil {
		return dtos.AuthResponse{}, err
	}
	if err := validators.ValidatePassword(input.Password); err != nil {
		return dtos.AuthResponse{}, err
	}

	user, err := s.repository.FindByEmail(ctx, normalizeEmail(input.Email))
	if err != nil {
		return dtos.AuthResponse{}, ErrInvalidCredentials
	}

	if !s.passwordHasher.Compare(user.PasswordHash, input.Password) {
		return dtos.AuthResponse{}, ErrInvalidCredentials
	}

	tokens, err := s.tokenGenerator.Generate(user)
	if err != nil {
		return dtos.AuthResponse{}, fmt.Errorf("generate token: %w", err)
	}

	return dtos.AuthResponse{
		User:   user.Public(),
		Tokens: tokens,
	}, nil
}

type BCryptPasswordHasher struct{}

func NewBCryptPasswordHasher() *BCryptPasswordHasher {
	return &BCryptPasswordHasher{}
}

func (h *BCryptPasswordHasher) Hash(password string) (string, error) {
	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return "", err
	}

	return string(hash), nil
}

func (h *BCryptPasswordHasher) Compare(hashValue, password string) bool {
	return bcrypt.CompareHashAndPassword([]byte(hashValue), []byte(password)) == nil
}

type HMACTokenGenerator struct {
	secret []byte
}

func NewHMACTokenGenerator(secret string) *HMACTokenGenerator {
	return &HMACTokenGenerator{secret: []byte(secret)}
}

func (g *HMACTokenGenerator) Generate(user entities.User) (dtos.AuthTokens, error) {
	accessToken, err := g.generate(user, "access", accessTokenLifetime)
	if err != nil {
		return dtos.AuthTokens{}, err
	}

	refreshToken, err := g.generate(user, "refresh", refreshTokenLifetime)
	if err != nil {
		return dtos.AuthTokens{}, err
	}

	return dtos.AuthTokens{
		AccessToken:  accessToken,
		RefreshToken: refreshToken,
		ExpiresIn:    int(accessTokenLifetime.Seconds()),
	}, nil
}

func (g *HMACTokenGenerator) generate(user entities.User, tokenType string, ttl time.Duration) (string, error) {
	header := map[string]string{
		"alg": "HS256",
		"typ": "JWT",
	}
	payload := map[string]any{
		"sub":   user.ID,
		"email": user.Email,
		"name":  user.Name,
		"role":  string(user.Role),
		"kind":  tokenType,
		"iat":   time.Now().UTC().Unix(),
		"exp":   time.Now().UTC().Add(ttl).Unix(),
	}

	headerBytes, err := json.Marshal(header)
	if err != nil {
		return "", err
	}
	payloadBytes, err := json.Marshal(payload)
	if err != nil {
		return "", err
	}

	encodedHeader := base64.RawURLEncoding.EncodeToString(headerBytes)
	encodedPayload := base64.RawURLEncoding.EncodeToString(payloadBytes)
	signingInput := encodedHeader + "." + encodedPayload

	mac := hmac.New(sha256.New, g.secret)
	_, _ = mac.Write([]byte(signingInput))
	signature := base64.RawURLEncoding.EncodeToString(mac.Sum(nil))

	return signingInput + "." + signature, nil
}

func normalizeEmail(value string) string {
	return strings.ToLower(strings.TrimSpace(value))
}

func newUUID() string {
	bytes := make([]byte, 16)
	_, _ = rand.Read(bytes)
	bytes[6] = (bytes[6] & 0x0f) | 0x40
	bytes[8] = (bytes[8] & 0x3f) | 0x80
	encoded := hex.EncodeToString(bytes)
	return fmt.Sprintf("%s-%s-%s-%s-%s", encoded[0:8], encoded[8:12], encoded[12:16], encoded[16:20], encoded[20:32])
}
