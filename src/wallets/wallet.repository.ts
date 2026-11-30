import { db } from '../database.js';

export class WalletRepository {
  async save(
    wallet: {
      id: string;
      playerId: string;
      balance: string;
      currency: string;
      version: number;
    },
  ) {
    await db.query(
      `
      INSERT INTO wallets (
        id,
        player_id,
        balance,
        currency,
        version
      )
      VALUES (
        $1,$2,$3,$4,$5
      )
      `,
      [
        wallet.id,
        wallet.playerId,
        wallet.balance,
        wallet.currency,
        wallet.version,
      ],
    );
  }

  async findById(
    id: string,
    ) {
    const result =
        await db.query(
        `
        SELECT *
        FROM wallets
        WHERE id = $1
        `,
        [id],
        );

    return result.rows[0];
    }

}