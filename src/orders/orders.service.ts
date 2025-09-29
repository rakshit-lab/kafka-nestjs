import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Orders } from './order.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { KafkaService } from 'src/kafka/kafka.service';

@Injectable()
export class OrdersService {
      constructor(
    @InjectRepository(Orders)
    private readonly orderRepo: Repository<Orders>,
    private readonly kafkaService: KafkaService
  ) {}

    async createOrder(orderData: Partial<Orders>) {
    const order = this.orderRepo.create(orderData);
    const saved = await this.orderRepo.save(order);

      await this.kafkaService.sendMessage('order_created', {
        id: saved.id,
        orderNumber: saved.orderNumber,
        amount: saved.amount
      });

      return saved;
    }

  
}
