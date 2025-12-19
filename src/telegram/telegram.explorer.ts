/* eslint-disable */

import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { DiscoveryService, MetadataScanner, Reflector } from '@nestjs/core';
import { TelegramService } from './telegram.service';
import { TELEGRAM_COMMAND_METADATA } from './telegram-command.decorator';
import { InstanceWrapper } from '@nestjs/core/injector/instance-wrapper';

@Injectable()
export class TelegramExplorer implements OnModuleInit {
  private readonly logger = new Logger(TelegramExplorer.name);

  constructor(
    private readonly discoveryService: DiscoveryService,
    private readonly metadataScanner: MetadataScanner,
    private readonly reflector: Reflector,
    private readonly telegramService: TelegramService,
  ) {}

  onModuleInit() {
    this.explore();
  }

  explore() {
    const providers: InstanceWrapper[] = [
      ...this.discoveryService.getProviders(),
      ...this.discoveryService.getControllers(),
    ];

    providers.forEach((wrapper) => {
      const { instance } = wrapper;
      if (!instance || !Object.getPrototypeOf(instance)) return;

      const methods = this.metadataScanner.getAllMethodNames(
        Object.getPrototypeOf(instance),
      );
      for (const methodName of methods) {
        this.registerHandler(instance, methodName);
      }
    });
  }

  private registerHandler(instance: any, methodName: string) {
    const methodRef = instance[methodName];
    const bot = this.telegramService.getBot();

    const command = this.reflector.get<string>(
      TELEGRAM_COMMAND_METADATA,
      methodRef,
    );
    if (command) {
      bot.onText(new RegExp(`^\/${command}`), (msg) =>
        methodRef.call(instance, msg),
      );
      console.log(command);
      this.logger.debug(`Registered command: /${command}`);
    }
  }
}
