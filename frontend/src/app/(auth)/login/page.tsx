import { Metadata } from 'next';
import { LoginForm } from '@/domains/auth/components/LoginForm';

export const metadata: Metadata = {
  title: 'Login | Logistic Platform',
  description: 'Acesse sua conta na Logistic Platform.',
};

interface LoginPageProps {
  searchParams: Promise<{ redirect?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const redirectTo = params.redirect ?? '/dashboard';

  return (
    <>
      <div className="auth-form-header">
        <h2 className="auth-title">Bem-vindo de volta</h2>
        <p className="auth-subtitle">Entre na sua conta para acessar a plataforma.</p>
      </div>
      <LoginForm redirectTo={redirectTo} />
    </>
  );
}
