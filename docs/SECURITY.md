# Security e Access Control

## Autenticacao

Metodos obrigatorios:

- email e senha
- Google OAuth

## Autorizacao

Modelo RBAC:

- MASTER: acesso total e operacoes administrativas
- STANDARD: leitura, criacao e atualizacao conforme permissoes
- READ_ONLY: somente leitura

## Tokens e credenciais

- JWT access/refresh
- fluxo seguro de expiracao e refresh
- reset de senha seguro
- senha armazenada com bcrypt

## Regras de seguranca

- segredos nunca hardcoded
- validacao de token obrigatoria em rotas protegidas
- trilha de auditoria para acoes criticas
