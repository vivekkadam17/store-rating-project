import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';

import { CreateStoreDto } from './dto/create-store.dto';
import { Role } from '../users/entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import * as bcrypt from 'bcrypt';

import { User } from '../users/entities/user.entity';
import { Store } from '../stores/entities/store.entity';
import { Rating } from '../ratings/entities/rating.entity';

import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class AdminService {
    async createStore(
  createStoreDto: CreateStoreDto,
) {
  const owner =
    await this.userRepository.findOne({
      where: {
        id: createStoreDto.ownerId,
      },
    });

  if (!owner) {
    throw new BadRequestException(
      'Store owner not found',
    );
  }

  if (
    owner.role !==
    Role.STORE_OWNER
  ) {
    throw new BadRequestException(
      'User is not a store owner',
    );
  }

  const store =
    this.storeRepository.create({
      name: createStoreDto.name,
      email: createStoreDto.email,
      address: createStoreDto.address,
      owner,
    });

  await this.storeRepository.save(
    store,
  );

  return {
    message:
      'Store created successfully',
    store,
  };
}



  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,

    @InjectRepository(Store)
    private storeRepository: Repository<Store>,

    @InjectRepository(Rating)
    private ratingRepository: Repository<Rating>,
  ) {}

  async getDashboard() {
    const totalUsers =
      await this.userRepository.count();

    const totalStores =
      await this.storeRepository.count();

    const totalRatings =
      await this.ratingRepository.count();

    return {
      totalUsers,
      totalStores,
      totalRatings,
    };
  }

  async createUser(
    createUserDto: CreateUserDto,
  ) {
    const existingUser =
      await this.userRepository.findOne({
        where: {
          email: createUserDto.email,
        },
      });

    if (existingUser) {
      throw new BadRequestException(
        'Email already exists',
      );
    }

    const hashedPassword =
      await bcrypt.hash(
        createUserDto.password,
        10,
      );

    const user =
      this.userRepository.create({
        ...createUserDto,
        password: hashedPassword,
      });

    await this.userRepository.save(
      user,
    );

    return {
      message:
        'User created successfully',
      user,
    };
  }
}