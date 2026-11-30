# Jungle Gaming - Technical Challenge

## Descrição

A aplicação implementa uma arquitetura baseada em domínio para processamento de carteiras (Wallets) e transações de apostas utilizando NestJS e TypeScript.

A solução conta com regras de negócio, testes automatizados, persistência em PostgreSQL executando via Docker e uma estrutura preparada para evolução futura.

## Tecnologias

- NestJS
- TypeScript
- PostgreSQL
- Docker
- pg
- Vitest
- Decimal.js

## Estrutura

```text
src
├── application
│   ├── process-bet.ts
│   └── process-win.ts
│
├── domain
│   ├── money
│   ├── wallet
│   ├── transaction
│   ├── ledger
│   └── failure
│
├── wallets
├── wagering
│
├── database.ts
├── create-wallet-table.ts
├── database-test.ts
├── test-wallet-save.ts
└── test-wallet-find.ts
```

## Conceitos Implementados

### Money

Value Object responsável por representar valores monetários.

Características:

- Imutável
- Utiliza Decimal.js
- Evita problemas de precisão de ponto flutuante

### Wallet

Aggregate Root responsável por:

- Creditar saldo
- Debitar saldo
- Garantir saldo suficiente
- Controlar versão da carteira

### WagerTransaction

Representa operações de apostas.

Tipos implementados:

- BET
- WIN
- LOSS

Tipos previstos para evolução:

- REFUND
- ROLLBACK

### Ledger

Foi modelado um WalletLedgerEntry para representar movimentações financeiras auditáveis.

Cada lançamento contém:

- Wallet
- Transaction
- Direção (DEBIT/CREDIT)
- Saldo anterior
- Saldo posterior

### Persistência

A aplicação utiliza PostgreSQL executando em Docker.

Foi implementado:

- Criação da tabela wallets
- Persistência de wallets
- Consulta de wallets por identificador
- Repository para acesso aos dados

### Use Cases

- ProcessBet
- ProcessWin

---

## Instalação

```bash
npm install
```

## Executar Aplicação

```bash
npm run start:dev
```

Aplicação disponível em:

```text
http://localhost:3000
```

## Executar Testes

```bash
npm test
```

## Subir PostgreSQL

```bash
docker compose up -d
```

## Teste de Conexão

```bash
npx tsx src/database-test.ts
```

## Criação da Tabela

```bash
npx tsx src/create-wallet-table.ts
```

## Teste de Persistência

Salvar Wallet:

```bash
npx tsx src/test-wallet-save.ts
```

Consultar Wallet:

```bash
npx tsx src/test-wallet-find.ts
```

## Endpoints

### Criar Wallet

POST /wallets

Request:

```json
{
  "playerId": "player-1",
  "initialBalance": {
    "amount": "100.00",
    "currency": "BRL"
  }
}
```

Response:

```json
{
  "id": "uuid",
  "playerId": "player-1",
  "balance": {
    "amount": "100.00",
    "currency": "BRL"
  },
  "version": 1
}
```

---

### Processar Transação

POST /wagering/transactions

Request:

```json
{
  "walletId": "wallet-1",
  "kind": "BET",
  "money": {
    "amount": "25.00",
    "currency": "BRL"
  }
}
```

Response:

```json
{
  "transactionId": "uuid",
  "status": "PROCESSED",
  "balance": {
    "amount": "75.00",
    "currency": "BRL"
  }
}
```

## Regras Implementadas

- Crédito de saldo
- Débito de saldo
- Controle de saldo insuficiente
- Processamento de BET
- Processamento de WIN
- Processamento de LOSS
- Persistência de wallets em PostgreSQL
- Consulta de wallets persistidas
- Validação de valores monetários
- Testes unitários

## Status Atual

✅ NestJS

✅ Domain Layer

✅ Application Layer

✅ PostgreSQL

✅ Docker

✅ Docker Compose

✅ Wallet Repository

✅ Wallet Persistence

✅ Wallet Query

✅ BET

✅ WIN

✅ LOSS

✅ Unit Tests

✅ REST API

## Evidências

A solução possui:

- Testes unitários automatizados
- Persistência em PostgreSQL
- Execução local via Docker
- Repositório de Wallet
- Endpoints REST para Wallets e Wager Transactions
- Separação entre Domain, Application e API Layer

## Melhorias Futuras

- MikroORM
- Idempotência persistente
- Inbox Pattern
- Outbox Pattern
- SQS
- Controle de concorrência
- LocalStack
- Persistência de transações
- Migrations automatizadas

## Observações

Por restrição de tempo, a implementação priorizou a construção do domínio, regras de negócio, testes automatizados, persistência básica utilizando PostgreSQL e organização arquitetural.

A estrutura foi organizada para permitir evolução futura para mensageria, idempotência, padrões Inbox/Outbox, ORM, auditoria financeira completa e controle avançado de concorrência.