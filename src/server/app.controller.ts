import { Controller, Post, Param, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('/user/:id')
  async scheduleUpdateUser(
    @Param('id') id: number,
    @Body() body: { name: string },
  ): Promise<{ success: boolean }> {
    const data = await this.appService.scheduleUserUpdate(id, body.name);
    return data;
  }

  @Post('/post')
  async scheduleCreatePost(
    @Param('id') id: number,
    @Body() body: { title: string; message: string },
  ): Promise<{ success: boolean }> {
    const data = await this.appService.scheduleCreatePost(
      body.title,
      body.message,
    );
    return data;
  }
}
