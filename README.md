# CRM Ticket Management API

A Node.js REST API for managing customer support tickets, users and ticket discussions. It includes JWT-based authentication, role-aware ticket access, MongoDB persistence and a Redis client for queue integration.

## Features

- Customer, engineer and admin user roles
- User registration and sign-in with bcrypt password hashing
- JWT authentication using the `acc` request header
- Temporary account lockout after repeated incorrect passwords
- Admin-only user listing, lookup and role/status updates
- Ticket creation, listing, lookup and updates
- Ticket comments
- MongoDB integration through Mongoose
- Redis client configuration for ticket-related queue messages

## Tech stack

Node.js · Express 5 · MongoDB · Mongoose · JWT · bcrypt · Redis · ioredis · dotenv

## Project structure

```text
CRM-Ticket-Management/
├── controllers/
│   ├── auth_controller.js
│   ├── comment_controller.js
│   ├── ticket_controller.js
│   └── user_controller.js
├── middlewares/
├── models/
├── routes/
├── utils/
├── .env.example
├── .gitignore
├── index.js
└── package.json
```

## Getting started

### Requirements

- Node.js 18 or newer
- npm
- MongoDB
- Redis (needed for the ticket queue integration)

### 1. Clone the repository

```bash
git clone https://github.com/alag-aasmaan-72/CRM-Ticket-Management.git
cd CRM-Ticket-Management
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and provide your local or hosted service credentials.

```env
PORT=8080
the_url=mongodb://127.0.0.1:27017/crm
secret=replace_with_a_long_random_jwt_secret
REDIS_URL=redis://127.0.0.1:6379
QUEUE_KEY=notifications
```

To create an initial admin account automatically, set all four optional variables in `.env`: `ADMIN_NAME`, `ADMIN_USERID`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`. The application does not create an admin with a hardcoded default password.

Never commit your real `.env` file or publish credentials.

### 4. Run the server

```bash
npm start
```

The API listens on the port configured by `PORT` (8080 by default).

## API routes

All endpoints use the base path `/crm/api/v1`.

### Authentication

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/auth/signup` | Register a user |
| POST | `/auth/signin` | Sign in and receive an access token |

Signup body:

```json
{
  "name": "Alex Customer",
  "userid": "alex01",
  "email": "alex@example.com",
  "password": "choose-a-strong-password",
  "usertype": "CUSTOMER"
}
```

Supported user types: `CUSTOMER`, `ENGINEER`, `ADMIN`. Customer accounts are approved by default; engineer and admin accounts are created as pending until an admin approves them.

Signin body:

```json
{
  "userid": "alex01",
  "password": "choose-a-strong-password"
}
```

The response contains an `accessToken`. Send it with protected requests:

```http
acc: YOUR_ACCESS_TOKEN
```

### Tickets

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/tickets` | Create a ticket |
| GET | `/tickets` | List tickets visible to the signed-in user |
| GET | `/tickets/:id` | Get a ticket by ID |
| PUT | `/tickets/:id` | Update a ticket |

Example ticket body:

```json
{
  "title": "Unable to access account",
  "description": "The sign-in page returns an error.",
  "ticket_priority": "2",
  "status": "OPEN"
}
```

Ticket statuses: `OPEN`, `CLOSED`, `BLOCKED`.

### Comments

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/tickets/comments/:id` | Add a comment to a ticket |
| GET | `/tickets/comments/:id` | List comments for a ticket |

Body:

```json
{
  "content": "I have started looking into this issue."
}
```

### User administration

These endpoints require an authenticated admin.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/users` | List users; accepts `usertype` and `userstatus` filters |
| GET | `/users/:id` | Find a user by user ID |
| PUT | `/users/:id` | Update a user's type and/or status |

User statuses: `PENDING`, `APPROVED`, `BLOCKED`.

## Notes

- The Redis client is configured and the ticket controller attempts to enqueue ticket-related messages. A separate queue worker/consumer is not included in this repository.
- Review authorization, input validation, rate limiting and error handling before deploying this API to production.
- No frontend application is included; this repository contains the backend API.

## License

ISC
