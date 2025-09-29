import { Injectable, Logger } from '@nestjs/common';
import { Consumer, Kafka, Producer } from 'kafkajs';

@Injectable()
export class KafkaService {
  private readonly logger = new Logger(KafkaService.name);
  private kafka: Kafka;
  private producer: Producer;
  private consumer: Consumer;
  private userConsumer: Consumer;

  constructor() {
    this.kafka = new Kafka({
      clientId: 'orders-app',
      brokers: ['localhost:9092'],
    });
    this.producer = this.kafka.producer();
    this.consumer = this.kafka.consumer({ groupId: 'orders-group' });

    this.userConsumer = this.kafka.consumer({ groupId: 'user-group' });
  } 

  async onModuleInit() {
    try {
      await this.producer.connect();
      await this.consumer.connect();
      await this.userConsumer.connect();

      await this.consumer.subscribe({ topic: 'order_created' });
      await this.userConsumer.subscribe({ topic: 'user_registered' });

      await this.consumer.run({
        eachMessage: async ({ topic, message }) => {
          try {
            const value = message.value?.toString();

            if (topic === 'order_created') {
              this.logger.log(`Received from ${topic}: ${value}`);
            }
    
          } catch (err) {
            this.logger.error(`Error processing message: ${err.message}`);
          }
        }
      });

      await this.userConsumer.run({
        eachMessage: async ({ topic, message }) => {
          try {
            const value = message.value?.toString();
            if (topic === 'user_registered') {
              this.logger.log(`Received from ${topic}: ${value}`);
            }
          } catch (err) {
            this.logger.error(`Error processing message: ${err.message}`);
          }
        }
      });

      this.logger.log('Kafka connected and consumer running');
    } catch (err) {
      this.logger.error(`Kafka connection error: ${err.message}`);
    }
  }

  async onModuleDestroy() {
    await this.producer.disconnect();
    await this.consumer.disconnect();
    await this.userConsumer.disconnect();
  }

  async sendMessage(topic: string, message: any) {
    try {
      await this.producer.send({
        topic,
        messages: [{ value: JSON.stringify(message) }]
      });
      this.logger.log(`Sent to ${topic}: ${JSON.stringify(message)}`);
    } catch (err) {
      this.logger.error(`Failed to send message: ${err.message}`);
    }
  }
}
