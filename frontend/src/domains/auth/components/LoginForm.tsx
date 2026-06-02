'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginFormData } from '@/domains/auth/schemas/auth.schemas';
import { Button } from '@/components/ui/Button/Button';
import { Input } from '@/components/ui/Input/Input';
import { Alert } from '@/components/ui/Alert/Alert';
import { GoogleLoginButton } from '@/domains/auth/components/GoogleLoginButton';
import { ROUTES } from '@/lib/constants/routes';
import { authService } from '@/domains/auth/services/auth.service';
import { sessionManager } from '@/lib/session/session';
import { AppApiError } from '@/domains/shared/types/api.types';

interface LoginFormProps {
  redirectTo?: string;
}

export function LoginForm({ redirectTo = ROUTES.DASHBOARD }: LoginFormProps) {
  const [serverError, setServerError] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(data: LoginFormData) {
    setServerError(null);
    try {
    //   const response = await authService.login(data);
    //   sessionManager.save(response.user, response.tokens);
      router.replace(redirectTo);
      router.refresh();
    } catch (err) {
      if (err instanceof AppApiError) {
        if (err.status === 401) {
          setServerError('E-mail ou senha incorretos. Verifique suas credenciais.');
        } else {
          setServerError(err.message);
        }
      } else {
        setServerError('Ocorreu um erro inesperado. Tente novamente.');
      }
    }
  }

  return (
    <>
      {serverError && (
        <Alert variant="error">{serverError}</Alert>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="auth-form" noValidate>
        <GoogleLoginButton disabled={isSubmitting} />

        <div className="auth-form__divider">
          <span>ou continue com e-mail</span>
        </div>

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
            placeholder="••••••••"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register('password')}
          />
          <div className="auth-form__forgot">
            <Link href={ROUTES.AUTH.FORGOT_PASSWORD}>Esqueceu a senha?</Link>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={isSubmitting}
        >
          Entrar na plataforma
        </Button>
      </form>

      <p className="auth-form__footer">
        Não tem uma conta?{' '}
        <Link href={ROUTES.AUTH.REGISTER}>Criar conta</Link>
      </p>
    </>
  );
}
