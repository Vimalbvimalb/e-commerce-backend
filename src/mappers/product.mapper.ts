import { Product } from '../entities/product.entity';

export class ProductMapper {
  static toResponse(product: Product) {
    return {
      id: product.id,
      name: product.name,
      description: product.description,
      color: product.color,
      size: product.size,
      price: product.price,
      stock: product.stock,
      image: product.image,
      category: product.category,
      vendorId: product.vendorId,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };
  }

  static toResponseList(products: Product[]) {
    return products.map((product) => this.toResponse(product));
  }
}
