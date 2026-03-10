# NCMP Backend

This folder contains the Express.js server for the National Constituency Management Platform.

## Setup

1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Create a PostgreSQL database named `ncmp` (or set `DATABASE_URL` in `.env`).
3. Copy or modify `.env` with appropriate values (JWT secret, database URL, client URL).
4. Run the schema to create tables:
   ```bash
   psql -d ncmp -f ../database/schema.sql
   ```
5. Seed initial data (MP accounts, officials):
   ```bash
   npm run seed
   ```
6. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile` (requires bearer token)
- `GET /api/users` (admin only)
- `GET /api/users/:id`
- `GET /api/mp-profiles` (requires bearer token)
- `GET /api/mp-profiles/:id`

Socket.io is served on the same port; refer to `server.js` for event names.
