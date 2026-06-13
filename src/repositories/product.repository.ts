import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository, Like } from 'typeorm';

import { Product } from '../entities/product.entity';

@Injectable()
export class ProductRepository {
  constructor(
    @InjectRepository(Product)
    private readonly repository: Repository<Product>,
  ) {}

  async createProduct(data: Partial<Product>): Promise<Product> {
    const product = this.repository.create(data);

    return this.repository.save(product);
  }

  async findById(id: string): Promise<Product | null> {
    return this.repository.findOne({
      where: { id },
      relations: ['vendor'],
    });
  }

  async findAll(): Promise<Product[]> {
    return this.repository.find({
      relations: ['vendor'],
    });
  }

  async findByVendorId(vendorId: string): Promise<Product[]> {
    return this.repository.find({
      where: { vendorId },
      relations: ['vendor'],
    });
  }

  async searchProducts(
    searchTerm?: string,
    category?: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    data: Product[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const query = this.repository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.vendor', 'vendor');

    if (searchTerm) {
      query.where(
        'product.name ILIKE :searchTerm OR product.description ILIKE :searchTerm',
        { searchTerm: `%${searchTerm}%` },
      );
    }

    if (category) {
      if (searchTerm) {
        query.andWhere('product.category ILIKE :category', {
          category: `%${category}%`,
        });
      } else {
        query.where('product.category ILIKE :category', {
          category: `%${category}%`,
        });
      }
    }

    const total = await query.getCount();

    const skip = (page - 1) * limit;

    const data = await query
      .orderBy('product.createdAt', 'DESC')
      .skip(skip)
      .take(limit)
      .getMany();

    const totalPages = Math.ceil(total / limit);

    return { data, total, page, totalPages };
  }

  async updateProduct(
    id: string,
    data: Partial<Product>,
  ): Promise<Product | null> {
    await this.repository.update(id, data);

    return this.findById(id);
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = await this.repository.delete(id);

    return result.affected ? result.affected > 0 : false;
  }
}
