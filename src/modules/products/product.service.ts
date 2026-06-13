import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';

import { ProductRepository } from '../../repositories/product.repository';
import { VendorRepository } from '../../repositories/vendor.repository';
import { ProductMapper } from '../../mappers/product.mapper';
import { CreateProductDto } from '../../dto/product/create-product.dto';
import { UpdateProductDto } from '../../dto/product/update-product.dto';
import { SearchProductDto } from '../../dto/product/search-product.dto';

@Injectable()
export class ProductService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly vendorRepository: VendorRepository,
  ) {}

  async createProduct(vendorId: string, dto: CreateProductDto) {
    const vendor = await this.vendorRepository.findById(vendorId);

    if (!vendor) {
      throw new NotFoundException('Vendor not found');
    }

    const product = await this.productRepository.createProduct({
      ...dto,
      vendorId,
    });

    return ProductMapper.toResponse(product);
  }

  async getProductById(id: string) {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return ProductMapper.toResponse(product);
  }

  async getAllProducts() {
    const products = await this.productRepository.findAll();

    return ProductMapper.toResponseList(products);
  }

  async getProductsByVendor(vendorId: string) {
    const vendor = await this.vendorRepository.findById(vendorId);

    if (!vendor) {
      throw new NotFoundException('Vendor not found');
    }

    const products = await this.productRepository.findByVendorId(vendorId);

    return ProductMapper.toResponseList(products);
  }

  async searchProducts(dto: SearchProductDto) {
    const result = await this.productRepository.searchProducts(
      dto.searchTerm,
      dto.category,
      dto.page || 1,
      dto.limit || 10,
    );

    return {
      data: ProductMapper.toResponseList(result.data),
      pagination: {
        total: result.total,
        page: result.page,
        limit: dto.limit || 10,
        totalPages: result.totalPages,
      },
    };
  }

  async updateProduct(id: string, vendorId: string, dto: UpdateProductDto) {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    if (product.vendorId !== vendorId) {
      throw new ForbiddenException('You can only update your own products');
    }

    const updated = await this.productRepository.updateProduct(id, dto);

    return ProductMapper.toResponse(updated!);
  }

  async deleteProduct(id: string, vendorId: string): Promise<boolean> {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    if (product.vendorId !== vendorId) {
      throw new ForbiddenException('You can only delete your own products');
    }

    return this.productRepository.deleteProduct(id);
  }
}
