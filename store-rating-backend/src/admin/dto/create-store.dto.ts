import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  Length,
} from 'class-validator';

export class CreateStoreDto {
  @IsNotEmpty()
  @Length(3, 100)
  name!: string;

  @IsEmail()
  email!: string;

  @Length(1, 400)
  address!: string;

  @IsInt()
  ownerId!: number;
}