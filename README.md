# CRM Ticket Management API

A REST API for managing support tickets, users, and ticket discussions. The backend uses Node.js, Express, and MongoDB, with JWT authentication and role-based access control.

## Source code

The complete cleaned project is available in **[CRM-Ticket-Management-source.zip](https://github.com/alag-aasmaan-72/CRM-Ticket-Management/blob/main/CRM-Ticket-Management-source.zip)**. Download and extract it to get the application files, including the controllers, routes, middleware, models, utilities, package files, and environment template.

The archive excludes the original `.env`, `node_modules`, and temporary Code Runner files. The hardcoded starter admin password was also removed; configure an admin account through the optional `ADMIN_*` environment variables below.

## Features

- Customer, engineer, and admin roles
- User signup and signin
- Password hashing with bcrypt
- JWT authentication through the `acc` request header
- Temporary login lockout after repeated incorrect passwords
- Admin-only user listing, lookup, and role/status updates
- Ticket creation, listing, lookup, and updates
- Ticket comments
- MongoDB persistence with Mongoose
- Redis client configuration for asynchronous processing

## Tech stack

Node.js · Express 5 · MongoDB · Mongoose · JSON Web Token · bcrypt · Redis (ioredis) · dotenv

## Project structure

After extracting the source archive:

```text
CRM-Ticket-Management/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── utils/
├── .env.example
├── .gitignore
├── index.js
├── package.json
└── package-lock.json
```

## Requirements

- Node.js 18 or newer
- npm
- MongoDB
- Redis, if using the Redis integration

## Getting started

### 1. Download the source

Clone this repository, then extract `CRM-Ticket-Management-source.zip` into a separate folder.

```bash
git clone https://github.com/alag-aasmaan-72/CRM-Ticket-Management.git
```

On Windows PowerShell, after downloading the ZIP from the repository page:

```powershell
Expand-Archive .\CRM-Ticket-Management-source.zip -DestinationPath .\crm-source
cd .\crm-source
```

### 2. Install dependencies

The source ZIP does not include a generated lockfile. Install the dependencies from `package.json` with:

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a reference:

```env
PORT=8080
the_url=mongodb://127.0.0.1:27017/crm
secret=replace_with_a_long_random_jwt_secret
REDIS_URL=redis://127.0.0.1:6379
QUEUE_KEY=notifications
```

An initial admin account can optionally be created at startup by setting all four variables:

```env
ADMIN_NAME=Administrator
ADMIN_USERID=admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=use_a_unique_strong_password
```

Use a unique password. Never commit your actual `.env` file or credentials.

### 4. Start the API

```bash
npm start
```

The server listens on the port specified by `PORT`.

## API reference

All routes are prefixed with `/crm/api/v1`.

### Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/auth/signup` | Register a user |
| POST | `/auth/signin` | Sign in and receive a JWT |

Signup request example:

```json
{
  "name": "Alex Customer",
  "userid": "alex01",
  "email": "alex@example.com",
  "password": "choose-a-strong-password",
  "usertype": "CUSTOMER"
}
```

Supported user types are `CUSTOMER`, `ENGINEER`, and `ADMIN`.

Customer accounts are approved by default. Engineer and admin accounts are created with `PENDING` status and need approval before signing in.

Signin request example:

```json
{
  "userid": "alex01",
  "password": "choose-a-strong-password"
}
```

A successful signin response contains `accessToken`. Include it in the `acc` header when calling protected endpoints:

```http
acc: YOUR_ACCESS_TOKEN
```

### Tickets

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/tickets` | Create a ticket |
| GET | `/tickets` | List tickets visible to the signed-in user |
| GET | `/tickets/:id` | Fetch a ticket |
| PUT | `/tickets/:id` | Update a ticket |

Example request body:

```json
{
  "title": "Unable to access account",
  "description": "The sign-in page returns an error.",
  "ticket_priority": "2",
  "status": "OPEN"
}
```

Ticket statuses defined in the project are `OPEN`, `CLOSED`, and `BLOCKED`.

### Comments

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/tickets/comments/:id` | Add a comment to a ticket |
| GET | `/tickets/comments/:id` | List comments for a ticket |

Example request body:

```json
{
  "content": "I have started looking into this issue."
}
```

### User administration

These endpoints require an authenticated admin account.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/users` | List users; supports `usertype` and `userstatus` filters |
| GET | `/users/:id` | Find a user by user ID |
| PUT | `/users/:id` | Update a user's type and/or status |

User status values are `PENDING`, `APPROVED`, and `BLOCKED`.

## Redis

The project configures an ioredis client using `REDIS_URL`. The ticket controller contains a queue call, but the supplied project does not include a complete queue worker/consumer. Redis-backed notifications or background processing should therefore be treated as unfinished.

## Before deploying

- Use strong, unique values for the JWT secret and admin password.
- Use managed MongoDB and Redis services with restricted access.
- Keep `.env` out of version control.
- Review ticket and comment authorization before exposing the API publicly.
- Add rate limiting, request validation, structured error handling, and automated tests.
- Test all endpoints in the target deployment environment.

## Scope

This repository contains the backend API only. No frontend application or background worker was included in the supplied project archive.
