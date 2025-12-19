import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import TelegramBot from 'node-telegram-bot-api';
import { type TelegramModuleOptions } from './telegram.module';
import { TELEGRAM_OPTIONS } from './telegram.constants';

@Injectable()
export class TelegramService implements OnModuleInit {
  private bot: TelegramBot;

  constructor(
    @Inject(TELEGRAM_OPTIONS) private readonly options: TelegramModuleOptions,
  ) {}

  onModuleInit() {
    this.bot = new TelegramBot(this.options.token, this.options.options);
  }

  getBot() {
    return this.bot;
  }

  async sendMessage(
    chatId: number,
    message: string,
    options?: TelegramBot.SendMessageOptions,
  ) {
    await this.bot.sendMessage(chatId, message, options);
  }
}
