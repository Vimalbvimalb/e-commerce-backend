import { Cart } from '../entities/cart.entity';

export class CartMapper {
  static toResponse(cart: Cart) {
    return {
      id: cart.id,
      userId: cart.userId,
      productId: cart.productId,
      quantity: cart.quantity,
      product: cart.product
        ? {
            id: cart.product.id,
            name: cart.product.name,
            price: cart.product.price,
            image: cart.product.image,
            description: cart.product.description,
          }
        : null,
      totalPrice:
        cart.quantity * parseFloat(cart.product?.price?.toString() || '0'),
      createdAt: cart.createdAt,
      updatedAt: cart.updatedAt,
    };
  }

  static toResponseList(carts: Cart[]) {
    return carts.map((cart) => this.toResponse(cart));
  }

  static toCartSummary(carts: Cart[]) {
    const items = carts.map((cart) => ({
      id: cart.id,
      productId: cart.productId,
      name: cart.product?.name,
      price: cart.product?.price,
      quantity: cart.quantity,
      totalPrice:
        cart.quantity * parseFloat(cart.product?.price?.toString() || '0'),
    }));

    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

    const totalPrice = items.reduce((sum, item) => sum + item.totalPrice, 0);

    return {
      items,
      totalItems,
      totalPrice,
      itemCount: items.length,
    };
  }
}
