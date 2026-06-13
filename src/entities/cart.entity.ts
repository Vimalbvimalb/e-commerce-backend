import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

import { BaseEntity } from '../common/base/base.entity';

import { User } from './user.entity';

import { Product } from './product.entity';

@Entity('cart')
export class Cart extends BaseEntity {
  @Column({
    type: 'uuid',
  })
  userId!: string;

  @Column({
    type: 'uuid',
  })
  productId!: string;

  @Column({
    type: 'int',
    default: 1,
  })
  quantity!: number;

  @ManyToOne(() => User)
  @JoinColumn({
    name: 'userId',
  })
  user!: User;

  @ManyToOne(() => Product)
  @JoinColumn({
    name: 'productId',
  })
  product!: Product;
}
