import { defineConfig } from 'vitest/config';
import { Money } from './src/domain/money/money.js';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
  },
});
export class Wallet {
  private version = 1;

  constructor(
    public readonly id: string,
    public readonly playerId: string,
    public readonly currency: string,
    private balance: Money
  ) { }

  debit(amount: Money): void {
    if (this.balance.isLessThan(amount)) {
      throw new Error(
        'Insufficient funds'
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

  static open(
    id: string,
    playerId: string,
    initialBalance: Money
  ): Wallet {
    return new Wallet(
      id,
      playerId,
      initialBalance.currency,
      initialBalance
    );
  }
}
