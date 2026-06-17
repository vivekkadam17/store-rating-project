import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';

import { User } from '../../users/entities/user.entity';
import { Rating } from '../../ratings/entities/rating.entity';


@Entity('stores')
export class Store {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({
    unique: true,
  })
  email!: string;

  @Column({
    length: 400,
  })
  address!: string;

  @ManyToOne(() => User)
  owner!: User;

  @OneToMany(
    () => Rating,
    (rating) => rating.store,
  )
  ratings!: Rating[];
}