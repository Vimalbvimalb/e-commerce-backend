import { Module } from '@nestjs/common';

import { Admin } from '../../entities/admin.entity';
import { RepositoriesModule } from '../repositories/repositories.module';

import { AdminController } from './admin.controller';

import { AdminService } from './admin.service';

import { AdminRepository } from '../../repositories/admin.repository';

import { AuthModule } from '../auth/auth.module';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [RepositoriesModule, AuthModule],

  controllers: [AdminController],

  providers: [AdminService,JwtService, AdminRepository],
})
export class AdminsModule {}
