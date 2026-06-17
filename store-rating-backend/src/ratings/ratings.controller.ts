import {
  Body,
  Controller,
  Post,
  Put,
  Param,
} from '@nestjs/common';

import { RatingsService } from './ratings.service';

import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';

@Controller('ratings')
export class RatingsController {
  constructor(
    private readonly ratingsService: RatingsService,
  ) {}

  @Post()
  async createRating(
    @Body()
    createRatingDto: CreateRatingDto,
  ) {
    return this.ratingsService.createRating(
      createRatingDto,
      1,
    );
  }

  @Put(':id')
  async updateRating(
    @Param('id')
    id: string,

    @Body()
    updateRatingDto: UpdateRatingDto,
  ) {
    return this.ratingsService.updateRating(
      Number(id),
      updateRatingDto,
    );
  }
}