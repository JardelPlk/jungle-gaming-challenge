import { describe, expect, it } from 'vitest';

import { Wallet } from '../domain/wallet/wallet.js';

import { Money } from '../domain/money/money.js';

import { ProcessWin } from './process-win.js';

describe('ProcessWin', () => {
  it('should credit wallet', () => {
    const wallet = Wallet.open(
      'wallet-1',
      'player-1',
      Money.from(
        '100.00',
        'BRL',
      ),
    );

    const useCase =
      new ProcessWin();

    useCase.execute(
      wallet,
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