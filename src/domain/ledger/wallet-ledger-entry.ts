export enum LedgerDirection {
  DEBIT = 'DEBIT',
  CREDIT = 'CREDIT',
}

export class WalletLedgerEntry {
  constructor(
    readonly id: string,
    readonly walletId: string,
    readonly transactionId: string,
    readonly direction: LedgerDirection,
    readonly amount: string,
    readonly balanceBefore: string,
    readonly balanceAfter: string,
  ) {}
}