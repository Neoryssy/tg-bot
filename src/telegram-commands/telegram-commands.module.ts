import { Module } from '@nestjs/common';
import { TelegramCommandsService } from './telegram-commands.service';

@Module({
  providers: [TelegramCommandsService],
  exports: [TelegramCommandsService],
})
export class TelegramCommandsModule {}
