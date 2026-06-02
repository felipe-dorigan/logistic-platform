'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  registerSchema,
  type RegisterFormData,
  getPasswordStrength,
  PASSWORD_STRENGTH_LABEL,
} from '@/domains/auth/schemas/auth.schemas';
import { Button } from '@/components/ui/Button/Button';
import { Input } from '@/components/ui/Input/Input';
import { Alert } from '@/components/ui/Alert/Alert';
import { GoogleLoginButton } from '@/domains/auth/components/GoogleLoginButton';
import { ROUTES } from '@/lib/constants/routes';
import { authService } from '@/domains/auth/services/auth.service';
import { sessionManager } from '@/lib/session/session';
import { AppApiError } from '@/domains/shared/types/api.types';

export function RegisterForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [passwordValue, setPasswordValue] = useState('');
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterFormData) {
    setServerError(null);
    try {
      const response = await authService.register(data);
      sessionManager.save(response.user, response.tokens);
      router.replace(ROUTES.DASHBOARD);
      router.refresh();
    } catch (err) {
      if (err instanceof AppApiError) {
        if (err.status === 409) {
          setServerError('Este e-mail já está em uso. Tente fazer login.');
        } else {
          setServerError(err.message);
        }
      } else {
        setServerError('Ocorreu um erro inesperado. Tente novamente.');
      }
    }
  }

  const strength = getPasswordStrength(passwordValue);
  const strengthBars = ['weak', 'fair', 'good', 'strong'];
  const strengthIndex = strengthBars.indexOf(strength);

  return (
    <>
      {serverError && <Alert variant="error">{serverError}</Alert>}

      <form onSubmit={handleSubmit(onSubmit)} className="auth-form" noValidate>
        <GoogleLoginButton disabled={isSubmitting} />

        <div className="auth-form__divider">
          <span>ou cadastre com e-mail</span>
        </div>

        <Input
          label="Nome completo"
          type="text"
          placeholder="João da Silva"
          autoComplete="name"
          error={errors.name?.message}
          {...register('name')}
        />

        <Input
          label="E-mail"
          type="email"
          placeholder="seu@email.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />

        <div>
          <Input
            label="Senha"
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
          label="Confirmar senha"
          type="password"
          placeholder="Repita a senha"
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
          Criar conta
        </Button>
      </form>

      <p className="auth-form__footer">
        Já tem uma conta?{' '}
        <Link href={ROUTES.AUTH.LOGIN}>Fazer login</Link>
      </p>
    </>
  );
}
