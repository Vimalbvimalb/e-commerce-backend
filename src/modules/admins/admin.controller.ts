import { Body, Controller, Post } from '@nestjs/common';

import { AdminService } from './admin.service';

import { CreateAdminDto } from '../../dto/admin/create-admin.dto';

import { LoginDto } from '../../dto/auth/login.dto';

@Controller('admins')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('register')
  register(@Body() dto: CreateAdminDto) {
    return this.adminService.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.adminService.login(dto);
  }
}
