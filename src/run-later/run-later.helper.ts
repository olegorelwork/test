import { Injectable } from '@nestjs/common';
import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import { DeferredTask } from './task.dto';

@Injectable()
export class RunLaterHelper {
  constructor(private readonly amqp: AmqpConnection) {}

  async runLater(fn: (providers: any) => void) {
    let capturedTask: DeferredTask | null = null;

    const providersProxy = new Proxy(
      {},
      {
        get: (_, provider: string) =>
          new Proxy(
            {},
            {
              get: (_, method: string) => {
                return (...args: any[]) => {
                  capturedTask = { provider, method, args, _retry: 0 };
                };
              },
            },
          ),
      },
    );

    fn(providersProxy);

    if (!capturedTask) {
      throw new Error('No task captured in runLater callback');
    }

    await this.amqp.publish('deferred-exchange', 'deferred.run', capturedTask);
  }
}
