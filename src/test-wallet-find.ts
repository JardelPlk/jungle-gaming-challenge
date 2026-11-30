import { WalletRepository }
from './wallets/wallet.repository.js';

const repo =
  new WalletRepository();

const wallet =
  await repo.findById(
    'e4cb0077-33ba-4d58-8f32-fc4d4d1bd066',
  );

console.log(wallet);