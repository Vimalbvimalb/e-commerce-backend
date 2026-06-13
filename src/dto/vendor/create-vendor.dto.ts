import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreateVendorDto {
  @ApiProperty({
    example: 'Tech Solutions Pvt Ltd',
  })
  @IsNotEmpty()
  businessName!: string;

  @ApiProperty({
    example: 'John Smith',
  })
  @IsNotEmpty()
  ownerName!: string;

  @ApiProperty({
    example: 'vendor@example.com',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    example: 'Vendor@123',
    minLength: 6,
  })
  @MinLength(6)
  password!: string;

  @ApiProperty({
    example: '+919876543210',
  })
  @IsNotEmpty()
  phone!: string;
}
