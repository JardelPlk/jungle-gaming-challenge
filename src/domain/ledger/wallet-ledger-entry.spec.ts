import { describe, expect, it } from 'vitest';

import {
  LedgerDirection,
  WalletLedgerEntry,
} from './wallet-ledger-entry.js';

describe(
  'WalletLedgerEntry',
  () => {
    it(
      'should create ledger entry',
      () => {
        const entry =
          new WalletLedgerEntry(
            '1',
            'wallet-1',
            'tx-1',
            LedgerDirection.DEBIT,
            '25.00',
            '100.00',
            '75.00',
          );

        expect(
          entry.balanceAfter,
        ).toBe('75.00');
      },
    );
  },
);