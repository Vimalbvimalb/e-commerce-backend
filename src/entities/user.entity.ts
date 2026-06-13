import { Column, Entity } from 'typeorm';

import { BaseEntity } from '../common/base/base.entity';

import { Role } from '../common/enums/role.enum';

@Entity('users')
export class User extends BaseEntity {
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
    default: Role.CUSTOMER,
  })
  role!: Role;
}
