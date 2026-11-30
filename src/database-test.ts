import { db } from './database.js';

const result =
  await db.query(
    'SELECT NOW()',
  );

console.log(
  result.rows,
);

await db.end();