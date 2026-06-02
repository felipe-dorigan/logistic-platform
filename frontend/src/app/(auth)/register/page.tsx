import { Metadata } from 'next';
import { RegisterForm } from '@/domains/auth/components/RegisterForm';

export const metadata: Metadata = {
  title: 'Criar conta | Logistic Platform',
  description: 'Crie sua conta na Logistic Platform.',
};

export default function RegisterPage() {
  return (
    <>
      <div className="auth-form-header">
        <h2 className="auth-title">Criar conta</h2>
        <p className="auth-subtitle">Preencha os dados para acessar a plataforma.</p>
      </div>
      <RegisterForm />
    </>
  );
}
