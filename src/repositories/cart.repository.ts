import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Cart } from '../entities/cart.entity';

@Injectable()
export class CartRepository {
  constructor(
    @InjectRepository(Cart)
    private readonly repository: Repository<Cart>,
  ) {}

  async addToCart(data: Partial<Cart>): Promise<Cart> {
    const cartItem = this.repository.create(data);

    return this.repository.save(cartItem);
  }

  async findCartItemById(id: string): Promise<Cart | null> {
    return this.repository.findOne({
      where: { id },
      relations: ['user', 'product'],
    });
  }

  async findUserCart(userId: string): Promise<Cart[]> {
    return this.repository.find({
      where: { userId },
      relations: ['product', 'product.vendor'],
    });
  }

  async findCartItem(userId: string, productId: string): Promise<Cart | null> {
    return this.repository.findOne({
      where: { userId, productId },
      relations: ['product'],
    });
  }

  async updateCartItem(id: string, data: Partial<Cart>): Promise<Cart | null> {
    await this.repository.update(id, data);

    return this.findCartItemById(id);
  }

  async removeFromCart(id: string): Promise<boolean> {
    const result = await this.repository.delete(id);

    return result.affected ? result.affected > 0 : false;
  }

  async clearUserCart(userId: string): Promise<boolean> {
    const result = await this.repository.delete({
      userId,
    });

    return result.affected ? result.affected > 0 : false;
  }

  async getUserCartCount(userId: string): Promise<number> {
    return this.repository.countBy({ userId });
  }
}
