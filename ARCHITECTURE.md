# Architecture

## Overview

A aplicação foi construída utilizando princípios de Domain-Driven Design (DDD), separando responsabilidades entre domínio, aplicação, persistência e camada HTTP.

O objetivo foi manter as regras de negócio independentes dos detalhes de infraestrutura, permitindo evolução gradual da solução.

---

## Architecture Layers

```text
HTTP Layer
    ↓
Application Layer
    ↓
Domain Layer
    ↓
Persistence Layer
    ↓
PostgreSQL
```

### HTTP Layer

Responsável por:

- Receber requisições HTTP
- Validar dados de entrada
- Executar casos de uso
- Retornar respostas ao cliente

Componentes:

```text
WalletsController
WageringController
```

---

### Application Layer

Contém os casos de uso da aplicação.

Responsabilidades:

- Orquestrar regras de negócio
- Coordenar entidades de domínio
- Garantir fluxo das operações

Implementações:

```text
ProcessBet
ProcessWin
```

---

### Domain Layer

Representa o núcleo da aplicação.

Nenhuma regra de negócio depende diretamente de PostgreSQL, Docker ou NestJS.

#### Money

Value Object responsável pela representação de valores monetários.

Características:

- Imutável
- Utiliza Decimal.js
- Evita problemas de precisão de ponto flutuante
- Possui validações básicas

---

#### Wallet

Aggregate Root responsável por:

- Creditar saldo
- Debitar saldo
- Garantir saldo suficiente
- Controlar versão da carteira

Principais operações:

```text
credit()
debit()
getBalance()
getVersion()
```

---

#### WagerTransaction

Entidade responsável por representar operações financeiras.

Tipos implementados:

```text
BET
WIN
LOSS
```

Tipos previstos:

```text
REFUND
ROLLBACK
```

---

#### WalletLedgerEntry

Modelagem inicial para auditoria financeira.

Representa:

- Wallet afetada
- Transação associada
- Tipo da movimentação
- Saldo anterior
- Saldo posterior

---

#### FailureCode

Modelagem para padronização de erros de domínio.

Exemplos:

```text
INSUFFICIENT_FUNDS
INVALID_MONEY
REFERENCE_NOT_FOUND
```

---

## Persistence Layer

A persistência foi implementada utilizando PostgreSQL executando em Docker.

### WalletRepository

Responsável por:

- Persistir Wallets
- Atualizar Wallets
- Consultar Wallets
- Buscar Wallets por identificador

Métodos:

```text
save()
findAll()
findById()
update()
```

---

### TransactionRepository

Responsável por:

- Persistir transações
- Consultar transações

Métodos:

```text
save()
findAll()
```

---

## Database

A solução utiliza PostgreSQL como banco de dados relacional.

### Wallets Table

Responsável por armazenar:

```text
id
player_id
balance
currency
version
```

---

### Transactions Table

Responsável por armazenar:

```text
id
wallet_id
kind
status
created_at
```

---

## Transaction Flow

### BET

```text
Request
    ↓
WageringController
    ↓
WalletRepository.findById()
    ↓
ProcessBet
    ↓
Wallet.debit()
    ↓
WalletRepository.update()
    ↓
TransactionRepository.save()
    ↓
Response
```

---

### WIN

```text
Request
    ↓
WageringController
    ↓
WalletRepository.findById()
    ↓
ProcessWin
    ↓
Wallet.credit()
    ↓
WalletRepository.update()
    ↓
TransactionRepository.save()
    ↓
Response
```

---

### LOSS

```text
Request
    ↓
WageringController
    ↓
WalletRepository.findById()
    ↓
Transaction Creation
    ↓
TransactionRepository.save()
    ↓
Response
```

---

## Testing Strategy

Foram implementados testes unitários cobrindo:

```text
Money
Wallet
ProcessBet
ProcessWin
Ledger
Failure Codes
Transactions
```

Objetivos:

- Garantir regras de negócio
- Validar regras financeiras
- Validar comportamentos do domínio

---

## Design Decisions

### Domain-First Approach

O domínio foi desenvolvido antes da persistência.

Benefícios:

- Regras desacopladas
- Maior testabilidade
- Facilidade de evolução

---

### Repository Pattern

A camada de persistência foi abstraída através de repositories.

Benefícios:

- Isolamento do banco
- Facilidade para futura adoção de ORM
- Melhor separação de responsabilidades

---

### PostgreSQL + Docker

A escolha permite:

- Ambiente reproduzível
- Banco relacional robusto
- Facilidade de desenvolvimento local

---

## Future Improvements

### Persistence

- MikroORM
- Migrations automáticas
- Seeders

### Business

- REFUND
- ROLLBACK
- Reconciliation

### Reliability

- Optimistic Locking
- Idempotency Keys
- Distributed Concurrency Control

### Messaging

- Inbox Pattern
- Outbox Pattern
- SQS
- LocalStack

### Observability

- Structured Logging
- Metrics
- Distributed Tracing
- Health Checks