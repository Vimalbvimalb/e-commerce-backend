import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';

import { CartRepository } from '../../repositories/cart.repository';
import { ProductRepository } from '../../repositories/product.repository';
import { CartMapper } from '../../mappers/cart.mapper';
import { CreateCartDto } from '../../dto/cart/create-cart.dto';
import { UpdateCartDto } from '../../dto/cart/update-cart.dto';

@Injectable()
export class CartService {
  constructor(
    private readonly cartRepository: CartRepository,
    private readonly productRepository: ProductRepository,
  ) {}

  async addToCart(userId: string, dto: CreateCartDto) {
    const product = await this.productRepository.findById(dto.productId);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    if (product.stock <= 0) {
      throw new BadRequestException('Product out of stock');
    }

    const quantity = dto.quantity || 1;

    if (quantity > product.stock) {
      throw new BadRequestException(
        `Only ${product.stock} items available in stock`,
      );
    }

    let cartItem = await this.cartRepository.findCartItem(
      userId,
      dto.productId,
    );

    if (cartItem) {
      const newQuantity = cartItem.quantity + quantity;

      if (newQuantity > product.stock) {
        throw new BadRequestException(
          `Only ${product.stock} items available. Current in cart: ${cartItem.quantity}`,
        );
      }

      const updatedItem = await this.cartRepository.updateCartItem(
        cartItem.id,
        { quantity: newQuantity },
      );

      return CartMapper.toResponse(updatedItem!);
    } else {
      cartItem = await this.cartRepository.addToCart({
        userId,
        productId: dto.productId,
        quantity,
      });

      const updatedCartItem = await this.cartRepository.findCartItemById(
        cartItem.id,
      );

      return CartMapper.toResponse(updatedCartItem!);
    }
  }

  async getCart(userId: string) {
    const cartItems = await this.cartRepository.findUserCart(userId);

    return CartMapper.toCartSummary(cartItems);
  }

  async updateCartItemQuantity(
    userId: string,
    cartId: string,
    dto: UpdateCartDto,
  ) {
    const cartItem = await this.cartRepository.findCartItemById(cartId);

    if (!cartItem) {
      throw new NotFoundException('Cart item not found');
    }

    if (cartItem.userId !== userId) {
      throw new ForbiddenException('You can only update your own cart items');
    }

    const product = await this.productRepository.findById(cartItem.productId);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    if (dto.quantity > product.stock) {
      throw new BadRequestException(
        `Only ${product.stock} items available in stock`,
      );
    }

    const updated = await this.cartRepository.updateCartItem(cartId, {
      quantity: dto.quantity,
    });

    return CartMapper.toResponse(updated!);
  }

  async removeFromCart(userId: string, cartId: string) {
    const cartItem = await this.cartRepository.findCartItemById(cartId);

    if (!cartItem) {
      throw new NotFoundException('Cart item not found');
    }

    if (cartItem.userId !== userId) {
      throw new ForbiddenException('You can only remove your own cart items');
    }

    return this.cartRepository.removeFromCart(cartId);
  }

  async clearCart(userId: string) {
    return this.cartRepository.clearUserCart(userId);
  }

  async getCartCount(userId: string) {
    return this.cartRepository.getUserCartCount(userId);
  }
}
