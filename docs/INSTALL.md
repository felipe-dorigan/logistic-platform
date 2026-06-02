# Install e Runtime Local

## Pre-requisitos

- Docker e Docker Compose
- Git
- Node.js 22 LTS
- Go 1.23.x

## Subir ambiente local

Comando unico esperado:

```bash
docker-compose up
```

Servicos obrigatorios:

- frontend
- backend
- postgres
- kafka
- zookeeper

## Variaveis de ambiente

Padrao:

- uppercase com underscore
- exemplos: DB_HOST, DB_PORT, KAFKA_BROKERS, JWT_SECRET

## Validacoes iniciais

- Backend health: GET /health
- Backend metrics: GET /metrics
- Frontend acessivel na porta configurada
- Postgres e Kafka com conexao valida

## Troubleshooting basico

- Se container nao subir, validar logs do servico.
- Se DB nao conectar, validar host/porta/rede do compose.
- Se Kafka falhar, validar ordem e readiness com zookeeper.
