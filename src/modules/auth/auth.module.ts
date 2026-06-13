import { Module } from '@nestjs/common';

import { JwtModule } from '@nestjs/jwt';

import { PassportModule } from '@nestjs/passport';

import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthService } from './auth.service';

import { JwtStrategy } from './strategies/jwt.strategy';

import { AuthController } from './auth.controller';

import { UsersModule } from '../users/users.module';

import { Vendor } from '../../entities/vendor.entity';

import { VendorRepository } from '../../repositories/vendor.repository';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'secret',
      signOptions: { expiresIn: '1d' },
    }),
    UsersModule,
    TypeOrmModule.forFeature([Vendor]),
  ],

  controllers: [AuthController],

  providers: [AuthService, JwtStrategy, VendorRepository],

  exports: [AuthService, JwtModule],
})
export class AuthModule {}