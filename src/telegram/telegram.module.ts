import {
  DynamicModule,
  ForwardReference,
  Global,
  InjectionToken,
  Module,
  OptionalFactoryDependency,
  Type,
} from '@nestjs/common';
import TelegramBot from 'node-telegram-bot-api';
import { TelegramExplorer } from './telegram.explorer';
import { DiscoveryModule } from '@nestjs/core';
import { TelegramService } from './telegram.service';
import { TELEGRAM_OPTIONS } from './telegram.constants';

export interface TelegramModuleOptions {
  token: string;
  options: TelegramBot.ConstructorOptions;
}

@Global()
@Module({})
export class TelegramModule {
  static forRootAsync(options: {
    imports?: (
      | DynamicModule
      | Type<any>
      | Promise<DynamicModule>
      | ForwardReference<any>
    )[];
    inject?: (InjectionToken | OptionalFactoryDependency)[];
    useFactory?: (
      ...args: any[]
    ) => Promise<TelegramModuleOptions> | TelegramModuleOptions;
  }): DynamicModule {
    return {
      module: TelegramModule,
      imports: [DiscoveryModule, ...(options.imports || [])],
      providers: [
        {
          provide: TELEGRAM_OPTIONS,
          useFactory: options.useFactory,
          inject: options.inject || [],
        },
        TelegramService,
        TelegramExplorer,
      ],
      exports: [TelegramService],
    };
  }

  static forRoot(options: TelegramModuleOptions): DynamicModule {
    return {
      module: TelegramModule,
      imports: [DiscoveryModule],
      providers: [
        {
          provide: TELEGRAM_OPTIONS,
          useValue: options,
        },
        TelegramService,
        TelegramExplorer,
      ],
      exports: [TelegramService],
    };
  }
}
