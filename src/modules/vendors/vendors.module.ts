import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { Vendor } from '../../entities/vendor.entity';

import { VendorController } from './vendor.controller';

import { VendorService } from './vendor.service';

import { VendorRepository } from '../../repositories/vendor.repository';

import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Vendor]), AuthModule],

  controllers: [VendorController],

  providers: [VendorService, VendorRepository],
})
export class VendorsModule {}
