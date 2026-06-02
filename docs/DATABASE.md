# Database e Persistencia

## Banco oficial

- PostgreSQL

## Padroes obrigatorios de modelagem

- PK em UUID
- created_at e updated_at obrigatorios
- deleted_at opcional para soft delete
- created_by e updated_by quando necessario
- foreign keys obrigatorias
- indices em campos de busca

## Migracoes e seed

- migracoes versionadas obrigatorias
- scripts de seed obrigatorios para ambiente local
- estrategia reversivel sempre que possivel

No backend atual, as migrations ficam em `backend/migrations` e sao aplicadas automaticamente na inicializacao da API. Existe tambem o comando `go run ./cmd/migrate` para controle manual.

## Politica de exclusao

- hard delete somente sem relacionamentos ativos
- soft delete quando houver impacto em auditoria ou integridade
- restauracao controlada por papel MASTER quando aplicavel

## Registros inativos

- permanecem no banco
- visualizacao por filtros/telas dedicadas
- devem ser auditaveis
