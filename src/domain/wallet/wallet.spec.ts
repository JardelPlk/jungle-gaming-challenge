import { describe, expect, it } from 'vitest';
import { Wallet } from '../../../vitest.config.e2e.js';
import { Money } from '../money/money.js';

describe('Wallet', () => {
  it('should debit balance', () => {
    const wallet = new Wallet(
      '1',
      'player-1',
      'BRL',
      Money.from(
        '100.00',
        'BRL',
      ),
    );

    wallet.debit(
      Money.from(
        '25.00',
        'BRL',
      ),
    );

    expect(
      wallet.getBalance().toString(),
    ).toBe('75.00');
  });

  it('should reject insufficient balance', () => {
    const wallet = new Wallet(
      '1',
      'player-1',
      'BRL',
      Money.from(
        '100.00',
        'BRL',
      ),
    );

    expect(() =>
      wallet.debit(
        Money.from(
          '200.00',
          'BRL',
        ),
      ),
    ).toThrow();
  });

  it('should credit balance', () => {
    const wallet = Wallet.open(
      'wallet-1',
      'player-1',
      Money.from(
        '100.00',
        'BRL',
      ),
    );

    wallet.credit(
      Money.from(
        '50.00',
        'BRL',
      ),
    );

    expect(
      wallet
        .getBalance()
        .toString(),
    ).toBe('150.00');
  });
});