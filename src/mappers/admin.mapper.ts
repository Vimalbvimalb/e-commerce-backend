import { Admin } from '../entities/admin.entity';

export class AdminMapper {
  static toResponse(admin: Admin) {
    return {
      id: admin.id,

      fullName: admin.fullName,

      email: admin.email,

      role: admin.role,

      status: admin.status,

      createdAt: admin.createdAt,
    };
  }
}
