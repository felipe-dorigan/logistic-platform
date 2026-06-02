# API Guidelines

## Base path

- /api/v1

## Regras de contrato

- JSON obrigatorio para request/response
- validacao rigorosa de entrada
- padrao de erro unico
- convencoes consistentes de status code

## Envelope de erro

Formato sugerido:

```json
{
  "error": "INVALID_REQUEST",
  "message": "descricao do erro",
  "trace_id": "uuid-ou-correlation-id"
}
```

## Recursos comuns

- paginacao
- filtragem
- ordenacao

## Documentacao de API

- OpenAPI/Swagger obrigatorio
- toda mudanca de endpoint deve atualizar o contrato

## Convencoes REST

- colecoes no plural
- id por path param
- acoes de negocio no sufixo de rota

Exemplos:

- GET /api/v1/users
- GET /api/v1/users/{id}
- POST /api/v1/users/{id}/restore
