# NodeJS Contact Management RESTful API

A RESTful API built with **Node.js**, **Express.js**, **Prisma ORM**, **MySQL**, and **Joi Validation** for managing users, contacts, and contact addresses securely. This project implements authentication using token-based authorization and follows a clean service-oriented architecture.

## 🚀 Features

- 🔐 User Authentication
  - User Registration
  - User Login
  - User Logout
  - Update Current User Profile

- 👤 Contact Management (CRUD)
  - Create Contact
  - Get Contact Detail
  - Update Contact
  - Delete Contact
  - Search Contacts with Pagination

- 📍 Address Management (CRUD)
  - Create Address
  - Get Address
  - Update Address
  - Delete Address
  - List All Addresses of a Contact

- ✅ Request Validation using Joi
- 🗄️ Database Access with Prisma ORM
- 🧪 Unit & Integration Testing using Jest and Supertest
- 📝 Structured Error Handling
- 🔒 Token-Based Authentication Middleware

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- Prisma ORM
- MySQL
- Joi
- Jest
- Supertest
- Winston Logger

---

## 📂 Project Structure

```
src
├── application
├── controller
├── error
├── middleware
├── route
├── service
├── validation
├── model
└── main.js

prisma
├── schema.prisma
└── migrations

test
```

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/mtsh388/NodeJS-Contact-Management-RESTful-API.git

cd NodeJS-Contact-Management-RESTful-API
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

Create a `.env` file.

```env
DATABASE_URL="mysql://username:password@localhost:3306/api_contact_management"
```

---

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Run Database Migration

```bash
npx prisma migrate dev
```

---

### 6. Start Application

```bash
node src/main.js
```

Server will run on

```
http://localhost:3000
```

---

## 🧪 Running Tests

Run all tests

```bash
npm test
```

Run a specific test

```bash
npx jest test/address.test.js
```

---

## 📌 API Endpoints

### Authentication

| Method | Endpoint             | Description  |
| ------ | -------------------- | ------------ |
| POST   | `/api/users`         | Register     |
| POST   | `/api/users/login`   | Login        |
| GET    | `/api/users/current` | Current User |
| PATCH  | `/api/users/current` | Update User  |
| DELETE | `/api/users/logout`  | Logout       |

---

### Contacts

| Method | Endpoint                   |
| ------ | -------------------------- |
| POST   | `/api/contacts`            |
| GET    | `/api/contacts`            |
| GET    | `/api/contacts/:contactId` |
| PUT    | `/api/contacts/:contactId` |
| DELETE | `/api/contacts/:contactId` |

---

### Addresses

| Method | Endpoint                                        |
| ------ | ----------------------------------------------- |
| POST   | `/api/contacts/:contactId/addresses`            |
| GET    | `/api/contacts/:contactId/addresses`            |
| GET    | `/api/contacts/:contactId/addresses/:addressId` |
| PUT    | `/api/contacts/:contactId/addresses/:addressId` |
| DELETE | `/api/contacts/:contactId/addresses/:addressId` |

---

## 📄 Sample Request

### Register

```http
POST /api/users
Content-Type: application/json
```

```json
{
  "username": "john",
  "password": "secret",
  "name": "John Doe"
}
```

---

### Login

```http
POST /api/users/login
```

```json
{
  "username": "john",
  "password": "secret"
}
```

Response

```json
{
  "data": {
    "token": "xxxxxxxxxxxxxxxxxxxxxxxx"
  }
}
```

---

### Create Contact

```http
POST /api/contacts
Authorization: YOUR_TOKEN
```

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "08123456789"
}
```

---

### Create Address

```http
POST /api/contacts/1/addresses
Authorization: YOUR_TOKEN
```

```json
{
  "street": "Jl. Sudirman No. 1",
  "city": "Jakarta",
  "province": "DKI Jakarta",
  "country": "Indonesia",
  "postalCode": "10110"
}
```

---

## 🧪 Testing

This project includes automated tests covering:

- Authentication
- Contact CRUD
- Address CRUD
- Validation
- Authorization
- Error Handling

---

## 📚 Learning Resources

This project was developed as part of learning RESTful API development using Node.js, Express.js, Prisma ORM, and MySQL, with comprehensive testing using Jest and Supertest. It follows common REST API practices such as request validation, layered architecture, middleware-based authentication, and structured error handling. :contentReference[oaicite:0]{index=0}

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Muhammad Taufiq Syarif Hidayatullah**

- GitHub: https://github.com/mtsh388
- LinkedIn: https://www.linkedin.com/in/muhammad-taufiq-syarif-hidayatullah/
