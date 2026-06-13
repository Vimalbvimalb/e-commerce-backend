import 'dotenv/config';

import { DataSource } from 'typeorm';

import { Admin } from './entities/admin.entity';
import { Vendor } from './entities/vendor.entity';
import { User } from './entities/user.entity';
import { Product } from './entities/product.entity';
import { Cart } from './entities/cart.entity';

export default new DataSource({
  type: 'postgres',

  host: process.env.DB_HOST,

  port: Number(process.env.DB_PORT),

  username: process.env.DB_USERNAME,

  password: process.env.DB_PASSWORD,

  database: process.env.DB_DATABASE,

  entities: [Admin, Vendor, User, Product, Cart],

  migrations: ['src/database/migrations/*.ts'],

  synchronize: false,

  logging: true,
});
