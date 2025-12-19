import { SetMetadata } from '@nestjs/common';

export const TELEGRAM_COMMAND_METADATA = 'telegram:command';

export const TelegramCommand = (command: string) =>
  SetMetadata(TELEGRAM_COMMAND_METADATA, command);
