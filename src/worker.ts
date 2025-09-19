import { NestFactory } from '@nestjs/core';
import { WorkerModule } from './worker/app.module';

async function bootstrap() {
  const app = await NestFactory.create(WorkerModule);
  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();
