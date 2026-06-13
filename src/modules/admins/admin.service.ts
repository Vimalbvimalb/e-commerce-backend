import { Injectable, UnauthorizedException } from '@nestjs/common';

import { AuthService } from '../auth/auth.service';

import { AdminRepository } from '../../repositories/admin.repository';

@Injectable()
export class AdminService {
  constructor(
    private readonly authService: AuthService,

    private readonly adminRepository: AdminRepository,
  ) {}

  async register(dto: any) {
    const existing = await this.adminRepository.findByEmail(dto.email);

    if (existing) {
      throw new UnauthorizedException('Email already exists');
    }

    const hashedPassword = await this.authService.hashPassword(dto.password);

    return this.adminRepository.createAdmin({
      ...dto,

      password: hashedPassword,
    });
  }

  async login(dto: any) {
    const admin = await this.adminRepository.findByEmail(dto.email);

    if (!admin) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const valid = await this.authService.comparePassword(
      dto.password,
      admin.password,
    );

    if (!valid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.authService.generateTokens({
      sub: admin.id,

      role: admin.role,
    });
  }
}
