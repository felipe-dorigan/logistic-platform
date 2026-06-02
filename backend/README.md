# Backend (Go)

Estrutura base do backend em Go com Clean Architecture e modularizacao por dominio.

Status atual:

- bootstrap da aplicacao pronto
- servidor HTTP sobe com rotas iniciais de autenticacao
- camada de configuracao por variaveis de ambiente
- logger padrao centralizado
- dominios obrigatorios criados como esqueleto
- migrations SQL aplicadas automaticamente no startup

## Como executar

```bash
cd backend
go mod tidy
go run ./cmd/api
```

Variaveis de ambiente disponiveis:

- APP_ENV (default: development)
- HTTP_PORT (default: 8080)
- AUTH_TOKEN_SECRET (default: development-auth-secret)
- DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, DB_SSLMODE
- DB_MIGRATIONS_PATH (default: migrations)

## Rotas disponiveis

- POST /api/v1/auth/register
- POST /api/v1/auth/login

## Migrations

- As migrations sao aplicadas automaticamente no startup da API.
- O comando manual tambem existe em `go run ./cmd/migrate`.
- Arquivos versionados ficam em `backend/migrations`.

Exemplo de cadastro:

```json
{
  "name": "Joao Silva",
  "email": "joao@exemplo.com",
  "password": "123456"
}
```

Exemplo de login:

```json
{
  "email": "joao@exemplo.com",
  "password": "123456"
}
```

## Estrutura

```text
backend/
  cmd/
    api/
      main.go
  configs/
    config.example.env
  internal/
    app/
      app.go
    platform/
      config/
        config.go
      httpserver/
        server.go
    domain/
      auth/
      users/
      drivers/
      assets/
      fleets/
      contracts/
      routes/
      freight/
      financial/
      tracking/
      dashboard/
      audit/
      shared/
  pkg/
    logger/
      logger.go
  go.mod
```
