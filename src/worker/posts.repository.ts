// src/user.repository.ts
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class PostsRepository {
  private readonly logger = new Logger(PostsRepository.name);

  create(data: any) {
    this.logger.log(`Creating post with ${JSON.stringify(data)}`);
  }
}
