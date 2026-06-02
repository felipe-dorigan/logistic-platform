'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  resetPasswordSchema,
  type ResetPasswordFormData,
  getPasswordStrength,
  PASSWORD_STRENGTH_LABEL,
} from '@/domains/auth/schemas/auth.schemas';
import { Button } from '@/components/ui/Button/Button';
import { Input } from '@/components/ui/Input/Input';
import { Alert } from '@/components/ui/Alert/Alert';
import { ROUTES } from '@/lib/constants/routes';
import { authService } from '@/domains/auth/services/auth.service';
import { AppApiError } from '@/domains/shared/types/api.types';

interface ResetPasswordFormProps {
  token: string;
}

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [passwordValue, setPasswordValue] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  async function onSubmit(data: ResetPasswordFormData) {
    setServerError(null);
    try {
      await authService.resetPassword({ ...data, token });
      setSuccess(true);
    } catch (err) {
      if (err instanceof AppApiError) {
        if (err.status === 400 || err.status === 422) {
          setServerError('Este link de redefinição é inválido ou já expirou. Solicite um novo.');
        } else {
          setServerError(err.message);
        }
      } else {
        setServerError('Ocorreu um erro inesperado. Tente novamente.');
      }
    }
  }

  if (success) {
    return (
      <div className="auth-success-card">
        <div className="success-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <p className="success-title">Senha redefinida</p>
        <p className="success-text">
          Sua senha foi atualizada com sucesso. Você já pode fazer login com a nova senha.
        </p>
        <Link href={ROUTES.AUTH.LOGIN} className="link">
          Ir para o login
        </Link>
      </div>
    );
  }

  if (!token) {
    return (
      <Alert variant="error">
        Link de redefinição inválido ou expirado.{' '}
        <Link href={ROUTES.AUTH.FORGOT_PASSWORD}>Solicitar novo link</Link>
      </Alert>
    );
  }

  const strength = getPasswordStrength(passwordValue);
  const strengthBars = ['weak', 'fair', 'good', 'strong'];
  const strengthIndex = strengthBars.indexOf(strength);

  return (
    <>
      {serverError && <Alert variant="error">{serverError}</Alert>}

      <form onSubmit={handleSubmit(onSubmit)} className="auth-form" noValidate>
        <div>
          <Input
            label="Nova senha"
            type="password"
            placeholder="Mín. 8 caracteres"
            autoComplete="new-password"
            error={errors.password?.message}
            {...register('password', {
              onChange: (e) => setPasswordValue(e.target.value),
            })}
          />
          {passwordValue.length > 0 && (
            <div className="password-strength" style={{ marginTop: '0.5rem' }}>
              <div className="strength-bars">
                {strengthBars.map((bar, i) => (
                  <div
                    key={bar}
                    className={`strength-bar ${i <= strengthIndex ? `active-${strength}` : ''}`}
                  />
                ))}
              </div>
              <span className={`strength-label ${strength}`}>
                Força da senha: {PASSWORD_STRENGTH_LABEL[strength]}
              </span>
            </div>
          )}
        </div>

        <Input
          label="Confirmar nova senha"
          type="password"
          placeholder="Repita a nova senha"
          autoComplete="new-password"
          error={errors.password_confirmation?.message}
          {...register('password_confirmation')}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={isSubmitting}
        >
          Redefinir senha
        </Button>
      </form>

      <p className="auth-form__footer">
        <Link href={ROUTES.AUTH.LOGIN}>Voltar ao login</Link>
      </p>
    </>
  );
}
