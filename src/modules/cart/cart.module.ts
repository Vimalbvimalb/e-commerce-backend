import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { Cart } from '../../entities/cart.entity';
import { Product } from '../../entities/product.entity';

import { CartController } from './cart.controller';
import { CartService } from './cart.service';
import { CartRepository } from '../../repositories/cart.repository';
import { ProductRepository } from '../../repositories/product.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Cart, Product])],
  controllers: [CartController],
  providers: [CartService, CartRepository, ProductRepository],
  exports: [CartService],
})
export class CartModule {}
