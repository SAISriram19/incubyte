# Sweet Shop Management System

A full-stack web application for managing a sweet shop, built with Test-Driven Development (TDD) principles. This project demonstrates modern software development practices including RESTful API design, JWT authentication, React frontend, and comprehensive testing.

## Features

### Backend
- **RESTful API** built with Node.js, TypeScript, and Express
- **PostgreSQL Database** for data persistence
- **JWT-based Authentication** for secure user sessions
- **Role-based Authorization** (Admin and regular users)
- **Comprehensive API Endpoints** for sweets management and inventory control
- **Test-Driven Development** with Jest (12 tests passing)

### Frontend
- **React with TypeScript** for type-safe UI development
- **Modern, Responsive Design** with custom CSS
- **User Authentication** (Register/Login)
- **Dashboard** for viewing and managing sweets
- **Search and Filter** functionality
- **Admin Features** for adding, editing, deleting, and restocking sweets
- **Purchase Functionality** with quantity validation

## Tech Stack

### Backend
- Node.js & TypeScript
- Express.js
- PostgreSQL
- JWT (jsonwebtoken)
- Bcrypt for password hashing
- Jest & Supertest for testing

### Frontend
- React 18
- TypeScript
- Vite (build tool)
- React Router for navigation
- Axios for API calls

## Prerequisites

Before running this application, make sure you have:
- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn package manager

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd incubyte
```

### 2. Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE sweetshop;
```

Or use psql command:
```bash
psql -U postgres
CREATE DATABASE sweetshop;
\q
```

### 3. Backend Setup

```bash
cd backend
npm install

# Copy environment variables
cp .env.example .env

# Edit .env file with your database credentials
# DATABASE_URL=postgresql://username:password@localhost:5432/sweetshop
# JWT_SECRET=your-secret-key-here
# PORT=3000
```

### 4. Frontend Setup

```bash
cd frontend
npm install

# Copy environment variables
cp .env.example .env

# The default API URL is http://localhost:3000/api
```

## Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

The backend will run on http://localhost:3000 and automatically initialize database tables.

### Start Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will run on http://localhost:5173 (or another port if 5173 is busy).

## Running Tests

### Backend Tests

```bash
cd backend
npm test

# For test coverage report
npm run test:coverage
```

Current test coverage: 12 tests passing across authentication and sweet service modules.

## API Endpoints

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login user | No |

### Sweets Endpoints (Protected)

| Method | Endpoint | Description | Auth Required | Admin Only |
|--------|----------|-------------|---------------|------------|
| POST | `/api/sweets` | Add a new sweet | Yes | No |
| GET | `/api/sweets` | Get all sweets | Yes | No |
| GET | `/api/sweets/search` | Search sweets by name, category, or price range | Yes | No |
| PUT | `/api/sweets/:id` | Update sweet details | Yes | No |
| DELETE | `/api/sweets/:id` | Delete a sweet | Yes | Yes |
| POST | `/api/sweets/:id/purchase` | Purchase a sweet (decrease quantity) | Yes | No |
| POST | `/api/sweets/:id/restock` | Restock a sweet (increase quantity) | Yes | Yes |

### Example API Requests

**Register:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123"}'
```

**Create Sweet (Admin):**
```bash
curl -X POST http://localhost:3000/api/sweets \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Chocolate Bar",
    "category": "Chocolate",
    "price": 2.50,
    "quantity": 100
  }'
```

**Search Sweets:**
```bash
curl http://localhost:3000/api/sweets/search?name=chocolate&minPrice=1&maxPrice=5 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Project Structure

```
incubyte/
├── backend/
│   ├── src/
│   │   ├── __tests__/          # Test files
│   │   ├── config/             # Database configuration
│   │   ├── controllers/        # Route controllers
│   │   ├── middleware/         # Authentication middleware
│   │   ├── models/             # Data models and types
│   │   ├── routes/             # API routes
│   │   ├── services/           # Business logic
│   │   └── index.ts            # Entry point
│   ├── jest.config.js
│   ├── tsconfig.json
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── context/            # React context (Auth)
│   │   ├── pages/              # Page components
│   │   ├── services/           # API services
│   │   ├── types/              # TypeScript types
│   │   ├── App.tsx             # Main app component
│   │   ├── main.tsx            # Entry point
│   │   └── style.css           # Styling
│   └── package.json
└── README.md
```

## Development Workflow

This project was developed following Test-Driven Development (TDD) principles:

1. **Red**: Write failing tests first
2. **Green**: Implement minimal code to make tests pass
3. **Refactor**: Clean up and optimize code

You can see this pattern in the git commit history, especially for the backend services.


