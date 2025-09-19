// src/run-later/run-later.consumer.ts
import { Injectable, Logger } from '@nestjs/common';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { ModuleRef } from '@nestjs/core';
import type { DeferredTask } from './task.dto';

type AnyProvider = Record<string, (...args: any[]) => any>;

@Injectable()
export class RunLaterConsumer {
  private readonly logger = new Logger(RunLaterConsumer.name);
  private readonly maxRetries = 5;

  constructor(private readonly moduleRef: ModuleRef) {}

  @RabbitSubscribe({
    exchange: 'deferred-exchange',
    routingKey: 'deferred.run',
    queue: 'deferred.run.queue',
  })
  async handleTask(task: DeferredTask) {
    try {
      this.logger.log(`Executing deferred task: ${JSON.stringify(task)}`);

      // 🔹 Resolve provider dynamically by string
      const providerToken = this.findProviderByName(task.provider);
      if (!providerToken) {
        this.logger.log(
          `Provider ${task.provider} not found in Nest container`,
        );
        return;
      }

      const providerInstance = this.moduleRef.get<AnyProvider>(providerToken, {
        strict: false,
      });
      const method = providerInstance[task.method];

      if (typeof method !== 'function') {
        this.logger.log(`Method ${task.method} not found on ${task.provider}`);
        return;
      }

      await method.apply(providerInstance, task.args);
    } catch (err) {
      this.logger.error(`Task failed: ${err.message}`);

      if (task._retry < this.maxRetries) {
        task._retry += 1;
        this.logger.warn(`Retrying task ${task._retry}/${this.maxRetries}`);

        // Re-publish the task with incremented retry count
        await this.moduleRef
          .get('AmqpConnection', { strict: false })
          .publish('deferred-exchange', 'deferred.run', task);
      } else {
        this.logger.error(
          `Task reached max retries (${this.maxRetries}) and will not be retried.`,
        );
      }
    }
  }

  private findProviderByName(name: string) {
    // Search through Nest internal providers
    const modules = this.moduleRef['container'].getModules().values();
    for (const module of modules) {
      for (const [providerToken] of module.providers) {
        if (providerToken && providerToken['name'] === name) {
          return providerToken;
        }
      }
    }
    return null;
  }
}
