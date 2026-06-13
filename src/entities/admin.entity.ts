import { Column, Entity } from 'typeorm';

import { BaseEntity } from '../common/base/base.entity';

import { Role } from '../common/enums/role.enum';
import { AccountStatus } from '../common/enums/account-ststus.enum';

@Entity('admins')
export class Admin extends BaseEntity {
  @Column()
  fullName!: string;

  @Column({
    unique: true,
  })
  email!: string;

  @Column()
  password!: string;

  @Column({
    type: 'enum',
    enum: Role,
    default: Role.ADMIN,
  })
  role!: Role;

  @Column({
    type: 'enum',
    enum: AccountStatus,
    default: AccountStatus.ACTIVE,
  })
  status!: AccountStatus;
}
