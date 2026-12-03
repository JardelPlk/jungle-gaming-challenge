import { TransactionRepository }
from './wagering/transaction.repository.js';

const repo =
  new TransactionRepository();

await repo.save({
  id:
    crypto.randomUUID(),

  walletId:
    '32a270fe-1bad-4fa9-ac65-7db15446d1dc',

  kind:
    'BET',

  status:
    'PROCESSED',
});

console.log(
  'transaction saved',
);