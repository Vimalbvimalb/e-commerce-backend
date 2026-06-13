import { Module } from '@nestjs/common';

import { ConfigModule } from '@nestjs/config';

import { DatabaseModule } from './database/database.module';

import { AuthModule } from './modules/auth/auth.module';

import { AdminsModule } from './modules/admins/admins.module';

import { VendorsModule } from './modules/vendors/vendors.module';

import { ProductsModule } from './modules/products/products.module';

import { UsersModule } from './modules/users/users.module';

import { CartModule } from './modules/cart/cart.module';
import { AppService } from './app.service';
import { AppController } from './app.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    DatabaseModule,

    AuthModule,

    AdminsModule,

    VendorsModule,

    ProductsModule,

    UsersModule,

    CartModule,
  ],
  providers: [AppService],
  controllers: [AppController],
})
export class AppModule { }
