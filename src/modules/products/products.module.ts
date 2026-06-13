import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { Product } from '../../entities/product.entity';
import { ProductRepository } from '../../repositories/product.repository';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { VendorRepository } from '../../repositories/vendor.repository';
import { Vendor } from '../../entities/vendor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Product, Vendor])],
  providers: [ProductService, ProductRepository, VendorRepository],
  controllers: [ProductController],
  exports: [ProductService, ProductRepository],
})
export class ProductsModule {}
