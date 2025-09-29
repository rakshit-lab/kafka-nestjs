import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Orders {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  orderNumber: string;

  @Column()
  description: string;

  @Column()
  amount: number;
}
