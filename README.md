# Claims Management Platform

A full-stack web application for patients to submit insurance claims and insurers to review, approve, or reject them.

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **File Upload:** Multer (local storage in `/server/uploads`)

## Project Structure

```
/client          → React frontend (Vite)
/server          → Express backend
  /config        → Database connection
  /controllers   → Route handlers
  /middleware    → Multer upload config
  /models        → Mongoose schemas
  /routes        → API routes
  /uploads       → Uploaded claim documents
```

## Prerequisites

- Node.js 18+
- MongoDB running locally **or** a MongoDB Atlas connection string

## Setup

### 1. Install dependencies

From the project root:

```bash
npm run install:all
```

Or install separately:

```bash
npm install              # root (concurrently)
cd server && npm install
cd ../client && npm install
```

### 2. Configure environment

Copy the example env file and set your MongoDB URI:

```bash
cp server/.env.example server/.env
```

Edit `server/.env`:

```
MONGO_URI=mongodb://localhost:27017/claims-platform
PORT=5000
```

For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

### 3. Run the application

From the project root:

```bash
npm run dev
```

This starts both servers concurrently:
- **Backend:** http://localhost:5000
- **Frontend:** http://localhost:5173

Or run them separately:

```bash
# Terminal 1 — backend
cd server && npm run dev

# Terminal 2 — frontend
cd client && npm run dev
```

## Mock Login Credentials

| Role    | Email              | Password    |
|---------|--------------------|-------------|
| Patient | patient@test.com   | patient123  |
| Insurer | insurer@test.com   | insurer123  |

Authentication is mock-only — credentials are hardcoded on the server. The logged-in user's role and email are stored in React state and `localStorage`. No JWT or real auth is used.

## Core Workflow

1. **Patient** logs in → submits a claim with details and an optional document (image/PDF)
2. **Insurer** logs in → views all claims with filters → opens a claim to review
3. **Insurer** approves (with approved amount) or rejects (with comments)
4. **Patient** sees updated status and approved amount on their dashboard

## API Endpoints

| Method | Endpoint                  | Description                          |
|--------|---------------------------|--------------------------------------|
| POST   | `/api/auth/login`         | Mock login                           |
| POST   | `/api/claims`             | Create claim (multipart/form-data)   |
| GET    | `/api/claims`             | List all claims (with optional filters) |
| GET    | `/api/claims/mine?email=` | Patient's own claims                 |
| GET    | `/api/claims/:id`         | Single claim details                 |
| PATCH  | `/api/claims/:id`         | Update claim (insurer review)        |

### Query Filters (GET `/api/claims`)

- `status` — Pending | Approved | Rejected
- `minAmount` / `maxAmount` — claim amount range
- `fromDate` / `toDate` — submission date range (YYYY-MM-DD)

## Assumptions

- Mock authentication with two hardcoded users (no password hashing, no JWT)
- Uploaded files stored locally in `/server/uploads` and served statically (not cloud storage)
- MongoDB must be accessible via the `MONGO_URI` environment variable
- Frontend proxies API requests to the backend via Vite dev server proxy
