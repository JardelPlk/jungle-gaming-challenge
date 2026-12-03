import { db } from '../database.js';

export class TransactionRepository {
  async save(
    transaction: {
      id: string;
      walletId: string;
      kind: string;
      status: string;
    },
  ) {
    await db.query(
      `
      INSERT INTO transactions (
        id,
        wallet_id,
        kind,
        status
      )
      VALUES (
        $1,$2,$3,$4
      )
      `,
      [
        transaction.id,
        transaction.walletId,
        transaction.kind,
        transaction.status,
      ],
    );
  }

  async findAll() {
    const result =
      await db.query(`
        SELECT *
        FROM transactions
        ORDER BY created_at DESC
      `);

    return result.rows;
  }

  async findById(
    id: string,
  ) {
    const result =
      await db.query(
        `
        SELECT *
        FROM transactions
        WHERE id = $1
        `,
        [id],
      );

    return result.rows[0];
  }
}