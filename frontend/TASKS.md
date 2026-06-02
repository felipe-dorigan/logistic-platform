# Tarefas — Frontend Logistic Platform

> Controle de execução do desenvolvimento frontend. Atualizar a cada sprint/sessão de trabalho.

---

## ✅ Concluído

### Fase 1 — Foundation e Convenções

- [x] **Scaffold Next.js 16 + TypeScript** — App Router, ESLint, alias `@/*`, sem Tailwind.
- [x] **Instalação de dependências** — sass, react-hook-form, zod, @hookform/resolvers, js-cookie, @testing-library.
- [x] **Design tokens dark corporativo** — `src/styles/tokens/_tokens.scss` (cores, tipografia, espaçamento, radius, sombras, breakpoints, z-index).
- [x] **Estilos base** — reset CSS, tipografia, utilitários globais (`src/styles/globals.scss`).
- [x] **Estilos de componentes** — `_button.scss`, `_input.scss`, `_alert.scss`.
- [x] **Estilos do layout de autenticação** — `src/styles/auth/_auth-layout.scss` (layout split, branding, formulário, Google button, password strength, success state).
- [x] **Estrutura modular por domínio** — `src/domains/auth/`, `src/domains/shared/`, `src/services/api/`, `src/lib/`.
- [x] **Tipos compartilhados** — `ApiError`, `AppApiError`, `PaginatedResponse`, `SuccessResponse`.
- [x] **Tipos de autenticação** — `LoginRequest`, `RegisterRequest`, `ForgotPasswordRequest`, `ResetPasswordRequest`, `AuthUser`, `AuthTokens`, `SessionState`, `UserRole`.
- [x] **Schemas de validação (Zod)** — login, cadastro, esqueci senha, redefinir senha + helper `getPasswordStrength`.
- [x] **API Client** — `src/services/api/client.ts` com envelope de erro padronizado, métodos tipados GET/POST/PUT/PATCH/DELETE.
- [x] **Auth Service** — `src/domains/auth/services/auth.service.ts` com contratos de API para todos os fluxos de auth.
- [x] **Gerenciamento de sessão** — `src/lib/session/session.ts` com cookies seguros, helper de expiração e limpeza.
- [x] **Constantes de rotas** — `src/lib/constants/routes.ts` com rotas públicas e privadas catalogadas.
- [x] **Middleware de guard** — `src/middleware.ts` protegendo rotas privadas e redirecionando usuários autenticados.

### Fase 2 — Fluxo de Autenticação

- [x] **Componente Button** — variantes primary/outline/ghost, tamanhos sm/md/lg, loading state com spinner, fullWidth, acessível.
- [x] **Componente Input** — label, error, toggle de senha, ícone esquerdo, acessível com aria-invalid e aria-describedby.
- [x] **Componente Alert** — variantes error/success/warning/info com ícone e roles ARIA corretos.
- [x] **Componente GoogleLoginButton** — ícone Google oficial, estados loading/disabled, redirecionamento ao backend OAuth.
- [x] **Layout de autenticação (App Router)** — `(auth)/layout.tsx` com painel de branding (desktop) + painel de formulário + logo mobile.
- [x] **Página de login** — formulário com validação, mensagens de erro servidor, link "Esqueceu a senha?", link para cadastro.
- [x] **Página de cadastro** — formulário com validação, indicador visual de força de senha, mensagens de erro servidor, link para login.
- [x] **Página esqueci a senha** — formulário com validação, estado de sucesso neutro (não vaza info de existência do e-mail), link para login.
- [x] **Página redefinir senha** — token via query string, formulário com validação, indicador de força de senha, estados sucesso e token inválido.
- [x] **Redirect da página raiz** — `/` redireciona para `/login` via middleware.
- [x] **Placeholder de dashboard** — `(dashboard)/dashboard/page.tsx` para validar o fluxo completo de auth → dashboard.
- [x] **Root layout** — importa `globals.scss`, remove dependências de Google Fonts via next/font (usa CSS import).

### Fase 3 — Qualidade e Documentação

- [x] **Configuração de Jest** — `jest.config.ts` com jsdom, cobertura mínima de 70%, path alias `@/*`.
- [x] **Setup de testes** — `jest.setup.ts` com `@testing-library/jest-dom`.
- [x] **Testes unitários de schemas** — cobertura de todos os schemas Zod (login, cadastro, forgot, reset, getPasswordStrength).
- [x] **Testes unitários de sessão** — cobertura do `sessionManager` com mock de js-cookie.
- [x] **Scripts de teste no package.json** — `test`, `test:watch`, `test:coverage`.
- [x] **Arquivo `.env.local`** — variável `NEXT_PUBLIC_API_URL` configurada para desenvolvimento local.
- [x] **Arquivo de tarefas** — este arquivo (TASKS.md).

---

## 🔄 Em Andamento

