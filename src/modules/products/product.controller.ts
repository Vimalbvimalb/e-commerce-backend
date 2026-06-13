// product.controller.ts

import {
  Body,
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Param,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiBody,
  ApiQuery,
} from '@nestjs/swagger';

import { ProductService } from './product.service';

import { CreateProductDto } from '../../dto/product/create-product.dto';

import { UpdateProductDto } from '../../dto/product/update-product.dto';

import { SearchProductDto } from '../../dto/product/search-product.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { RolesGuard } from '../../common/guards/roles.guard';

import { Roles } from '../../common/decorators/roles.decorator';

import { Role } from '../../common/enums/role.enum';

@ApiTags('Products')
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.VENDOR)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create a new product (VENDOR only)',
  })
  @ApiBody({
    type: CreateProductDto,
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Product created successfully',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'Only vendors can create products',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Vendor not found',
  })
  async create(@Body() dto: CreateProductDto) {
    return this.productService.createProduct(dto.vendorId, dto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get all products',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Products retrieved successfully',
  })
  async findAll() {
    return this.productService.getAllProducts();
  }

  @Get('search')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Search products by name or category',
  })
  @ApiQuery({
    name: 'searchTerm',
    required: false,
    description: 'Search term for product name or description',
  })
  @ApiQuery({
    name: 'category',
    required: false,
    description: 'Filter by category',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Items per page (default: 10)',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Products found successfully',
  })
  async searchProducts(
    @Query('searchTerm') searchTerm?: string,
    @Query('category') category?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    const dto: SearchProductDto = {
      searchTerm,
      category,
      page,
      limit,
    };

    return this.productService.searchProducts(dto);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get product by ID',
  })
  @ApiParam({
    name: 'id',
    description: 'Product UUID',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Product retrieved successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Product not found',
  })
  async findById(@Param('id') id: string) {
    return this.productService.getProductById(id);
  }

  @Get('vendor/:vendorId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get products by vendor',
  })
  @ApiParam({
    name: 'vendorId',
    description: 'Vendor UUID',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Vendor products retrieved successfully',
  })
  async findByVendor(
    @Param('vendorId')
    vendorId: string,
  ) {
    return this.productService.getProductsByVendor(vendorId);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.VENDOR)
  @Put(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Update product (VENDOR only)',
  })
  @ApiParam({
    name: 'id',
    description: 'Product UUID',
  })
  @ApiBody({
    type: UpdateProductDto,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Product updated successfully',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'Only vendors can update products',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Product not found',
  })
  async update(
    @Param('id') id: string,

    @Body() dto: UpdateProductDto,
  ) {
    return this.productService.updateProduct(id, dto.vendorId, dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.VENDOR)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Delete product (VENDOR only)',
  })
  @ApiParam({
    name: 'id',
    description: 'Product UUID',
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Product deleted successfully',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'Only vendors can delete products',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Product not found',
  })
  async delete(
    @Param('id') id: string,

    @Body('vendorId')
    vendorId: string,
  ) {
    await this.productService.deleteProduct(id, vendorId);
  }
}
