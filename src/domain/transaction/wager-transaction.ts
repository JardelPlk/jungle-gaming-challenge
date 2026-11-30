export enum WagerTransactionKind {
  BET = 'BET',
  WIN = 'WIN',
  LOSS = 'LOSS',
  REFUND = 'REFUND',
  ROLLBACK = 'ROLLBACK',
}

export enum WagerTransactionStatus {
  PENDING = 'PENDING',
  PROCESSED = 'PROCESSED',
  REJECTED = 'REJECTED',
}

export class WagerTransaction {
  constructor(
    public readonly id: string,
    public readonly walletId: string,
    public readonly kind: WagerTransactionKind,
    private status: WagerTransactionStatus =
      WagerTransactionStatus.PENDING,
  ) {}

  process() {
    this.status =
      WagerTransactionStatus.PROCESSED;
  }

  reject() {
    this.status =
      WagerTransactionStatus.REJECTED;
  }

  getStatus() {
    return this.status;
  }
}