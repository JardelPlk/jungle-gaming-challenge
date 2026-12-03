# Jungle Gaming - Technical Challenge

## Descrição

Aplicação desenvolvida com NestJS e TypeScript para gerenciamento de carteiras (Wallets) e processamento de transações de apostas.

O projeto foi construído utilizando conceitos de Domain-Driven Design (DDD), separando regras de negócio, casos de uso, persistência e camada HTTP.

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

## Arquitetura

A aplicação está organizada em camadas:

```text
Controller
    ↓
Application Layer
    ↓
Domain Layer
    ↓
Repository Layer
    ↓
PostgreSQL
```

### Estrutura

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

## Conceitos Implementados

### Money

Value Object responsável por representar valores monetários.

Características:

- Imutável
- Utiliza Decimal.js
- Evita problemas de precisão de ponto flutuante
- Possui validações básicas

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

### Failure Codes

Foram modelados códigos de falha para evolução futura do processamento de transações:

- INSUFFICIENT_FUNDS
- INVALID_MONEY
- REFERENCE_NOT_FOUND

---

## Persistência

A aplicação utiliza PostgreSQL executando em Docker.

Funcionalidades implementadas:

- Criação da tabela wallets
- Criação da tabela transactions
- Persistência de wallets
- Consulta de wallets
- Consulta de wallet por identificador
- Atualização de saldo
- Persistência de transações
- Consulta de transações

### WalletRepository

Implementa:

- save()
- findAll()
- findById()
- update()

### TransactionRepository

Implementa:

- save()
- findAll()

---

## Use Cases

### ProcessBet

Responsável por:

- Debitar saldo
- Criar transação
- Atualizar carteira

### ProcessWin

Responsável por:

- Creditar saldo
- Criar transação
- Atualizar carteira

---

## Instalação

```bash
npm install
```

---

## Executando PostgreSQL

Subir banco local:

```bash
docker compose up -d
```

Verificar containers:

```bash
docker ps
```

---

## Testar Conexão com Banco

```bash
npx tsx src/database-test.ts
```

---

## Criar Tabelas

Wallets:

```bash
npx tsx src/create-wallet-table.ts
```

Transactions:

```bash
npx tsx src/create-transactions-table.ts
```

---

## Executar Aplicação

```bash
npm run start:dev
```

Aplicação:

```text
http://localhost:3000
```

---

## Executar Testes

```bash
npm test