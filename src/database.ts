import pg from 'pg';

const { Pool } = pg;

export const db =
  new Pool({
    host: 'localhost',
    port: 5432,
    database: 'jungle',
    user: 'postgres',
    password: 'postgres',
  });