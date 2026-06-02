# API Guidelines

## Base path

- /api/v1

## Endpoints implementados atualmente

Autenticacao:

- POST /api/v1/auth/register
- POST /api/v1/auth/login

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

## Contratos de autenticacao atuais

### POST /api/v1/auth/register

Request:

```json
{
  "name": "Joao Silva",
  "email": "joao@exemplo.com",
  "password": "123456",
  "password_confirmation": "123456"
}
```

Response 201:

```json
{
  "user": {
    "id": "uuid",
    "name": "Joao Silva",
    "email": "joao@exemplo.com",
    "role": "STANDARD",
    "avatar_url": "",
    "created_at": "2026-06-02T12:00:00Z",
    "updated_at": "2026-06-02T12:00:00Z"
  },
  "tokens": {
    "access_token": "jwt",
    "refresh_token": "jwt",
    "expires_in": 900
  }
}
```

### POST /api/v1/auth/login

Request:

```json
{
  "email": "joao@exemplo.com",
  "password": "123456"
}
```

Response 200:

```json
{
  "user": {
    "id": "uuid",
    "name": "Joao Silva",
    "email": "joao@exemplo.com",
    "role": "STANDARD",
    "avatar_url": "",
    "created_at": "2026-06-02T12:00:00Z",
    "updated_at": "2026-06-02T12:00:00Z"
  },
  "tokens": {
    "access_token": "jwt",
    "refresh_token": "jwt",
    "expires_in": 900
  }
}
```
