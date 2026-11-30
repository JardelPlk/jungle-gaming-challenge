import { db } from './database.js';

await db.query(`
CREATE TABLE IF NOT EXISTS wallets (
    id UUID PRIMARY KEY,
    player_id VARCHAR(255) NOT NULL,
    balance NUMERIC(20,2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    version INTEGER NOT NULL
);
`);

console.log(
  'wallets table ready',
);

await db.end();
