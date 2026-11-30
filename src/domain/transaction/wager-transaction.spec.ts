import { describe, expect, it } from 'vitest';
import {
  WagerTransaction,
  WagerTransactionKind,
  WagerTransactionStatus,
} from './wager-transaction.js';

describe('WagerTransaction', () => {
  it('should process transaction', () => {
    const tx =
      new WagerTransaction(
        '1',
        'wallet-1',
        WagerTransactionKind.BET,
      );

    tx.process();

    expect(
      tx.getStatus(),
    ).toBe(
      WagerTransactionStatus.PROCESSED,
    );
  });
});