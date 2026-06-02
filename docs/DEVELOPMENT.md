# Desenvolvimento e Governanca

## Padroes de documentacao

Documentos obrigatorios do projeto:

- README.md
- INSTALL.md
- ARCHITECTURE.md
- EVENTS.md
- API.md
- DATABASE.md
- SECURITY.md
- OBSERVABILITY.md
- TESTING.md
- CI-CD.md

## Convencoes de nomenclatura

### APIs

- usar substantivos no plural
- sem verbos em CRUD
- verbos somente em acoes de negocio

Exemplos:

- GET /api/v1/drivers
- POST /api/v1/drivers
- POST /api/v1/freights/{id}/start

### Banco

- tabelas em ingles, plural e snake_case
- FK como <entidade>\_id

### Go

- pacotes no singular
- arquivos por responsabilidade unica

### Kafka

- topicos no formato dominio.evento.acao

### Environment variables

- UPPERCASE_UNDERSCORE

## Branch strategy

Git Flow simplificado:

- main
- develop
- feature/<nome>
- fix/<nome>
- refactor/<nome>
- docs/<nome>

## Commits

Conventional Commits obrigatorio:

- feat
- fix
- refactor
- docs
- test
- chore
- build
- ci

Validacao de mensagem MUST ocorrer via `commitlint` (ou regra equivalente) no CI.

Processo recomendado:

1. escrever commit em formato Conventional Commits
2. executar validacao local quando disponivel
3. abrir PR e confirmar gate de commit message no pipeline

## Versionamento

SemVer:

- MAJOR: quebra de compatibilidade
- MINOR: nova funcionalidade compativel
- PATCH: correcao compativel

## Pull Requests

Todo merge deve ocorrer via PR com:

1. descricao tecnica
2. motivacao
3. como testar
4. evidencias

Criticos para merge:

- build aprovado
- testes aprovados
- lint sem erros
- contratos/documentacao atualizados

## Padroes de engenharia

- Auto-revisao antes de abrir PR
- Controle de concorrencia quando aplicavel
- Migracoes incrementais
- Documentacao viva e atualizada
