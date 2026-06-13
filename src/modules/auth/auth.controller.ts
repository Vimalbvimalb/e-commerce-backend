import { Body, Controller, Post, BadRequestException } from '@nestjs/common';

import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';

import { AuthService } from './auth.service';

import { LoginDto } from '../../dto/auth/login.dto';
import { RegisterDto } from '../../dto/auth/register.dto';

import { UsersService } from '../users/user.service';
import { VendorRepository } from '../../repositories/vendor.repository';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,

    private readonly usersService: UsersService,

    private readonly vendorRepository: VendorRepository,
  ) {}

  @Post('login')
  @ApiOperation({
    summary: 'Login for customers,vendors and admins',
  })
  @ApiBody({
    type: LoginDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Login successful, returns access and refresh tokens',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid credentials',
  })
  async login(@Body() dto: LoginDto) {
    let account: any = await this.usersService.findByEmail(dto.email);

    if (!account) {
      account = await this.vendorRepository.findByEmail(dto.email);
    }

    if (!account) {
      throw new BadRequestException('Invalid credentials');
    }

    const isPasswordValid = await this.authService.comparePassword(
      dto.password,
      account.password,
    );

    if (!isPasswordValid) {
      throw new BadRequestException('Invalid credentials');
    }

    return this.authService.generateTokens({
      sub: account.id,

      email: account.email,

      role: account.role,
    });
  }

  @Post('register')
  @ApiOperation({
    summary: 'Register as a customer',
  })
  @ApiBody({
    type: RegisterDto,
  })
  @ApiResponse({
    status: 201,
    description: 'Registration successful, returns access and refresh tokens',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid input or email already exists',
  })
  async register(@Body() dto: RegisterDto) {
    if (dto.password !== dto.confirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }

    const existingUser = await this.usersService.findByEmail(dto.email);

    if (existingUser) {
      throw new BadRequestException('Email already in use');
    }

    const hashedPassword = await this.authService.hashPassword(dto.password);

    const user = await this.usersService.create({
      fullName: dto.fullName,
      email: dto.email,
      password: hashedPassword,
    });

    return this.authService.generateTokens({
      sub: user.id,

      email: user.email,

      role: user.role,
    });
  }
}
