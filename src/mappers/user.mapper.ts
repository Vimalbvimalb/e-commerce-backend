import { User } from '../entities/user.entity';

export class UserMapper {
  static toResponse(user: User) {
    return {
      id: user.id,

      fullName: user.fullName,

      email: user.email,

      role: user.role,

      createdAt: user.createdAt,
    };
  }
}
