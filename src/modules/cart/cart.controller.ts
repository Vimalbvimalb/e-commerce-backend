import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Request,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

import { CartService } from './cart.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../../common/enums/role.enum';
import { CreateCartDto } from '../../dto/cart/create-cart.dto';
import { UpdateCartDto } from '../../dto/cart/update-cart.dto';

@ApiTags('Cart')
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.CUSTOMER)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Add product to cart (CUSTOMER only)',
  })
  @ApiBody({
    type: CreateCartDto,
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Product added to cart',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'Only customers can add to cart',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Product not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Product out of stock',
  })
  async addToCart(@Request() req: any, @Body() dto: CreateCartDto) {
    return this.cartService.addToCart(req.user.sub, dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.CUSTOMER)
  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get user cart (CUSTOMER only)',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Cart retrieved successfully',
  })
  async getCart(@Request() req: any) {
    return this.cartService.getCart(req.user.sub);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.CUSTOMER)
  @Put(':cartId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Update cart item quantity (CUSTOMER only)',
  })
  @ApiParam({
    name: 'cartId',
    description: 'Cart item ID',
  })
  @ApiBody({
    type: UpdateCartDto,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Cart item updated',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'You can only update your own cart items',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Cart item not found',
  })
  async updateCartItem(
    @Request() req: any,
    @Param('cartId') cartId: string,
    @Body() dto: UpdateCartDto,
  ) {
    return this.cartService.updateCartItemQuantity(req.user.sub, cartId, dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.CUSTOMER)
  @Delete(':cartId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Remove item from cart (CUSTOMER only)',
  })
  @ApiParam({
    name: 'cartId',
    description: 'Cart item ID',
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Item removed from cart',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'You can only remove your own cart items',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Cart item not found',
  })
  async removeFromCart(@Request() req: any, @Param('cartId') cartId: string) {
    await this.cartService.removeFromCart(req.user.sub, cartId);
  }
}
