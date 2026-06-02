package validators

import (
	"errors"
	"strings"
)

var (
	ErrNameRequired     = errors.New("name is required")
	ErrEmailRequired    = errors.New("email is required")
	ErrEmailInvalid     = errors.New("email is invalid")
	ErrPasswordRequired = errors.New("password is required")
	ErrPasswordTooShort = errors.New("password must have at least 6 characters")
	ErrPasswordMismatch = errors.New("password confirmation does not match")
)

func ValidateName(value string) error {
	if strings.TrimSpace(value) == "" {
		return ErrNameRequired
	}

	return nil
}

func ValidateEmail(value string) error {
	trimmed := strings.TrimSpace(value)
	if trimmed == "" {
		return ErrEmailRequired
	}
	if !strings.Contains(trimmed, "@") || !strings.Contains(trimmed, ".") {
		return ErrEmailInvalid
	}

	return nil
}

func ValidatePassword(value string) error {
	if strings.TrimSpace(value) == "" {
		return ErrPasswordRequired
	}
	if len(value) < 6 {
		return ErrPasswordTooShort
	}

	return nil
}

func ValidatePasswordConfirmation(password, confirmation string) error {
	if password != confirmation {
		return ErrPasswordMismatch
	}

	return nil
}
