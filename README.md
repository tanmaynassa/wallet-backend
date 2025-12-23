# Wallet Backend System

A backend service that implements a wallet / credit system with secure authentication and protected APIs.  
Users can sign up, log in, maintain a wallet balance, add money, and transfer money to other users with transaction tracking.

This project was built to understand and implement real-world backend concepts such as authentication, authorization, business logic, and data consistency.

---

## Features

- User signup and login
- Password hashing using bcrypt
- JWT-based authentication
- Auth middleware to protect routes
- Wallet creation per user
- Get wallet balance
- Add money to wallet
- Transfer money between users
- Transaction ledger with CREDIT and DEBIT entries

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)

---

## API Endpoints

### Authentication
- `POST /api/auth/signup` – Create a new user
- `POST /api/auth/login` – Login and receive JWT token

### Wallet (Protected Routes)
- `GET /api/wallet/balance` – Get wallet balance
- `POST /api/wallet/add` – Add money to wallet
- `POST /api/wallet/transfer` – Transfer money to another user

All wallet routes require a valid JWT token in the Authorization header.

---

## Running the Project Locally

1. Clone the repository
2. Install dependencies
   ```bash
   npm install
3. Create a .env file in the root directory
        PORT=4000
        MONGO_URI=your_mongodb_connection_string
        JWT_SECRET=your_secret_key
4. Start the server
        node index.js

The server will run on: http://localhost:4000
