import { Controller, Get } from '@nestjs/common';
import { KafkaService } from './kafka/kafka.service';

@Controller()
export class AppController {
  constructor(private readonly kafkaService: KafkaService) {}

  @Get('send')
  async sendMessage() {
    await this.kafkaService.sendMessage('test-topic', 'Hello from NestJS KafkaJS!');
    return 'Message sent!';
  }
}
