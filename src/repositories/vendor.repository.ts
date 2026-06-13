import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Vendor } from '../entities/vendor.entity';

@Injectable()
export class VendorRepository {
  constructor(
    @InjectRepository(Vendor)
    private readonly repository: Repository<Vendor>,
  ) {}

  async createVendor(data: Partial<Vendor>) {
    const vendor = this.repository.create(data);

    return this.repository.save(vendor);
  }

  async findByEmail(email: string) {
    return this.repository.findOne({
      where: { email },
    });
  }

  async findById(id: string) {
    return this.repository.findOne({
      where: { id },
    });
  }

  async findAll() {
    return this.repository.find();
  }
}
