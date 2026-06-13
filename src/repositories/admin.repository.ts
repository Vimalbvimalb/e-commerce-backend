import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Admin } from '../entities/admin.entity';

@Injectable()
export class AdminRepository {
  constructor(
    @InjectRepository(Admin)
    private readonly repository: Repository<Admin>,
  ) {}

  async createAdmin(data: Partial<Admin>) {
    const admin = this.repository.create(data);

    return this.repository.save(admin);
  }

  async findByEmail(email: string) {
    return this.repository.findOne({
      where: { email },
    });
  }
}
