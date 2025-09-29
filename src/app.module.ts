import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersModule } from './orders/orders.module';
import { KafkaService } from './kafka/kafka.service';
import { KafkaModule } from './kafka/kafka.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
      TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'admin',
      database: 'nest-kafka-db',
      autoLoadEntities: true,
      synchronize: true
    }),
    OrdersModule,
    KafkaModule,
    UsersModule
  ],
  controllers: [AppController],
  providers: [AppService, KafkaService]
})
export class AppModule {}
