import { Global, Module } from '@nestjs/common';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';

@Global()
@Module({
  imports: [
    RabbitMQModule.forRoot({
      exchanges: [{ name: 'deferred-exchange', type: 'topic' }],
      uri: process.env.RABBITMQ_URI || 'amqp://guest:guest@rabbitmq:5672',
      connectionInitOptions: { wait: true },
    }),
  ],
  exports: [RabbitMQModule],
})
export class GlobalRabbitModule {}
