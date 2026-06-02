# Testing Strategy

## Tipos obrigatorios

- testes unitarios
- testes de integracao

## Cobertura

- meta global minima: 70%

## Modulos criticos

Prioridade de cobertura e qualidade:

- auth
- contracts
- freight operations
- financial

## Convencoes

- unit: \*\_test.go por modulo
- integration: pasta integration/
- testes devem ser reproduziveis em ambiente local e CI

## Criterios de qualidade

- casos de sucesso e erro
- validacao de contratos
- validacao de seguranca basica
- regressao em endpoints criticos

## Automacao

- testes executam em toda pipeline de CI
- falha em teste bloqueia merge
