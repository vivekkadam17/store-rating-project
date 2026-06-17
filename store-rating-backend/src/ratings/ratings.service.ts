import {
  BadRequestException,
  Injectable,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Rating } from './entities/rating.entity';
import { User } from '../users/entities/user.entity';
import { Store } from '../stores/entities/store.entity';

import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';

@Injectable()
export class RatingsService {
  constructor(
    @InjectRepository(Rating)
    private ratingRepository: Repository<Rating>,

    @InjectRepository(User)
    private userRepository: Repository<User>,

    @InjectRepository(Store)
    private storeRepository: Repository<Store>,
  ) {}

  async createRating(
    createRatingDto: CreateRatingDto,
    userId: number,
  ) {
    const user =
      await this.userRepository.findOne({
        where: { id: userId },
      });

    if (!user) {
      throw new BadRequestException(
        'User not found',
      );
    }

    const store =
      await this.storeRepository.findOne({
        where: {
          id: createRatingDto.storeId,
        },
      });

    if (!store) {
      throw new BadRequestException(
        'Store not found',
      );
    }

    const existingRating =
      await this.ratingRepository.findOne({
        where: {
          user: { id: userId },
          store: {
            id: createRatingDto.storeId,
          },
        },
        relations: [
          'user',
          'store',
        ],
      });

    if (existingRating) {
      throw new BadRequestException(
        'You have already rated this store',
      );
    }

    const rating =
      this.ratingRepository.create({
        rating:
          createRatingDto.rating,
        user,
        store,
      });

    await this.ratingRepository.save(
      rating,
    );

    return {
      message:
        'Rating submitted successfully',
      rating,
    };
  }

  async updateRating(
    ratingId: number,
    updateRatingDto: UpdateRatingDto,
  ) {
    const rating =
      await this.ratingRepository.findOne({
        where: {
          id: ratingId,
        },
      });

    if (!rating) {
      throw new BadRequestException(
        'Rating not found',
      );
    }

    rating.rating =
      updateRatingDto.rating;

    await this.ratingRepository.save(
      rating,
    );

    return {
      message:
        'Rating updated successfully',
      rating,
    };
  }
}