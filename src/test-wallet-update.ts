import { WalletRepository }
from './wallets/wallet.repository.js';

const repo =
  new WalletRepository();

await repo.update({
  id:
    '32a270fe-1bad-4fa9-ac65-7db15446d1dc',

  balance:
    '75.00',

  version:
    2,
});

console.log(
  'wallet updated',
);