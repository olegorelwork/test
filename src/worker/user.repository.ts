// src/user.repository.ts
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class UserRepository {
  private readonly logger = new Logger(UserRepository.name);

  update(id: number, data: any) {
    this.logger.log(`Updating user ${id} with ${JSON.stringify(data)}`);
  }
}
