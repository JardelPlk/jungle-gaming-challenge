import {
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';

import { CreateWalletDto } from './create-wallet.dto.js';

import { Wallet } from '../domain/wallet/wallet.js';
import { Money } from '../domain/money/money.js';

import { WalletRepository } from './wallet.repository.js';

@Controller('wallets')
export class WalletsController {
  private readonly repository =
    new WalletRepository();

  @Get()
    async findAll() {
      return await this
        .repository
        .findAll();
    }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
  ) {
    const wallet =
      await this.repository
        .findById(id);

    if (!wallet) {
      return {
        message:
          'Wallet not found',
      };
    }

    return wallet;
  }

  @Post()
  async create(
    @Body()
    dto: CreateWalletDto,
  ) {
    const wallet =
      Wallet.open(
        crypto.randomUUID(),
        dto.playerId,
        Money.from(
          dto.initialBalance
            .amount,
          dto.initialBalance
            .currency,
        ),
      );

    await this.repository
      .save({
        id:
          wallet.id,

        playerId:
          wallet.playerId,

        balance:
          wallet
            .getBalance()
            .toString(),

        currency:
          wallet.currency,

        version:
          wallet.getVersion(),
      });

    return {
      id:
        wallet.id,

      playerId:
        wallet.playerId,

      balance: {
        amount:
          wallet
            .getBalance()
            .toString(),

        currency:
          wallet.currency,
      },

      version:
        wallet.getVersion(),
    };
  }
}