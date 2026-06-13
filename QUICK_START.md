# Quick Start Guide - E-Commerce Backend

## Setup & Running the Server

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Database
Ensure PostgreSQL is running with these credentials (in `.env`):
- Host: `localhost`
- Port: `5432`
- Database: `e_com_db`
- User: `postgres`
- Password: `vimal2005`

### 3. Run Migrations
```bash
npm run migration:run
```

### 4. Start the Server
```bash
npm run start:dev
```

Server runs on: `http://localhost:3000`

## Quick Test Flow

### A. Customer Registration & Shopping

```bash
# 1. Register as customer
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Customer",
    "email": "john@test.com",
    "password": "test123",
    "confirmPassword": "test123"
  }'

# Save the accessToken from response

# 2. View all products (public - no auth needed)
curl http://localhost:3000/products

# 3. Search products
curl "http://localhost:3000/products/search?searchTerm=test&page=1&limit=10"

# 4. Add product to cart (use token from step 1)
curl -X POST http://localhost:3000/cart \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "product-id-here",
    "quantity": 2
  }'

# 5. View cart
curl http://localhost:3000/cart \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"

# 6. Update cart item
curl -X PUT http://localhost:3000/cart/cart-item-id \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"quantity": 5}'

# 7. Remove from cart
curl -X DELETE http://localhost:3000/cart/cart-item-id \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### B. Vendor Product Management

```bash
# 1. Login as vendor
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "vendor@test.com",
    "password": "vendor123"
  }'

# Save the accessToken

# 2. Create product (VENDOR only)
curl -X POST http://localhost:3000/products \
  -H "Authorization: Bearer YOUR_VENDOR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Premium Laptop",
    "description": "High-end laptop",
    "price": 1500.00,
    "stock": 20,
    "category": "electronics",
    "vendorId": "your-vendor-id"
  }'

# 3. Update product
curl -X PUT http://localhost:3000/products/product-id \
  -H "Authorization: Bearer YOUR_VENDOR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Laptop",
    "price": 1600.00,
    "stock": 18,
    "vendorId": "your-vendor-id"
  }'

# 4. Delete product
curl -X DELETE http://localhost:3000/products/product-id \
  -H "Authorization: Bearer YOUR_VENDOR_TOKEN" \
  -d '{"vendorId": "your-vendor-id"}'
```

## Role Permissions Summary

| Feature | CUSTOMER | VENDOR | ADMIN |
|---------|----------|--------|-------|
| View Products | ✅ | ✅ | ✅ |
| Search Products | ✅ | ✅ | ✅ |
| Create Product | ❌ | ✅ | ✅ |
| Update Product | ❌ | ✅ | ✅ |
| Delete Product | ❌ | ✅ | ✅ |
| Add to Cart | ✅ | ❌ | ❌ |
| View Own Cart | ✅ | ❌ | ❌ |
| Update Cart | ✅ | ❌ | ❌ |
| Remove from Cart | ✅ | ❌ | ❌ |

## Key Files Modified

1. **src/common/decorators/roles.decorator.ts** - Role-based access control decorator
2. **src/common/guards/roles.guard.ts** - Role validation guard (already existed)
3. **src/modules/products/product.controller.ts** - Added VENDOR role guards
4. **src/modules/cart/cart.controller.ts** - Added CUSTOMER role guards
5. **src/modules/auth/strategies/jwt.strategy.ts** - Fixed role mapping
6. **src/database/database.module.ts** - Added Cart entity
7. **src/database/migrations/1778740211491-CreateCartTable.ts** - Cart table migration

## API Documentation

Access Swagger UI: `http://localhost:3000/api/docs`

## Common Issues

### 401 Unauthorized
- Missing or invalid JWT token
- Token has expired
- Check Authorization header format: `Bearer {token}`

### 403 Forbidden
- User role doesn't have permission for this action
- Customer trying to create product (VENDOR only)
- Non-customer trying to add to cart

### 404 Not Found
- Product doesn't exist
- Cart item doesn't exist
- Check product/cart IDs are valid UUIDs

### 400 Bad Request
- Product out of stock
- Requested quantity exceeds available stock
- Invalid request body

## Notes

- All cart operations are customer-specific (can only see own cart)
- Product viewing/searching requires NO authentication
- Product management requires VENDOR role
- Cart operations require CUSTOMER role
- Database sync is disabled - use migrations instead
