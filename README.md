# 🛒 E-Commerce Backend API

A production-ready RESTful API for a simplified e-commerce platform built with **Node.js**, **Express.js**, and **MongoDB**.

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [MongoDB Atlas Setup Guide](#️-mongodb-atlas-setup-guide)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Example Requests](#example-requests)
- [Error Handling](#error-handling)
- [Features](#features)

---

## Overview

This API provides a complete backend for an e-commerce platform including:

- **User authentication** with JWT (signup, login, logout)
- **Product management** with CRUD, pagination, search, sorting, and category filtering
- **Category management** with full CRUD
- **Shopping cart** with automatic subtotal and total price calculation
- **Role-based access control** (admin vs user)
- **Input validation** on every endpoint
- **Consistent JSON response format**

---

## Tech Stack

| Technology        | Purpose                |
|-------------------|------------------------|
| Node.js           | Runtime                |
| Express.js        | Web framework          |
| MongoDB           | Database               |
| Mongoose          | ODM                    |
| JWT               | Authentication         |
| bcrypt            | Password hashing       |
| express-validator | Input validation       |
| helmet            | Security headers       |
| cors              | Cross-origin requests  |
| morgan            | HTTP request logging   |
| dotenv            | Environment variables  |

---

## Project Structure

```
├── server.js                   # Entry point
├── package.json
├── .env.example                # Environment variable template
├── .gitignore
├── README.md
├── postman_collection.json     # Postman Collection v2.1
└── src/
    ├── app.js                  # Express app setup
    ├── config/
    │   └── index.js            # Centralized configuration
    ├── database/
    │   └── connection.js       # MongoDB connection
    ├── models/
    │   ├── index.js            # Barrel export
    │   ├── User.js
    │   ├── Category.js
    │   ├── Product.js
    │   ├── Cart.js
    │   └── CartItem.js
    ├── middleware/
    │   ├── asyncHandler.js     # Async error wrapper
    │   ├── auth.js             # JWT auth & role authorization
    │   ├── errorHandler.js     # Global & 404 error handlers
    │   └── validate.js         # express-validator runner
    ├── validators/
    │   ├── auth.validator.js
    │   ├── user.validator.js
    │   ├── product.validator.js
    │   ├── category.validator.js
    │   └── cart.validator.js
    ├── services/
    │   ├── auth.service.js
    │   ├── user.service.js
    │   ├── product.service.js
    │   ├── category.service.js
    │   └── cart.service.js
    ├── controllers/
    │   ├── auth.controller.js
    │   ├── user.controller.js
    │   ├── product.controller.js
    │   ├── category.controller.js
    │   └── cart.controller.js
    ├── routes/
    │   ├── index.js            # Route barrel / mount
    │   ├── auth.routes.js
    │   ├── user.routes.js
    │   ├── product.routes.js
    │   ├── category.routes.js
    │   └── cart.routes.js
    └── utils/
        ├── ApiError.js         # Custom error class
        ├── ApiResponse.js      # Response helpers
        ├── jwt.js              # JWT sign/verify
        └── pagination.js       # Pagination builder
```

---

## Getting Started

### Prerequisites

- **Node.js** v18+
- **MongoDB Atlas account** (or local instance)
- **npm**

### Installation & Run

```bash
# 1. Clone the repository
git clone <repository-url>
cd ecommerce-api

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env
# Edit .env with your MongoDB Atlas URI and JWT secret (see guide below)

# 4. Seed the database with initial data (1 Admin, 3 Users, 5 Categories, 25 Products, carts & cart items)
npm run seed

# 5. Start the development server
npm run dev

# For Production mode:
npm start
```

The server will start on `http://localhost:5000` (or the port specified in `.env`).

---

## ☁️ MongoDB Atlas Setup Guide

To run this project with MongoDB Atlas, follow these steps to set up a free cloud database:

1. **Sign Up / Log In**: Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and register or log in.
2. **Create a Free Cluster**:
   - Click **Deploy a database** or **Create a new cluster**.
   - Select the **M0 FREE** tier (shared cluster).
   - Select your preferred cloud provider (e.g., AWS) and region, then click **Create**.
3. **Database User Security**:
   - In the database creation wizard or under **Database Access** in the left sidebar, create a database user.
   - Set a **Username** and a secure **Password**. Select **Read and write to any database** privileges. Keep these credentials safe!
4. **Network Access**:
   - In the left sidebar, click **Network Access**.
   - Click **Add IP Address**.
   - Choose **Allow Access from Anywhere** (IP `0.0.0.0/0`) for development testing, then click **Confirm**.
5. **Get Connection String**:
   - Go back to the **Database** section.
   - Click **Connect** on your cluster.
   - Choose **Drivers** as the connection method.
   - Copy the provided connection string. It will look like this:
     `mongodb+srv://<db_username>:<db_password>@<cluster_name>.xxxxxx.mongodb.net/?retryWrites=true&w=majority&appName=<app_name>`
6. **Configure .env File**:
   - Paste the connection string into the `MONGODB_URI` field in your `.env` file.
   - Replace `<db_username>` and `<db_password>` with the credentials of the database user you created in Step 3.
   - Make sure to specify a database name (e.g., `ecommerce` or similar) right before the query parameters (e.g., `.mongodb.net/ecommerce?retryWrites=true...`).

---

## Environment Variables

| Variable       | Description                    | Default                                  |
|----------------|--------------------------------|------------------------------------------|
| `PORT`         | Server port                    | `5000`                                   |
| `NODE_ENV`     | Environment                    | `development`                            |
| `MONGODB_URI`  | MongoDB connection string      | `mongodb://localhost:27017/ecommerce`     |
| `JWT_SECRET`   | Secret key for signing JWTs    | *(must be changed in production)*        |
| `JWT_EXPIRES_IN` | JWT expiration duration      | `7d`                                     |
| `CORS_ORIGIN`  | Allowed CORS origins           | `*`                                      |

---

## API Endpoints

### Authentication

| Method | Endpoint            | Auth | Description          |
|--------|---------------------|------|----------------------|
| POST   | `/api/auth/signup`  | ✗    | Register new user    |
| POST   | `/api/auth/login`   | ✗    | Login user           |
| POST   | `/api/auth/logout`  | ✓    | Logout user          |

### Users

| Method | Endpoint       | Auth | Description          |
|--------|----------------|------|----------------------|
| GET    | `/api/users`   | ✓    | Get user details     |
| PATCH  | `/api/users`   | ✓    | Update user details  |

### Products

| Method | Endpoint              | Auth  | Description              |
|--------|-----------------------|-------|--------------------------|
| POST   | `/api/products`       | Admin | Create new product       |
| GET    | `/api/products`       | ✗     | Get all products         |
| GET    | `/api/products/:id`   | ✗     | Get product by ID        |
| PATCH  | `/api/products/:id`   | Admin | Update product           |
| DELETE | `/api/products/:id`   | Admin | Delete product           |

**Query Parameters for GET /api/products:**

| Param      | Type   | Description                                     |
|------------|--------|-------------------------------------------------|
| `page`     | number | Page number (default: 1)                        |
| `limit`    | number | Items per page (default: 10, max: 100)          |
| `sort`     | string | Sort field: `price`, `-price`, `createdAt`, `-createdAt`, `title`, `-title` |
| `search`   | string | Full-text search on title and description       |
| `category` | string | Filter by category ID                           |

### Categories

| Method | Endpoint                | Auth  | Description         |
|--------|-------------------------|-------|---------------------|
| POST   | `/api/categories`       | Admin | Create category     |
| GET    | `/api/categories`       | ✗     | Get all categories  |
| GET    | `/api/categories/:id`   | ✗     | Get category by ID  |
| PATCH  | `/api/categories/:id`   | Admin | Update category     |
| DELETE | `/api/categories/:id`   | Admin | Delete category     |

### Cart

| Method | Endpoint     | Auth | Description               |
|--------|--------------|------|---------------------------|
| POST   | `/api/cart`  | ✓    | Create cart for user      |
| DELETE | `/api/cart`  | ✓    | Delete cart and all items |

### Cart Items

| Method | Endpoint                        | Auth | Description                    |
|--------|---------------------------------|------|--------------------------------|
| POST   | `/api/cartItems/:cartId`        | ✓    | Add item to cart               |
| GET    | `/api/cartItems/:cartId`        | ✓    | Get all items of a cart        |
| GET    | `/api/cartitems/:cartItemId`    | ✓    | Get single cart item info      |
| PATCH  | `/api/cartItems/:cartItemId`    | ✓    | Update cart item quantity      |

---

## Example Requests

### Register a User

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123"
  }'
```

**Response (201):**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "...",
      "updatedAt": "..."
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

### Create a Product (Admin)

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <admin_token>" \
  -d '{
    "title": "Wireless Headphones",
    "description": "High-quality wireless headphones with noise cancellation",
    "price": 79.99,
    "stock": 150,
    "image": "https://example.com/headphones.jpg",
    "category": "<category_id>"
  }'
```

### List Products with Filters

```bash
# Paginated, sorted by price descending, filtered by category, search by name
curl "http://localhost:5000/api/products?page=1&limit=10&sort=-price&category=<category_id>&search=headphones"
```

### Add Item to Cart

```bash
curl -X POST http://localhost:5000/api/cartItems/<cartId> \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "product": "<product_id>",
    "quantity": 2
  }'
```

---

## Error Handling

All errors follow a consistent format:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email",
      "value": "invalid-email"
    }
  ]
}
```

### HTTP Status Codes Used

| Code | Meaning              |
|------|----------------------|
| 200  | OK                   |
| 201  | Created              |
| 204  | No Content           |
| 400  | Bad Request          |
| 401  | Unauthorized         |
| 403  | Forbidden            |
| 404  | Not Found            |
| 409  | Conflict             |
| 422  | Unprocessable Entity |
| 500  | Internal Server Error|

---

## Features

- ✅ Clean service-controller architecture
- ✅ JWT authentication with role-based authorization
- ✅ Password hashing with bcrypt (12 salt rounds)
- ✅ Input validation with express-validator
- ✅ Global error handling with custom error classes
- ✅ Pagination, search, sorting, and filtering
- ✅ MongoDB indexes for performance
- ✅ Automatic cart total / subtotal calculation
- ✅ Security headers with Helmet
- ✅ CORS configuration
- ✅ Environment variable management
- ✅ Consistent JSON response format
- ✅ ES Modules throughout
