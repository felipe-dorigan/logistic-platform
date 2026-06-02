# Eventos e Tempo Real

## Mensageria

- Apache Kafka

## Objetivo

- desacoplar modulos
- suportar fluxos orientados a eventos
- permitir escalabilidade de processamento assincrono

## Envelope de evento

Campos obrigatorios:

- event_id
- timestamp
- correlation_id
- payload

## Catalogo inicial de topicos

- user.created
- driver.created
- driver.updated
- asset.created
- asset.updated
- fleet.created
- fleet.updated
- contract.created
- contract.updated
- freight.created
- freight.started
- freight.completed
- tracking.position.updated
- financial.revenue.created
- financial.expense.created

## Tempo real

- WebSocket para rastreamento e atualizacao de mapa
- conexao autenticada obrigatoria
- propagacao imediata de updates de tracking
