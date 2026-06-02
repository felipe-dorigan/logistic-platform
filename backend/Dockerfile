# Estágio 1: Compilação
FROM golang:1.22-alpine AS builder

WORKDIR /app

# Copia os arquivos de dependências
COPY go.mod ./
# Se você já tiver o go.sum, desinale a linha abaixo:
# COPY go.sum ./
RUN go mod download

# Copia o resto do código do backend
COPY . .

# Compila apenas a API
RUN CGO_ENABLED=0 GOOS=linux go build -o main ./cmd/api

# Estágio 2: Execução
FROM alpine:latest
RUN apk --no-cache add ca-certificates

WORKDIR /root/

# Copia o binário e a pasta de configurações do estágio anterior
COPY --from=builder /app/main .
COPY --from=builder /app/configs ./configs
COPY --from=builder /app/migrations ./migrations

EXPOSE 8080

CMD ["./main"]