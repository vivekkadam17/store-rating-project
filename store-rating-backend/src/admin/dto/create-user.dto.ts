import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  Length,
  Matches,
} from 'class-validator';

import { Role } from '../../users/entities/user.entity';

export class CreateUserDto {
  @IsNotEmpty()
  @Length(20, 60)
  name!: string;

  @IsEmail()
  email!: string;

  @Length(8, 16)
  @Matches(
    /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).+$/,
  )
  password!: string;

  @Length(1, 400)
  address!: string;

  @IsEnum(Role)
  role!: Role;
}