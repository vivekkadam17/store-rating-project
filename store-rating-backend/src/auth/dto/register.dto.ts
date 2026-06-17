import {
  IsEmail,
  IsString,
  Length,
  Matches,
} from 'class-validator';

export class RegisterDto {
  @IsString()
  @Length(20, 60)
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @Length(1, 400)
  address!: string;

  @Matches(
    /^(?=.*[A-Z])(?=.*[!@#$%^&*])/,
    {
      message:
        'Password must contain one uppercase letter and one special character',
    },
  )
  @Length(8, 16)
  password!: string;
}