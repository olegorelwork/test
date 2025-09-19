// run-later.module.ts
import { Module, DynamicModule, Provider } from '@nestjs/common';
import { RunLaterHelper } from './run-later.helper';
import { RunLaterConsumer } from './run-later.consumer';

@Module({})
export class RunLaterModule {
  static forRoot(options: { enableConsumer?: boolean } = {}): DynamicModule {
    const providers: Provider[] = [RunLaterHelper];

    if (options.enableConsumer) {
      providers.push(RunLaterConsumer);
    }

    return {
      module: RunLaterModule,
      providers,
      exports: [RunLaterHelper],
    };
  }
}
