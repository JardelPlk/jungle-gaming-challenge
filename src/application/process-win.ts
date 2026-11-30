import { Wallet } from '../domain/wallet/wallet.js';

import { Money } from '../domain/money/money.js';

import {
  WagerTransaction,
  WagerTransactionKind,
} from '../domain/transaction/wager-transaction.js';

export class ProcessWin {
  execute(
    wallet: Wallet,
    amount: Money,
  ): WagerTransaction {
    wallet.credit(amount);

    const transaction =
      new WagerTransaction(
        crypto.randomUUID(),
        wallet.id,
        WagerTransactionKind.WIN,
      );

    transaction.process();

    return transaction;
  }
}