Nenhuma tarefa em andamento no momento.

---

## 🗓️ Próximos Passos (Fase 4 — Auth Avançado)

- [ ] **Contexto de autenticação (React Context)** — `AuthContext` com estado global do usuário, `useAuth` hook, e `AuthProvider` wrapping do layout protegido.
- [ ] **Refresh automático de token** — interceptor no API client que detecta 401, tenta refresh e reemite a request original; redireciona ao login em caso de falha.
- [ ] **Aviso de sessão expirando** — toast/banner informando "Sua sessão expira em X minutos" com opção de renovar.
- [ ] **Logout** — botão no header do dashboard que chama `authService.logout()`, limpa sessão e redireciona ao login.
- [ ] **Callback de OAuth Google** — página `(auth)/auth/callback/page.tsx` para processar o redirect do backend OAuth e salvar a sessão.
- [ ] **Testes de componentes de UI** — Button, Input, Alert com render, interação e acessibilidade.
- [ ] **Testes de componentes de auth** — LoginForm, RegisterForm, ForgotPasswordForm, ResetPasswordForm (mock de authService).
- [ ] **Integração E2E básica** — happy path de login e cadastro com Playwright ou Cypress.

---

## 📋 Backlog (Módulos Futuros)

### Dashboard

- [ ] Layout base do dashboard — sidebar de navegação, header com usuário e notificações, area de conteúdo.
- [ ] Widgets do bloco operacional — motoristas ativos, frotas, contratos, distribuição de fretes.
- [ ] Widgets do bloco financeiro — faturamento, despesas, lucro, receita por unidade de negócio.
- [ ] Widgets do bloco de rastreamento — veículos em rota, rotas ativas.
- [ ] Gráficos — linha, barra, donut (escolher biblioteca: recharts ou chart.js).

### Motoristas

- [ ] Listagem paginada e filtrada de motoristas.
- [ ] Formulário de criação/edição de motorista.
- [ ] Detalhe do motorista com histórico de fretes.

### Ativos (Veículos)

- [ ] Listagem paginada de ativos.
- [ ] Formulário de criação/edição de ativo.
- [ ] Status e histórico de manutenção.

### Frotas

- [ ] Listagem e gestão de frotas.
- [ ] Associação de ativos e motoristas por frota.

### Contratos

- [ ] Listagem de contratos por status (vigente, encerrado, pendente).
- [ ] Criação/edição de contrato com validações de data e valor.

### Rotas

- [ ] Listagem de rotas com mapa placeholder.
- [ ] Criação de rota com waypoints.

### Fretes

- [ ] Listagem de operações de frete.
- [ ] Fluxo de criação, início e conclusão de frete.
- [ ] Integração com tracking em tempo real (WebSocket).

### Financeiro

- [ ] Tela de faturamento por unidade de negócio.
- [ ] Tela de despesas com filtros.
- [ ] Relatório de lucro/prejuízo.

### Rastreamento

- [ ] Mapa em tempo real com WebSocket.
- [ ] Painel lateral de veículos em rota.

### Usuários e Acesso

- [ ] Listagem de usuários (MASTER only).
- [ ] Gestão de roles e permissões.

### Auditoria

- [ ] Tela de log de auditoria com filtros por usuário, entidade e ação.

### Infraestrutura Frontend

- [ ] Storybook para documentação de componentes de UI.
- [ ] Docker Compose — adicionar serviço frontend.
- [ ] GitHub Actions — pipeline CI com lint, testes e build.
- [ ] Internacionalização (i18n) — estrutura base para futuro suporte multilíngue.
- [ ] PWA — manifest e service worker para uso offline básico.

---

## 📝 Decisões Arquiteturais Registradas

| Data       | Decisão                                                         | Justificativa                                                                                                         |
| ---------- | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 2026-06-02 | Next.js App Router com grupos de rotas `(auth)` e `(dashboard)` | Isolar layouts sem afetar a URL; padrão de mercado com Next 13+.                                                      |
| 2026-06-02 | SCSS global (não CSS Modules) para estilos de layout/auth       | Permite herança de tokens via `@use` sem prop drilling de classes; componentes pequenos podem usar módulos no futuro. |
| 2026-06-02 | Zod + react-hook-form para validação de formulários             | Validação tipada em runtime + ótima DX; padrão de mercado em 2025/2026.                                               |
| 2026-06-02 | Cookies (js-cookie) para armazenamento de tokens                | Middleware Next.js lê cookies do lado servidor para guard de rotas; localStorage não é acessível no middleware.       |
| 2026-06-02 | Mensagem de sucesso neutra no "esqueci senha"                   | Não revelar se o e-mail existe ou não; prevenção de user enumeration (OWASP).                                         |
| 2026-06-02 | `AppApiError` estende `Error` com campos tipados                | Permite `instanceof` checks nas camadas superiores sem acoplamento a estrutura de objeto.                             |
