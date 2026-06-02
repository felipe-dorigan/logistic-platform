import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard | Logistic Platform',
};

export default function DashboardPage() {
  return (
    <main style={{ padding: '2rem', color: '#F0F2F8' }}>
      <h1>Dashboard</h1>
      <p style={{ color: '#8B92A9', marginTop: '0.5rem' }}>
        Módulo em desenvolvimento. A estrutura de autenticação está funcional.
      </p>
    </main>
  );
}
