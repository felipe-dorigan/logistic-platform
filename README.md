# Logistic Platform

Plataforma de estudo com foco em arquitetura e engenharia de software para um sistema logístico corporativo.

O projeto foi desenhado para simular um ambiente enterprise com:

- backend orientado a domínio e eventos
- frontend moderno com autenticação e UX responsiva
- padrões de segurança, observabilidade, testes e CI/CD

## Objetivo

Construir uma base sólida para evoluir os módulos de logística com qualidade de código, governança técnica e documentação consistente.

## Escopo funcional

Domínios previstos na plataforma:

- autenticação e gestão de usuários
- motoristas
- ativos e frotas
- contratos
- rotas
- fretes
- rastreamento em tempo real
- financeiro
- dashboards
- auditoria

## Stack tecnológica

Backend:

- Go
- PostgreSQL
- Kafka
- WebSocket

Frontend:

- Next.js (App Router)
- TypeScript
- SCSS
- React Hook Form + Zod

Qualidade e entrega:

- Jest + Testing Library
- GitHub Actions
- Docker Compose

## Estrutura do repositório

- docs: documentação técnica e de produto
- backend: API em Go com autenticação inicial e migrations
- frontend: aplicação frontend

## Status atual

Frontend implementado nesta fase:

- arquitetura base modular por domínio
- layout de autenticação dark corporativo
- fluxos de autenticação:
  - login
  - cadastro
  - esqueci senha
  - redefinir senha
- botão de Google login no fluxo visual
- guard de rotas por middleware
- cliente HTTP e contratos de autenticação
- gerenciamento inicial de sessão por cookies
- testes unitários de schemas e sessão

Backend implementado nesta fase:

- módulo Go inicial com bootstrap de aplicação
- arquitetura base por domínio em `internal/domain`
- servidor HTTP com rotas de autenticação registradas
- migrations SQL automáticas no startup da API
- endpoints de autenticação disponíveis:
  - POST /api/v1/auth/register
  - POST /api/v1/auth/login

Integrações de negócio adicionais seguem em próximas fases.

## Status de execução das tarefas

Resumo objetivo do que já foi entregue até agora:

- [x] frontend base modular por domínio
- [x] fluxo visual completo de autenticação (login/cadastro/esqueci/redefinir)
- [x] guard de rotas no frontend por cookies de sessão
- [x] testes unitários de validação e sessão no frontend
- [x] backend com bootstrap, configuração e logger
- [x] backend com migrations versionadas e aplicação automática
- [x] backend com endpoints de autenticação (register/login)
- [ ] refresh automático de token no frontend
- [ ] callback OAuth Google
- [ ] logout funcional no dashboard
- [ ] expansão dos módulos de negócio (drivers, fleets, contracts, routes, freight, tracking, financial)

## Como executar o frontend localmente

Pré-requisitos:

- Node.js 22+ (LTS recomendado)
- npm

Passos:

1. entrar na pasta frontend
2. instalar dependências
3. subir em modo desenvolvimento

Comandos:

- cd frontend
- npm install
- npm run dev

Build e testes:

- npm run build
- npm test

## Como subir os containers com Docker

Pré-requisito:

- Docker Desktop com Docker Compose habilitado

Comando na raiz do projeto:

- docker-compose up --build

Para rodar em segundo plano:

- docker-compose up --build -d

Para parar os containers:

- docker-compose down

## Documentação oficial do projeto

Leitura recomendada:

1. docs/PROJECT.md
2. docs/ARCHITECTURE.md
3. docs/INSTALL.md
4. docs/DEVELOPMENT.md
5. docs/API.md
6. docs/DATABASE.md
7. docs/EVENTS.md
8. docs/SECURITY.md
9. docs/OBSERVABILITY.md
10. docs/TESTING.md
11. docs/CI-CD.md
12. docs/FRONTEND.md
13. docs/README.md

## Roadmap resumido

Próximas entregas planejadas:

- contexto global de autenticação no frontend
- refresh automático de token
- callback de OAuth Google
- expansão do dashboard operacional e financeiro
- evolução dos módulos de domínio
- integração completa com backend

## Governança

Padrões adotados no projeto:

- Clean Architecture
- SOLID
- Repository Pattern
- Dependency Injection
- Conventional Commits
- Git Flow simplificado

Toda decisão arquitetural relevante deve ser refletida na documentação em docs.
