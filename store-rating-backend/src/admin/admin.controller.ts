import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';

import { CreateStoreDto } from './dto/create-store.dto';

import { AdminService } from './admin.service';

import { JwtAuthGuard } from '../common/guards/jwt-auth/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

import { CreateUserDto } from './dto/create-user.dto';

@Controller('admin')
export class AdminController {
  constructor(
    private readonly adminService: AdminService,
  ) {}

  @Get('dashboard')
  @UseGuards(
    JwtAuthGuard,
    RolesGuard,
  )
  @Roles('ADMIN')
  async dashboard() {
    return this.adminService.getDashboard();
  }

  @Post('stores')
@UseGuards(
  JwtAuthGuard,
  RolesGuard,
)
@Roles('ADMIN')
async createStore(
  @Body()
  createStoreDto: CreateStoreDto,
) {
  return this.adminService.createStore(
    createStoreDto,
  );
}

  @Post('users')
  @UseGuards(
    JwtAuthGuard,
    RolesGuard,
  )
  @Roles('ADMIN')
  async createUser(
    @Body()
    createUserDto: CreateUserDto,
  ) {
    return this.adminService.createUser(
      createUserDto,
    );
  }
}