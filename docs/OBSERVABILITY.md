# Observability e Auditoria

## Logs estruturados

Formato: JSON de linha unica.

Campos minimos:

- timestamp (ISO 8601)
- level
- module
- request_id
- user_id
- message
- error

## Correlacao de requisicoes

- X-Request-ID deve ser aceito ou gerado no gateway
- request_id deve ser propagado em fluxos sincronos e assincronos

## Endpoints operacionais

- /health
- /metrics

## Auditoria

Acoes monitoradas:

- login
- logout
- create
- update
- delete
- restore
- deactivate

Dados obrigatorios na trilha:

- usuario
- timestamp
- entidade
- acao
- old_values
- new_values

Regra critica:

- registros de auditoria devem ser imutaveis
