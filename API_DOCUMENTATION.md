# 📡 API Documentation

Complete API reference for Scanzo Backend.

## Base URL

```
Development: http://localhost:3000/api
Production: https://api.yourrestaurant.com/api
```

## Authentication

Most endpoints require authentication using JWT tokens.

### Headers
```
Authorization: Bearer <your-jwt-token>
Content-Type: application/json
```

---

## Authentication Endpoints

### Register User

Create a new user account.

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1-234-567-8900"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "1",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1-234-567-8900",
      "createdAt": "2024-01-15T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Validation Rules:**
- `name`: Required, min 2 characters
- `email`: Required, valid email format
- `password`: Required, min 8 characters
- `phone`: Optional, valid phone format

---

### Login User

Authenticate existing user.

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "1",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1-234-567-8900",
      "createdAt": "2024-01-15T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response:** `401 Unauthorized`
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### Forgot Password

Request password reset email.

**Endpoint:** `POST /auth/forgot-password`

**Request Body:**
```json
{
  "email": "john@example.com"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Password reset email sent"
}
```

---

## Restaurant Endpoints

### Get Restaurant Details

Get information about a specific restaurant.

**Endpoint:** `GET /restaurants/:id`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "The Gourmet Kitchen",
    "description": "Fine dining experience with authentic Italian cuisine",
    "image": "https://example.com/restaurant.jpg",
    "rating": 4.8,
    "reviewCount": 1250,
    "cuisine": ["Italian", "Mediterranean", "Fine Dining"],
    "address": "123 Main Street, Downtown, NY 10001",
    "phone": "+1-234-567-8900",
    "openingHours": "Mon-Sun: 11:00 AM - 11:00 PM",
    "deliveryTime": "30-45 min",
    "minimumOrder": 15
  }
}
```

---

### Get Restaurant by Table

Get restaurant information using table QR code.

**Endpoint:** `GET /restaurants/table/:tableId`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "The Gourmet Kitchen",
    "tableNumber": "T-12",
    // ... rest of restaurant data
  }
}
```

---

### Get Categories

Get all menu categories for a restaurant.

**Endpoint:** `GET /restaurants/:id/categories`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Appetizers",
      "icon": "🥗",
      "image": "https://example.com/appetizers.jpg",
      "itemCount": 12
    },
    {
      "id": "2",
      "name": "Main Course",
      "icon": "🍝",
      "image": "https://example.com/main.jpg",
      "itemCount": 24
    }
  ]
}
```

---

## Menu Endpoints

### Get Menu Item

Get details of a specific menu item.

**Endpoint:** `GET /menu/:id`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Margherita Pizza",
    "description": "Classic pizza with fresh mozzarella, tomatoes, and basil",
    "price": 14.99,
    "image": "https://example.com/pizza.jpg",
    "categoryId": "3",
    "categoryName": "Pizza",
    "isVegetarian": true,
    "isVegan": false,
    "isGlutenFree": false,
    "isSpicy": false,
    "spicyLevel": null,
    "calories": 850,
    "preparationTime": 20,
    "rating": 4.7,
    "reviewCount": 342,
    "isAvailable": true,
    "tags": ["Popular", "Classic"]
  }
}
```

---

### Get All Menu Items

Get all menu items for a restaurant.

**Endpoint:** `GET /restaurants/:id/menu`

**Query Parameters:**
- `categoryId` (optional): Filter by category
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)

**Example:** `GET /restaurants/1/menu?categoryId=3&page=1&limit=10`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Margherita Pizza",
      // ... menu item data
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "pages": 5
  }
}
```

---

### Search Menu Items

Search menu items by name or description.

**Endpoint:** `GET /restaurants/:id/menu/search`

**Query Parameters:**
- `q` (required): Search query
- `page` (optional): Page number
- `limit` (optional): Items per page

**Example:** `GET /restaurants/1/menu/search?q=pizza`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Margherita Pizza",
      // ... menu item data
    }
  ]
}
```

---

## Order Endpoints

### Create Order

Place a new order.

**Endpoint:** `POST /orders`

**Authentication:** Required

