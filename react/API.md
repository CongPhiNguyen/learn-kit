# API Documentation

## User Resource

Base URL: `http://localhost:3000`

### 1. Create User
- **Endpoint:** `POST /users`
- **Request Body:**
```
{
  "name": "string",
  "email": "string"
}
```
- **Response:**
```
{
  "id": 1,
  "name": "string",
  "email": "string"
}
```
- **Status:** `201 Created`

---

### 2. Get All Users
- **Endpoint:** `GET /users`
- **Response:**
```
[
  {
    "id": 1,
    "name": "string",
    "email": "string"
  },
  ...
]
```
- **Status:** `200 OK`

---

### 3. Get User by ID
- **Endpoint:** `GET /users/:id`
- **Response:**
```
{
  "id": 1,
  "name": "string",
  "email": "string"
}
```
- **Status:** `200 OK` hoặc `404 Not Found`

---

### 4. Update User
- **Endpoint:** `PUT /users/:id`
- **Request Body:**
```
{
  "name": "string", // optional
  "email": "string" // optional
}
```
- **Response:**
```
{
  "id": 1,
  "name": "string",
  "email": "string"
}
```
- **Status:** `200 OK` hoặc `404 Not Found`

---

### 5. Delete User
- **Endpoint:** `DELETE /users/:id`
- **Response:**
```
User deleted
```
- **Status:** `200 OK` hoặc `404 Not Found`

---

## Lưu ý
- Tất cả response đều ở dạng JSON.
- Khi lỗi sẽ trả về status 400 hoặc 404 cùng message dạng text.
