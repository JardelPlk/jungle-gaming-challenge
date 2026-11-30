import { WalletRepository }
from './wallets/wallet.repository.js';

const id =
  crypto.randomUUID();

const repo =
  new WalletRepository();

await repo.save({
  id,
  playerId:
    'player-1',

  balance:
    '100.00',

  currency:
    'BRL',

  version:
    1,
});

console.log(
  'wallet saved:',
  id,
);