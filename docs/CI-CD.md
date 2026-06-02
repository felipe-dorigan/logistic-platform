# CI/CD

## Plataforma

- GitHub Actions

## Pipeline minimo

- lint
- tests
- build
- swagger/openapi validation
- commitlint (ou regra equivalente de mensagem de commit)
- assert de startup local da stack (<=90s)
- assert de latencia p95 de probes operacionais (<=250ms)
- assert de duracao total do pipeline (<=15min)

## Regra de merge

Pull Request so pode ser integrado quando todos os checks passarem.

## Gatilhos recomendados

- pull_request: validacao completa
- push em main/develop: validacao completa

## Artefatos e relatorios

- relatorio de testes
- relatorio de cobertura
- resultado de validacao de contratos
- evidencias de medicao de startup e latencia
- evidencias de duracao agregada do pipeline

## Boas praticas

- jobs paralelos quando possivel
- cache de dependencias
- fail fast para erros criticos
