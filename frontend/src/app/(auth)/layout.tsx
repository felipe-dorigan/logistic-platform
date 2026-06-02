import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="auth-root">
      {/* Painel esquerdo — branding (visível apenas em desktop) */}
      <aside className="auth-brand" aria-label="Logistic Platform branding">
        <div className="auth-brand__logo">
          <div className="logo-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 3h15v13H1z" />
              <path d="M16 8h4l3 3v5h-7V8z" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
          </div>
          <span className="logo-name">Logistic<span>Platform</span></span>
        </div>

        <div className="auth-brand__content">
          <h1 className="auth-brand__headline">
            Gestão logística<br />em um só lugar
          </h1>
          <p className="auth-brand__subheadline">
            Controle frotas, motoristas, contratos e finanças com visibilidade total da sua operação.
          </p>
        </div>

        <div className="auth-brand__features">
          <div className="auth-brand__feature">
            <div className="feature-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <span className="feature-text">Rastreamento em tempo real</span>
          </div>
          <div className="auth-brand__feature">
            <div className="feature-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <span className="feature-text">Gestão financeira integrada</span>
          </div>
          <div className="auth-brand__feature">
            <div className="feature-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
            </div>
            <span className="feature-text">Dashboards e relatórios analíticos</span>
          </div>
          <div className="auth-brand__feature">
            <div className="feature-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <span className="feature-text">Segurança e controle de acesso</span>
          </div>
        </div>
      </aside>

      {/* Painel direito — formulário */}
      <main className="auth-form-panel">
        <div className="auth-form-container">
          {/* Logo mobile */}
          <div className="auth-form-logo-mobile">
            <div className="logo-mark" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 3h15v13H1z" />
                <path d="M16 8h4l3 3v5h-7V8z" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </div>
            <span className="logo-name">Logistic<span>Platform</span></span>
          </div>

          {children}
        </div>
      </main>
    </div>
  );
}
