import { Metadata } from 'next';
import { ForgotPasswordForm } from '@/domains/auth/components/ForgotPasswordForm';

export const metadata: Metadata = {
  title: 'Esqueci a senha | Logistic Platform',
  description: 'Redefina o acesso à sua conta.',
};

export default function ForgotPasswordPage() {
  return (
    <>
      <div className="auth-form-header">
        <h2 className="auth-title">Esqueceu a senha?</h2>
        <p className="auth-subtitle">
          Informe seu e-mail e enviaremos um link para redefinir o acesso.
        </p>
      </div>
      <ForgotPasswordForm />
    </>
  );
}
