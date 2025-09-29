import { Injectable } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Injectable()
export class AppService {
  

  @MessagePattern('test-topic')
  consumeMessage(@Payload() message: any) {
    console.log('Received from Kafka:', message.value.toString());
    return { status: 'ok' };
  }
  
}

