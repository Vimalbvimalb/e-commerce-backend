import { Injectable, BadRequestException } from '@nestjs/common';

import { VendorRepository } from '../../repositories/vendor.repository';

import { AuthService } from '../auth/auth.service';

@Injectable()
export class VendorService {
  constructor(
    private readonly vendorRepository: VendorRepository,

    private readonly authService: AuthService,
  ) {}

  async createVendor(dto: any) {
    const hashedPassword = await this.authService.hashPassword(dto.password);

    return this.vendorRepository.createVendor({
      ...dto,

      password: hashedPassword,
    });
  }

  async getAll() {
    return this.vendorRepository.findAll();
  }

  async login(dto: { email: string; password: string }) {
    const vendor = await this.vendorRepository.findByEmail(dto.email);

    if (!vendor) {
      throw new BadRequestException('Invalid credentials');
    }

    const valid = await this.authService.comparePassword(
      dto.password,
      vendor.password,
    );

    if (!valid) {
      throw new BadRequestException('Invalid credentials');
    }

    return this.authService.generateTokens({
      sub: vendor.id,
      role: vendor.role,
    });
  }
}