**Request Body:**
```json
{
  "restaurantId": "1",
  "tableNumber": "T-12",
  "items": [
    {
      "menuItemId": "1",
      "quantity": 2,
      "specialInstructions": "Extra cheese please",
      "addons": [
        {
          "id": "addon-1",
          "name": "Extra Cheese",
          "price": 2.00
        }
      ]
    }
  ],
  "subtotal": 37.97,
  "tax": 3.04,
  "deliveryFee": 0,
  "total": 41.01,
  "paymentMethod": "card",
  "specialInstructions": "Please ring doorbell"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "id": "order-123",
    "orderNumber": "ORD-2024-001",
    "userId": "1",
    "restaurantId": "1",
    "restaurantName": "The Gourmet Kitchen",
    "tableNumber": "T-12",
    "items": [...],
    "subtotal": 37.97,
    "tax": 3.04,
    "deliveryFee": 0,
    "total": 41.01,
    "status": "pending",
    "paymentMethod": "card",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z",
    "estimatedDeliveryTime": "2024-01-15T11:00:00Z"
  }
}
```

---

### Get Order Details

Get details of a specific order.

**Endpoint:** `GET /orders/:id`

**Authentication:** Required

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "order-123",
    "orderNumber": "ORD-2024-001",
    // ... order data
  }
}
```

---

### Get User Orders

Get all orders for the authenticated user.

**Endpoint:** `GET /users/:userId/orders`

**Authentication:** Required

**Query Parameters:**
- `status` (optional): Filter by status
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": "order-123",
      "orderNumber": "ORD-2024-001",
      "status": "delivered",
      // ... order data
    }
  ]
}
```

---

### Cancel Order

Cancel an existing order.

**Endpoint:** `POST /orders/:id/cancel`

**Authentication:** Required

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "order-123",
    "status": "cancelled",
    "updatedAt": "2024-01-15T10:35:00Z"
  }
}
```

---

## User Endpoints

### Get User Profile

Get authenticated user's profile.

**Endpoint:** `GET /users/profile`

**Authentication:** Required

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1-234-567-8900",
    "avatar": "https://example.com/avatar.jpg",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### Update User Profile

Update authenticated user's profile.

**Endpoint:** `PUT /users/profile`

**Authentication:** Required

**Request Body:**
```json
{
  "name": "John Smith",
  "phone": "+1-234-567-8901",
  "avatar": "https://example.com/new-avatar.jpg"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "John Smith",
    "email": "john@example.com",
    "phone": "+1-234-567-8901",
    "avatar": "https://example.com/new-avatar.jpg",
    "updatedAt": "2024-01-15T10:40:00Z"
  }
}
```

---

## Error Responses

### Standard Error Format

```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### HTTP Status Codes

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request data
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `422 Unprocessable Entity` - Validation error
- `429 Too Many Requests` - Rate limit exceeded
- `500 Internal Server Error` - Server error

---

## Rate Limiting

API requests are rate-limited to prevent abuse.

**Limits:**
- 100 requests per 15 minutes per IP
- 1000 requests per hour per authenticated user

**Headers:**
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1642248000
```

**Error Response:** `429 Too Many Requests`
```json
{
  "success": false,
  "message": "Too many requests, please try again later"
}
```

---

## Pagination

List endpoints support pagination.

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20, max: 100)

**Response Format:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```

---

## Webhooks

Configure webhooks to receive real-time updates.

### Events

- `order.created` - New order placed
- `order.updated` - Order status changed
- `order.cancelled` - Order cancelled

### Webhook Payload

```json
{
  "event": "order.created",
  "timestamp": "2024-01-15T10:30:00Z",
  "data": {
    "id": "order-123",
    "orderNumber": "ORD-2024-001",
    // ... order data
  }
}
```

---

## Testing

### Postman Collection

Import our Postman collection for easy API testing:
[Download Collection](https://api.scanzo.com/postman-collection.json)

### cURL Examples

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@scanzo.com","password":"password123"}'
```

**Get Menu:**
```bash
curl -X GET http://localhost:3000/api/restaurants/1/menu \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Create Order:**
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d @order.json
```

---

## Support

For API questions or issues:
- 📧 Email: api@scanzo.com
- 📚 Docs: https://docs.scanzo.com/api
- 💬 Discord: https://discord.gg/scanzo

---

**Last Updated:** January 15, 2024
**API Version:** 1.0.0
