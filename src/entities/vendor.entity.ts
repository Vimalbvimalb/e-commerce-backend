import { Column, Entity, OneToMany } from 'typeorm';

import { BaseEntity } from '../common/base/base.entity';

import { Role } from '../common/enums/role.enum';
import { AccountStatus } from '../common/enums/account-ststus.enum';
import { Product } from './product.entity';

@Entity('vendors')
export class Vendor extends BaseEntity {
  @Column()
  businessName!: string;

  @Column()
  ownerName!: string;

  @Column({
    unique: true,
  })
  email!: string;

  @Column()
  password!: string;

  @Column()
  phone!: string;

  @Column({
    default: false,
  })
  isApproved!: boolean;

  @Column({
    type: 'enum',
    enum: Role,
    default: Role.VENDOR,
  })
  role!: Role;

  @Column({
    type: 'enum',
    enum: AccountStatus,
    default: AccountStatus.PENDING,
  })
  status!: AccountStatus;

  @OneToMany(() => Product, (product) => product.vendor)
  products!: Product[];
}
