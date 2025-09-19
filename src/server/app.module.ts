import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RunLaterModule } from '../run-later/run-later.module';
import { GlobalRabbitModule } from 'src/rabbitmq/rabbitmq.module';

@Module({
  imports: [
    // RabbitMQ підключення
    GlobalRabbitModule,
    RunLaterModule.forRoot({
      enableConsumer: process.env.ENABLE_CONSUMER === 'true',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
