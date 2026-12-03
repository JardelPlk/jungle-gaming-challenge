import {
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';

import { CreateTransactionDto } from './create-transaction.dto.js';

import { Wallet } from '../domain/wallet/wallet.js';
import { Money } from '../domain/money/money.js';

import { ProcessBet } from '../application/process-bet.js';
import { ProcessWin } from '../application/process-win.js';

import {
  WagerTransaction,
  WagerTransactionKind,
} from '../domain/transaction/wager-transaction.js';

import { WalletRepository }
from '../wallets/wallet.repository.js';

import { TransactionRepository }
from './transaction.repository.js';

@Controller('wagering')
export class WageringController {
  private readonly walletRepository =
    new WalletRepository();

  private readonly transactionRepository =
    new TransactionRepository();

  @Get('transactions')
    async findAll() {
      return await this
        .transactionRepository
        .findAll();
    }

  @Get('transactions/:id')
    async findOne(
      @Param('id') id: string,
    ) {
      return await this
        .transactionRepository
        .findById(id);
    }

  @Post('transactions')
  async create(
    @Body()
    dto: CreateTransactionDto,
  ) {
    const walletDb =
      await this.walletRepository
        .findById(
          dto.walletId,
        );

    if (!walletDb) {
      return {
        message:
          'Wallet not found',
      };
    }

    const wallet =
      Wallet.rehydrate(
        walletDb.id,
        walletDb.player_id,
        Money.from(
          walletDb.balance,
          walletDb.currency,
        ),
        walletDb.version,
      );

    let transaction;

    if (dto.kind === 'WIN') {
      const useCase =
        new ProcessWin();

      transaction =
        useCase.execute(
          wallet,
          Money.from(
            dto.money.amount,
            dto.money.currency,
          ),
        );
    }
    else if (
      dto.kind === 'LOSS'
    ) {
      transaction =
        new WagerTransaction(
          crypto.randomUUID(),
          wallet.id,
          WagerTransactionKind.LOSS,
        );

      transaction.process();
    }
    else {
      const useCase =
        new ProcessBet();

      transaction =
        useCase.execute(
          wallet,
          Money.from(
            dto.money.amount,
            dto.money.currency,
          ),
        );
    }

    await this.walletRepository
      .update({
        id:
          wallet.id,

        balance:
          wallet
            .getBalance()
            .toString(),

        version:
          wallet.getVersion(),
      });

    await this.transactionRepository
      .save({
        id:
          transaction.id,

        walletId:
          wallet.id,

        kind:
          dto.kind,

        status:
          transaction
            .getStatus(),
      });

    return {
      transactionId:
        transaction.id,

      status:
        transaction.getStatus(),

      balance: {
        amount:
          wallet
            .getBalance()
            .toString(),

        currency:
          wallet.currency,
      },
    };
  }
}