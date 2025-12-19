import { Global, Module } from '@nestjs/common';
import { TelegramConfigService } from './telegram-config.service';

@Global()
@Module({
  providers: [TelegramConfigService],
  exports: [TelegramConfigService],
})
export class TelegramConfigModule {}
