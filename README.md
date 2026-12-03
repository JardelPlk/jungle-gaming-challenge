# Jungle Gaming - Technical Challenge

## Descrição

Aplicação desenvolvida com NestJS e TypeScript para gerenciamento de carteiras (Wallets) e processamento de transações de apostas.

O projeto foi construído utilizando conceitos de Domain-Driven Design (DDD), com separação entre domínio, casos de uso, persistência e camada HTTP.

A solução implementa processamento de apostas, atualização de saldo, persistência em PostgreSQL, testes automatizados e execução local utilizando Docker.

---

## Tecnologias

- NestJS
- TypeScript
- PostgreSQL
- Docker
- pg
- Vitest
- Decimal.js

---

## Funcionalidades Implementadas

### Wallets

- Criação de Wallets
- Consulta de Wallet por ID
- Listagem de Wallets
- Persistência em PostgreSQL
- Atualização de saldo
- Controle de versão

### Transações

- Processamento de BET
- Processamento de WIN
- Processamento de LOSS
- Persistência de transações
- Atualização persistida de saldo

### Qualidade

- Testes unitários
- Domain Layer isolada
- Repository Pattern
- Docker para ambiente local
- PostgreSQL para persistência

---

## Estrutura do Projeto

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
│   ├── wallets.controller.ts
│   └── wallet.repository.ts
│
├── wagering
│   ├── wagering.controller.ts
│   └── transaction.repository.ts
│
├── database.ts
├── create-wallet-table.ts
├── create-transactions-table.ts
└── database-test.ts
```

---

## Executando PostgreSQL

Subir o banco local:

```bash
docker compose up -d
```

Verificar os containers:

```bash
docker ps
```

---

## Criando as Tabelas

Wallets:

```bash
npx tsx src/create-wallet-table.ts
```

Transactions:

```bash
npx tsx src/create-transactions-table.ts
```

---

## Instalação

```bash
npm install
```

---

## Executar Aplicação

```bash
npm run start:dev
```

Aplicação disponível em:

```text
http://localhost:3000
```

---

## Executar Testes

```bash
npm test
```

---

# Endpoints

## POST /wallets

Cria uma nova Wallet.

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

## GET /wallets

Lista todas as Wallets persistidas.

Response:

```json
[
  {
    "id": "uuid",
    "player_id": "player-1",
    "balance": "100.00",
    "currency": "BRL",
    "version": 1
  }
]
```

---

## GET /wallets/:id

Consulta uma Wallet por identificador.

Response:

```json
{
  "id": "uuid",
  "player_id": "player-1",
  "balance": "100.00",
  "currency": "BRL",
  "version": 1
}
```

---

## POST /wagering/transactions

Processa uma transação financeira.

Request:

```json
{
  "walletId": "wallet-id",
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

---

## Regras de Negócio

- Crédito de saldo
- Débito de saldo
- Controle de saldo insuficiente
- Processamento de BET
- Processamento de WIN
- Processamento de LOSS
- Persistência de Wallets
- Persistência de Transações
- Atualização persistida de saldo
- Controle de versão de Wallet
- Validação de valores monetários

---

## Banco de Dados

### Tabela Wallets

Armazena:

- Identificador da Wallet
- Identificador do Jogador
- Saldo
- Moeda
- Versão

### Tabela Transactions

Armazena:

- Identificador da Transação
- Wallet associada
- Tipo da operação
- Status da operação
- Data de criação

---

## Status Atual

✅ NestJS

✅ Domain Layer

✅ Application Layer

✅ Repository Pattern

✅ PostgreSQL

✅ Docker

✅ Wallet Repository

✅ Transaction Repository

✅ Wallet Persistence

✅ Wallet Update

✅ Transaction Persistence

✅ BET

✅ WIN

✅ LOSS

✅ Unit Tests

✅ REST API

---

## Próximos Passos

- GET /wagering/transactions
- Transaction findById()
- Optimistic Locking
- REFUND
- ROLLBACK
- MikroORM
- Idempotência persistente
- Inbox Pattern
- Outbox Pattern
- SQS
- Controle de concorrência
- LocalStack

---

## Documentação Complementar

Detalhes de arquitetura e decisões de projeto podem ser encontrados no arquivo:

```text
ARCHITECTURE.md
```