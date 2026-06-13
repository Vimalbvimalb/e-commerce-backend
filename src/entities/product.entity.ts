import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';

import { BaseEntity } from '../common/base/base.entity';
import { Vendor } from './vendor.entity';

@Entity('products')
export class Product extends BaseEntity {
  @Column()
  name!: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  description?: string;

  @Column({
    nullable: true,
  })
  color?: string;

  @Column({
    nullable: true,
  })
  size?: string;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  price!: number;

  @Column({
    type: 'int',
    default: 0,
  })
  stock!: number;

  @Column({
    nullable: true,
  })
  image?: string;

  @Column({
    nullable: true,
  })
  category?: string;

  @Column({
    type: 'uuid',
  })
  vendorId!: string;

  @ManyToOne(() => Vendor, (vendor) => vendor.products)
  @JoinColumn({
    name: 'vendorId',
  })
  vendor!: Vendor;
}
