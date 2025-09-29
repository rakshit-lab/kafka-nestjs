import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from './users.entity';
import { Repository } from 'typeorm';
import { KafkaService } from 'src/kafka/kafka.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly userRepo: Repository<Users>,
    private readonly kafkaService: KafkaService
  ) {}

  async register(userData: Partial<Users>) {
    try {
      if (userData.password) {
        userData.password = await bcrypt.hash(userData.password, 10);
      }

      const user = this.userRepo.create(userData);
      const saved = await this.userRepo.save(user);

      await this.kafkaService.sendMessage('user_registered', {
        id: saved.id,
        name: saved.name,
        email: saved.email
      });

      return saved;
    } catch (error) {
        if (error.code === '23505') {
        throw new BadRequestException('Email already exists');
        }
        throw new InternalServerErrorException('Registration failed');
    }
  }
}
