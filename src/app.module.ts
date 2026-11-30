import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { WalletsModule } from './wallets/wallets.module.js';
import { WageringModule } from './wagering/wagering.module.js';

@Module({
  imports: [WalletsModule, WageringModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
