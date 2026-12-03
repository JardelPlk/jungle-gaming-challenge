import { db } from './database.js';

await db.query(`
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY,

  wallet_id UUID NOT NULL,

  kind VARCHAR(20) NOT NULL,

  status VARCHAR(20) NOT NULL,

  created_at TIMESTAMP DEFAULT NOW()
);
`);

console.log(
  'transactions table ready',
);

await db.end();