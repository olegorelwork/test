import { Module } from '@nestjs/common';
import { RunLaterModule } from '../run-later/run-later.module';
import { UserRepository } from './user.repository';
import { GlobalRabbitModule } from 'src/rabbitmq/rabbitmq.module';
import { PostsRepository } from './posts.repository';

@Module({
  imports: [
    GlobalRabbitModule,
    RunLaterModule.forRoot({
      enableConsumer: process.env.ENABLE_CONSUMER === 'true',
    }),
  ],
  controllers: [],
  providers: [UserRepository, PostsRepository],
})
export class WorkerModule {}
