import { Wallet } from '../domain/wallet/wallet.js';

import { Money } from '../domain/money/money.js';

import {
  WagerTransaction,
  WagerTransactionKind,
} from '../domain/transaction/wager-transaction.js';

export class ProcessBet {
  execute(
    wallet: Wallet,
    amount: Money,
  ): WagerTransaction {
    wallet.debit(amount);

    const transaction =
      new WagerTransaction(
        crypto.randomUUID(),
        wallet.id,
        WagerTransactionKind.BET,
      );

    transaction.process();

    return transaction;
  }
}
