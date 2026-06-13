# E-Commerce Backend API - Complete Workflow Guide

## Overview
This e-commerce backend has been refactored with role-based access control separating:
- **ADMIN**: Can manage the system
- **VENDOR**: Can create, update, and delete products
- **CUSTOMER**: Can view products, search, and manage their cart

## Database Setup

### Prerequisites
- PostgreSQL database running on `localhost:5432`
- Database: `e_com_db`
- User: `postgres`
- Password: `vimal2005`

### Run Migrations
```bash
npm run migration:run
```

This will create all required tables:
- `users` - Customer accounts
- `admins` - Admin accounts
- `vendors` - Vendor accounts
- `products` - Product catalog
- `cart` - Shopping cart items

## API Endpoints

### 1. Authentication

#### Register as Customer
```bash
POST /auth/register
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}

Response: { accessToken, refreshToken }
```

#### Login
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: { accessToken, refreshToken }
```

### 2. Products (Public - No Auth Required)

#### Get All Products
```bash
GET /products
```

#### Search Products
```bash
GET /products/search?searchTerm=laptop&category=electronics&page=1&limit=10
```

#### Get Product by ID
```bash
GET /products/{productId}
```

#### Get Products by Vendor
```bash
GET /products/vendor/{vendorId}
```

### 3. Products Management (VENDOR ONLY)

#### Create Product
```bash
POST /products
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 1200.00,
  "stock": 50,
  "category": "electronics",
  "color": "silver",
  "size": "15.6",
  "image": "https://...",
  "vendorId": "{vendorId}"
}

Note: Only VENDOR role can create products
```

#### Update Product
```bash
PUT /products/{productId}
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "name": "Updated Laptop",
  "price": 1300.00,
  "stock": 45,
  "vendorId": "{vendorId}"
}

Note: Only VENDOR role can update
```

#### Delete Product
```bash
DELETE /products/{productId}
Authorization: Bearer {accessToken}
Body: { "vendorId": "{vendorId}" }

Note: Only VENDOR role can delete
```

### 4. Shopping Cart (CUSTOMER ONLY)

#### Add Product to Cart
```bash
POST /cart
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "productId": "{productId}",
  "quantity": 2
}

Response: { id, userId, productId, quantity, product: {...} }
Note: Only CUSTOMER role can add to cart
```

#### Get User's Cart
```bash
GET /cart
Authorization: Bearer {accessToken}

Response: { items: [...], totalItems, totalPrice }
Note: Only CUSTOMER role can view their cart
```

#### Update Cart Item Quantity
```bash
PUT /cart/{cartId}
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "quantity": 5
}

Response: Updated cart item
Note: Only CUSTOMER role can update
```

#### Remove Item from Cart
```bash
DELETE /cart/{cartId}
Authorization: Bearer {accessToken}

Note: Only CUSTOMER role can remove items
```

## Complete User Workflow Example

### Step 1: Customer Registration
```bash
POST /auth/register
{
  "fullName": "Alice Smith",
  "email": "alice@example.com",
  "password": "pass123",
  "confirmPassword": "pass123"
}

# Response:
{
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc..."
}
```

### Step 2: Browse Products
```bash
# No authentication needed
GET /products

# Search for products
GET /products/search?searchTerm=phone&page=1&limit=10
```

### Step 3: Add to Cart
```bash
POST /cart
Authorization: Bearer {accessToken}
{
  "productId": "product-uuid",
  "quantity": 1
}
```

### Step 4: View Cart
```bash
GET /cart
Authorization: Bearer {accessToken}
```

### Step 5: Update Quantity
```bash
PUT /cart/{cartId}
Authorization: Bearer {accessToken}
{
  "quantity": 3
}
```

### Step 6: Remove Item
```bash
DELETE /cart/{cartId}
Authorization: Bearer {accessToken}
```

## Role-Based Access Control

### CUSTOMER
- ✅ View all products
- ✅ Search products
- ✅ Add products to cart
- ✅ View own cart
- ✅ Update cart items
- ✅ Remove cart items
- ❌ Create/Edit/Delete products
- ❌ Access admin features

### VENDOR
- ✅ Create products
- ✅ Update their own products
- ✅ Delete their own products
- ✅ View all products
- ❌ Add to cart (would need to login as customer)
- ❌ Access admin features

### ADMIN
- ✅ Full system access
- ✅ Manage other users/vendors
- ❌ Automatic cart access (would need to switch role)

## Error Responses

### 401 Unauthorized
```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

### 403 Forbidden
```json
{
  "statusCode": 403,
  "message": "Only customers can add to cart"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Product not found"
}
```

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": "Product out of stock"
}
```

## Testing with cURL

### Register Customer
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "email": "test@example.com",
    "password": "test123",
    "confirmPassword": "test123"
  }'
```

### Get All Products
```bash
curl http://localhost:3000/products
```

### Search Products
```bash
curl "http://localhost:3000/products/search?searchTerm=laptop&page=1&limit=10"
```

### Add to Cart (requires auth token)
```bash
curl -X POST http://localhost:3000/cart \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "product-id",
    "quantity": 1
  }'
```

## Database Connection Details

All configurations are in `.env`:
```
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=vimal2005
DB_DATABASE=e_com_db
JWT_SECRET=ACCESS_SECRET
JWT_REFRESH_SECRET=REFRESH_SECRET
```

## Features Implemented

✅ Role-based access control (ADMIN, VENDOR, CUSTOMER)
✅ Customer authentication and registration
✅ Product browsing and search (public endpoints)
✅ Vendor product management (VENDOR only)
✅ Shopping cart functionality (CUSTOMER only)
✅ Stock management and validation
✅ Database migrations with TypeORM
✅ JWT-based authentication
✅ Comprehensive error handling
✅ Swagger API documentation
