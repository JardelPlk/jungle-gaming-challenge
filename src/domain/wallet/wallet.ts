import { Money } from '../money/money.js';

export class Wallet {
  private version = 1;

  constructor(
    public readonly id: string,
    public readonly playerId: string,
    public readonly currency: string,
    private balance: Money,
  ) {}

  static open(
    id: string,
    playerId: string,
    initialBalance: Money,
  ): Wallet {
    return new Wallet(
      id,
      playerId,
      initialBalance.currency,
      initialBalance,
    );
  }

  static rehydrate(
    id: string,
    playerId: string,
    balance: Money,
    version: number,
  ): Wallet {
    const wallet =
      new Wallet(
        id,
        playerId,
        balance.currency,
        balance,
      );

    wallet.version =
      version;

    return wallet;
  }

  debit(amount: Money): void {
    if (this.balance.isLessThan(amount)) {
      throw new Error(
        'Insufficient funds',
      );
    }

    this.balance =
      this.balance.subtract(amount);

    this.version++;
  }

  credit(amount: Money): void {
    this.balance =
      this.balance.add(amount);

    this.version++;
  }

  getBalance(): Money {
    return this.balance;
  }

  getVersion(): number {
    return this.version;
  }
}

