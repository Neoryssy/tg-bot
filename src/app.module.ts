import { Module } from '@nestjs/common';
import { TelegramModule } from './telegram/telegram.module';
import { TelegramCommandsModule } from './telegram-commands/telegram-commands.module';
import { ConfigModule } from '@nestjs/config';
import { TelegramConfigModule } from './config/telegram-config/telegram-config.module';
import { TelegramConfigService } from './config/telegram-config/telegram-config.service';

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: 'src/env/.env', isGlobal: true }),
    TelegramConfigModule,
    TelegramModule.forRootAsync({
      imports: [TelegramConfigModule],
      inject: [TelegramConfigService],
      useFactory: (config: TelegramConfigService) => ({
        token: config.token,
        options: {
          polling: true,
        },
      }),
    }),
    TelegramCommandsModule,
  ],
  providers: [],
})
export class AppModule {}
