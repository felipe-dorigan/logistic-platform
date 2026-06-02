import { Metadata } from 'next';
import { ResetPasswordForm } from '@/domains/auth/components/ResetPasswordForm';

export const metadata: Metadata = {
  title: 'Redefinir senha | Logistic Platform',
  description: 'Defina uma nova senha para sua conta.',
};

interface ResetPasswordPageProps {
  searchParams: Promise<{ token?: string }>;
}

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const params = await searchParams;
  const token = params.token ?? '';

  return (
    <>
      <div className="auth-form-header">
        <h2 className="auth-title">Redefinir senha</h2>
        <p className="auth-subtitle">
          Escolha uma nova senha segura para sua conta.
        </p>
      </div>
      <ResetPasswordForm token={token} />
    </>
  );
}
