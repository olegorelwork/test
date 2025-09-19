import { Injectable } from '@nestjs/common';
import { RunLaterHelper } from '../run-later/run-later.helper';

@Injectable()
export class AppService {
  constructor(private readonly runLaterHelper: RunLaterHelper) {}

  async scheduleUserUpdate(
    id: number,
    name: string,
  ): Promise<{ success: boolean }> {
    await this.runLaterHelper.runLater((p) => {
      p.UserRepository.update(id, { name });
    });

    return { success: true };
  }

  async scheduleCreatePost(
    title: string,
    message: string,
  ): Promise<{ success: boolean }> {
    await this.runLaterHelper.runLater((p) => {
      p.PostsRepository.create({ title, message });
    });

    return { success: true };
  }
}
