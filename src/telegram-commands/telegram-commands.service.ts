import { Injectable } from '@nestjs/common';
import { TelegramCommand } from 'src/telegram/telegram-command.decorator';

@Injectable()
export class TelegramCommandsService {
  @TelegramCommand('start')
  startCommand(msg: any) {
    console.log(msg);
  }
}
