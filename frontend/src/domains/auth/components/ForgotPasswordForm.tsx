'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  forgotPasswordSchema,
  type ForgotPasswordFormData,
} from '@/domains/auth/schemas/auth.schemas';
import { Button } from '@/components/ui/Button/Button';
import { Input } from '@/components/ui/Input/Input';
import { Alert } from '@/components/ui/Alert/Alert';
import { ROUTES } from '@/lib/constants/routes';
import { authService } from '@/domains/auth/services/auth.service';
import { AppApiError } from '@/domains/shared/types/api.types';

export function ForgotPasswordForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [sentEmail, setSentEmail] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  async function onSubmit(data: ForgotPasswordFormData) {
    setServerError(null);
    try {
      await authService.forgotPassword(data);
      setSentEmail(data.email);
      setSent(true);
    } catch (err) {
      // Não revelar se o e-mail existe ou não (segurança)
      if (err instanceof AppApiError && err.status !== 404) {
        setServerError('Não foi possível processar a solicitação. Tente novamente.');
      } else {
        // Para 404 (e-mail não encontrado), exibir feedback de sucesso para não vazar informação
        setSentEmail(data.email);
        setSent(true);
      }
    }
  }

  if (sent) {
    return (
      <div className="auth-success-card">
        <div className="success-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <p className="success-title">E-mail enviado</p>
        <p className="success-text">
          Se <strong>{sentEmail}</strong> estiver cadastrado, você receberá um link para redefinir sua senha em breve.
          <br /><br />
          Verifique também sua pasta de spam.
        </p>
        <Link href={ROUTES.AUTH.LOGIN} className="link">
          Voltar ao login
        </Link>
      </div>
    );
  }

  return (
    <>
      {serverError && <Alert variant="error">{serverError}</Alert>}

      <form onSubmit={handleSubmit(onSubmit)} className="auth-form" noValidate>
        <Input
          label="E-mail cadastrado"
          type="email"
          placeholder="seu@email.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={isSubmitting}
        >
          Enviar link de redefinição
        </Button>
      </form>

      <p className="auth-form__footer">
        Lembrou a senha?{' '}
        <Link href={ROUTES.AUTH.LOGIN}>Voltar ao login</Link>
      </p>
    </>
  );
}
