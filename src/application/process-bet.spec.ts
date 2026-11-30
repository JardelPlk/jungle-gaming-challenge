import { describe, expect, it } from 'vitest';

import { Wallet } from '../../vitest.config.e2e.js';
import { Money } from '../domain/money/money.js';

import { ProcessBet } from './process-bet.js';

describe('ProcessBet', () => {
  it('should debit wallet', () => {
    const wallet = new Wallet(
      'wallet-1',
      'player-1',
      'BRL',
      Money.from(
        '100.00',
        'BRL',
      ),
    );

    const useCase =
      new ProcessBet();

    useCase.execute(
      wallet,
      Money.from(
        '25.00',
        'BRL',
      ),
    );

    expect(
      wallet.getBalance().toString(),
    ).toBe('75.00');
  });
});