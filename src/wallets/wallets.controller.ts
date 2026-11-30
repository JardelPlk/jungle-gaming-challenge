import {
  Body,
  Controller,
  Get,
  Post,
} from '@nestjs/common';

import { CreateWalletDto } from './create-wallet.dto.js';

import { Wallet } from '../domain/wallet/wallet.js';
import { Money } from '../domain/money/money.js';

@Controller('wallets')
export class WalletsController {
  @Get()
  findAll() {
    return {
      message: 'Wallets route funcionando',
    };
  }

  @Post()
  create(
    @Body() dto: CreateWalletDto,
  ) {
    const wallet = Wallet.open(
      crypto.randomUUID(),
      dto.playerId,
      Money.from(
        dto.initialBalance.amount,
        dto.initialBalance.currency,
      ),
    );

    return {
      id: wallet.id,
      playerId: wallet.playerId,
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
