# CRM Ticket Management System (Backend)

A REST API for raising and handling support tickets, built with Node.js, Express and MongoDB. Users sign in with JWT and work as a Customer, Engineer or Admin.

## Features

- User signup and signin with bcrypt password hashing and JWT authentication
- Customer accounts are approved on signup; Engineer and Admin accounts start as `PENDING`
- Admin APIs to list, view and update users
- Ticket creation with automatic assignment to an approved engineer
- Ticket listing by role
- Comments on tickets
- Notification events published to a Redis queue when tickets are created or updated (this repository does not include the consumer that sends them)

## Tech Stack

Node.js, Express 5, MongoDB with Mongoose, JSON Web Tokens, bcryptjs, Redis with ioredis

## Project Structure

```
configs/       Auth configuration
controllers/   Request handling logic
middlewares/   Token checks and request validation
models/        Mongoose schemas (User, Ticket, Comment)
routes/        API routes
utils/         Constants, response converter, Redis client
index.js       Entry point
```

## Getting Started

### Prerequisites

- Node.js 20.19 or newer
- MongoDB
- Redis

### Installation

```bash
git clone https://github.com/snehaingole23/CRM-Application-Backend.git
cd CRM-Application-Backend
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
PORT=7777
MONGODB_URI=mongodb://127.0.0.1:27017/crm
REDIS_URL=redis://localhost:6379
QUEUE_KEY=queue:notifications
BASE_URL=http://127.0.0.1:7777
```

### Run

```bash
node index.js
```

On first start, the app creates a default admin user with the user ID `admin`. See `index.js` for its setup, and change the default password before using the app anywhere other than your own machine.

## API Reference

Base path: `/crm/api/v1`

Protected routes need the token from signin in the `x-access-token` header. Tokens expire after 120 seconds.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/signup` | Public | Register a user |
| POST | `/auth/signin` | Public | Sign in and get a token |
| GET | `/users` | Admin | List users (filter by `userType`, `userStatus`) |
| GET | `/users/:userId` | Admin | Get one user |
| PUT | `/users/:userId` | Admin | Update name, type or status |
| POST | `/tickets` | Logged in | Create a ticket |
| GET | `/tickets` | Logged in | List tickets for your role |
| GET | `/tickets/:id` | Reporter, assignee, Admin | Get one ticket |
| PUT | `/tickets/:id` | Reporter, any Engineer, Admin | Update a ticket |
| POST | `/tickets/:ticketId/comments` | Logged in | Add a comment |
| GET | `/tickets/:ticketId/comments` | Logged in | List comments |

### Sample Requests

Signup (`userType` is optional and defaults to `CUSTOMER`):

```json
{
  "name": "Test User",
  "userId": "testuser",
  "email": "testuser@example.com",
  "password": "your-password",
  "userType": "CUSTOMER"
}
```

Signin:

```json
{ "userId": "testuser", "password": "your-password" }
```

Create a ticket:

```json
{
  "title": "Unable to log in",
  "description": "Login page shows an error",
  "ticketPriority": 2
}
```

Add a comment:

```json
{ "content": "Looking into this." }
```

## Allowed Values

- User types: `CUSTOMER`, `ENGINEER`, `ADMIN`
- User status: `PENDING`, `APPROVED`, `BLOCKED`
- Ticket status: `OPEN`, `CLOSED`, `BLOCKED`

## Author

Sneha Ashok Ingole  
B.Tech, Computer Science and Engineering (2024)
