import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async create(@Body() body: { orderNumber: string; description: string; amount: number }) {
    return this.ordersService.createOrder(body);
  }

}
