// vendor.controller.ts

import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';

import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

import { VendorService } from './vendor.service';

import { CreateVendorDto } from '../../dto/vendor/create-vendor.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Vendors')
@Controller('vendors')
export class VendorController {
  constructor(private readonly vendorService: VendorService) {}

  @Post('login')
  async login(@Body() dto: any) {
    return this.vendorService.login(dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateVendorDto) {
    return this.vendorService.createVendor(dto);
  }

  @Get()
  findAll() {
    return this.vendorService.getAll();
  }
}
