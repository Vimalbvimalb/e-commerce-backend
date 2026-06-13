import { Vendor } from '../entities/vendor.entity';

export class VendorMapper {
  static toResponse(vendor: Vendor) {
    return {
      id: vendor.id,

      businessName: vendor.businessName,

      ownerName: vendor.ownerName,

      email: vendor.email,

      phone: vendor.phone,

      role: vendor.role,

      status: vendor.status,

      isApproved: vendor.isApproved,

      createdAt: vendor.createdAt,
    };
  }
}
