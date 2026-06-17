import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RatingsController } from './ratings.controller';
import { RatingsService } from './ratings.service';

import { Rating } from './entities/rating.entity';
import { User } from '../users/entities/user.entity';
import { Store } from '../stores/entities/store.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Rating,
      User,
      Store,
    ]),
  ],
  controllers: [RatingsController],
  providers: [RatingsService],
})
export class RatingsModule {}