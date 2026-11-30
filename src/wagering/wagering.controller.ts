import {
  Body,
  Controller,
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

@Controller('wagering')
export class WageringController {
    @Post('transactions')
    create(
    @Body()
    dto: CreateTransactionDto,
    ) {
    const wallet = Wallet.open(
        dto.walletId,
        'player-1',
        Money.from(
        '100.00',
        'BRL',
        ),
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