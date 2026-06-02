# Arquitetura da Plataforma

## Visao Geral

Este documento organiza a arquitetura de forma visual para facilitar entendimento de estrutura, responsabilidades e fluxo da aplicacao.

```mermaid
flowchart LR
		U[Usuario] --> F[Frontend<br/>Next.js + TypeScript]
		F -->|HTTP/JSON| B[Backend API<br/>Go]
		B --> DB[(PostgreSQL)]
		B --> K[(Kafka)]
		B --> W[WebSocket Gateway]
		B --> O[Observabilidade<br/>Logs, Health, Metrics]
```

## Stack Principal

- Backend: Go, REST, JWT, OAuth, PostgreSQL, Kafka, WebSocket
- Frontend: Next.js, TypeScript, SCSS
- Infra: Docker Compose, GitHub Actions
- Observabilidade: logs estruturados, health, metrics

## Principios Mandatorios

- Clean Architecture
- SOLID
- Repository Pattern
- Dependency Injection
- Separation of Concerns
- Domain-Oriented Modularization
- Event-Driven Architecture

## Regras de Ouro

- Regra de negocio nao pode ficar em handlers/controllers.
- Queries diretas fora de repositories sao proibidas.
- Dependencias ciclicas sao proibidas.
- Segredos hardcoded sao proibidos.

## Estrutura do Repositorio

```text
logistic-platform-estudo/
	backend/
		cmd/api/main.go
		internal/
			app/
			domain/
			platform/
		pkg/logger/
	frontend/
		src/app/
		src/domains/
		src/services/
		src/lib/
		src/styles/
	docs/
```

## Backend em Camadas

```mermaid
flowchart TB
		H[Handlers] --> U[Use Cases]
		U --> E[Entities]
		U --> R[Repository Interfaces]
		R --> I[Repository Implementations]
		I --> D[(Database)]
```

Responsabilidades por camada:

- Handlers: entrada HTTP, parsing de DTO, retorno de status/code.
- Use Cases: regras de negocio, orquestracao e validacoes de dominio.
- Entities: modelo de dominio e invariantes.
- Repository Interfaces: contratos de persistencia.
- Repository Implementations: acesso a dados (SQL/ORM/eventos).

## Organizacao dos Dominios no Backend

Dominios obrigatorios:

- auth
- users
- drivers
- assets
- fleets
- contracts
- routes
- freight
- financial
- tracking
- dashboard
- audit
- shared

Estrutura minima por dominio:

```text
internal/domain/<dominio>/
	dtos/
	entities/
	handlers/
	repositories/
	usecases/
	validators/
	tests/
```

## Fluxo de Requisicao

```mermaid
sequenceDiagram
		participant C as Client
		participant H as Handler
		participant U as UseCase
		participant R as Repository
		participant DB as Database

		C->>H: HTTP request
		H->>U: DTO validado
		U->>R: Executa regra e persiste
		R->>DB: Query/Command
		DB-->>R: Resultado
		R-->>U: Entidade/estado
		U-->>H: Resposta de negocio
		H-->>C: HTTP status + JSON
```

## Frontend por Dominios

```text
frontend/src/
	app/           # rotas, layouts e paginas (App Router)
	domains/       # logica por dominio (auth, shared, etc.)
	services/api/  # cliente HTTP e integracoes
	lib/           # sessoes, constantes e helpers
	styles/        # tokens, base e componentes SCSS
```

Fluxo principal do frontend:

- app: compoe pagina e layout.
- domains: define formularios, schemas e servicos de dominio.
- services/api: encapsula chamadas HTTP.
- lib/session: controla sessao (cookies) e estado de autenticacao.

## Qualidade de Codigo

Prioridades permanentes:

- legibilidade
- manutenibilidade
- escalabilidade
- testabilidade

## Guia Rapido para Novos Modulos

Ao criar um novo dominio backend:

1. Criar pastas base do dominio em internal/domain.
2. Definir entidades e DTOs.
3. Criar contratos de repository.
4. Implementar usecases com regras de negocio.
5. Expor endpoints via handlers.
6. Adicionar testes unitarios e de integracao.

## Decisoes Arquiteturais

Toda decisao arquitetural relevante deve ser registrada neste documento e, quando afetar governanca, refletida tambem na constituicao do projeto.
