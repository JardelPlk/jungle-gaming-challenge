import { TransactionRepository }
from './wagering/transaction.repository.js';

const repo =
  new TransactionRepository();

console.log(
  await repo.findAll(),
);