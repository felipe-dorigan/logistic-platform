# Backend (Go)

Estrutura base do backend em Go com Clean Architecture e modularizacao por dominio.

Status atual:

- bootstrap da aplicacao pronto
- servidor HTTP sobe sem rotas registradas
- camada de configuracao por variaveis de ambiente
- logger padrao centralizado
- dominios obrigatorios criados como esqueleto

## Como executar

```bash
cd backend
go mod tidy
go run ./cmd/api
```

Variaveis de ambiente disponiveis:

- APP_ENV (default: development)
- HTTP_PORT (default: 8080)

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
