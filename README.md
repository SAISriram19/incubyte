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

## My AI Usage

### Tools Used
I used **Factory AI (Claude Sonnet 4.5)** as my primary AI assistant throughout this project.

### How AI Was Used

1. **Project Setup and Structure**
   - AI helped scaffold the initial project structure for both backend and frontend
   - Generated boilerplate code for TypeScript configuration, Jest setup, and directory organization
   - Suggested best practices for folder structure following clean architecture principles

2. **Test-Driven Development**
   - AI assisted in writing test cases first before implementation (following TDD)
   - Generated comprehensive test suites for AuthService and SweetService
   - Helped write meaningful test cases covering edge cases and error scenarios
   - Suggested mock implementations for database queries in tests

3. **Backend Implementation**
   - AI generated initial boilerplate for Express routes, controllers, and services
   - Helped implement JWT authentication logic and password hashing with bcrypt
   - Assisted in writing database queries with parameterized statements for security
   - Generated middleware for authentication and authorization
   - Suggested error handling patterns and HTTP status codes

4. **Frontend Implementation**
   - AI helped create React components with TypeScript interfaces
   - Generated context API setup for authentication state management
   - Assisted in writing API service layer with Axios
   - Created responsive CSS styling with modern design patterns
   - Suggested React Router implementation for navigation

5. **Database Design**
   - AI helped design database schema with appropriate constraints
   - Generated SQL for table creation with proper data types
   - Suggested indexes and relationships between tables

6. **Documentation**
   - AI assisted in writing comprehensive README with setup instructions
   - Generated API documentation with example requests
   - Helped structure the project documentation clearly

### Reflection on AI Impact

**Positive Impacts:**
- **Accelerated Development**: AI significantly sped up the initial setup and boilerplate generation, allowing me to focus on business logic
- **Best Practices**: AI suggested industry-standard patterns and security practices (parameterized queries, JWT, bcrypt)
- **Test Coverage**: AI helped write comprehensive tests, ensuring high code quality
- **Learning**: Through AI suggestions, I learned new patterns and approaches I might not have considered

**Areas Requiring Manual Intervention:**
- **Business Logic**: While AI provided structure, I had to carefully review and adjust business rules
- **Testing**: I verified all test cases actually tested meaningful scenarios, not just boilerplate
- **Security Review**: I manually reviewed all authentication and authorization logic
- **Database Configuration**: I configured actual database connection strings and environment variables
- **Integration**: I ensured all components worked together correctly end-to-end

**Workflow Integration:**
- I used AI as a pair programming partner, asking it to generate initial implementations
- I always reviewed, tested, and modified AI-generated code before committing
- For complex logic, I broke down requirements and worked with AI iteratively
- I maintained control over architecture decisions and code quality standards

**Key Takeaway:**
AI was invaluable as an accelerator and knowledge source, but human oversight, testing, and decision-making remained critical. The combination of AI assistance and human expertise produced higher-quality results faster than either could alone.

## Design Decisions

1. **TypeScript**: Used throughout for type safety and better developer experience
2. **Separate Backend/Frontend**: Clear separation of concerns with independent deployment capability
3. **JWT Authentication**: Stateless authentication for scalability
4. **Role-based Authorization**: Admin role for privileged operations
5. **Environment Variables**: Sensitive data kept in .env files (not committed to git)
6. **Responsive Design**: Mobile-first approach with modern CSS
7. **Error Handling**: Comprehensive error handling on both frontend and backend

## Testing Strategy

- **Unit Tests**: Service layer tested with mocked dependencies
- **Integration Tests**: API endpoints tested with Supertest
- **Test Coverage**: Aim for >80% coverage on critical paths
- **TDD Approach**: Tests written before implementation

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected API routes with middleware
- SQL injection prevention with parameterized queries
- CORS configuration for API security
- Environment variable protection

