import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TelegramConfigService {
  constructor(private readonly configService: ConfigService) {}

  get token(): string {
    return this.configService.get<string>('TELEGRAM_TOKEN') || '';
  }
}
