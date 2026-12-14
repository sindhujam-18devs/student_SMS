# Professional Student Management System

A complete full-stack student management application built with React, Vite, Express, PostgreSQL, and Render-ready deployment configuration.

## Project architecture

```text
student_SMS/
├── frontend/                 React + Vite client
│   └── src/
│       ├── components/       Layout and reusable student form
│       ├── context/          JWT login state
│       ├── pages/            Dashboard, list, profile, add/edit
│       ├── api.js            REST API client
│       └── styles.css        Responsive application styles
├── backend/                  Express REST API
│   └── src/
│       ├── config/           PostgreSQL pool
│       ├── controllers/      HTTP response handling
│       ├── middleware/       Auth, validation, errors
│       ├── routes/           Auth and student routes
│       └── services/         Parameterized SQL queries
├── database/schema.sql       Tables, constraints, indexes, demo admin
├── render.yaml               Render infrastructure blueprint
└── package.json              Root development scripts
```

## Features

- JWT login with bcrypt password hashing.
- Responsive sidebar and mobile navigation.
- PostgreSQL-backed dashboard totals, active count, department counts, and recent students.
- Add, view, edit, delete, search, and filter student records.
- Form validation, loading states, error states, and confirmation before deletion.
- Parameterized SQL, CORS allowlist, environment variables, and consistent HTTP errors.

## Local setup

### 1. Install PostgreSQL

Create the database and apply the schema:

```powershell
psql -U postgres -c "CREATE DATABASE student_management_db;"
psql -U postgres -d student_management_db -f database/schema.sql
```

If PostgreSQL is installed on a non-default host or port, change `DATABASE_URL`.

### 2. Install dependencies

From the project root:

```powershell
npm install
npm run install:all
```

### 3. Configure environment variables

Copy `.env.example` to `.env` in the root, and copy each package's example:

```powershell
Copy-Item .env.example .env
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Set `DATABASE_URL`, `CLIENT_URL`, `JWT_SECRET`, and `VITE_API_URL`.

### 4. Run locally

```powershell
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

Demo login:

- Email: `admin@studentms.local`
- Password: `admin123`

## API endpoints

All student endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive JWT |
| GET | `/api/students/stats` | Dashboard statistics |
| POST | `/api/students` | Create student |
| GET | `/api/students` | List students |
| GET | `/api/students/:id` | Get student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

The `GET /api/students` endpoint accepts optional `search`, `department`, `status`, and `year` query parameters.

## Test CRUD operations

The integration test uses a real PostgreSQL database and creates/deletes a temporary record:

```powershell
cd backend
npm test
```

The test requires the schema to be applied and the demo admin account to exist.

## Production build

```powershell
npm run build
```

The frontend build is written to `frontend/dist`.

## Deploy to Render

1. Push this project to GitHub.
2. In Render, create a PostgreSQL database named `student_management_db`.
3. Apply `database/schema.sql` to that database using Render's PostgreSQL shell or a local `psql` connection.
4. Create a Blueprint from the GitHub repository. `render.yaml` defines the API and static frontend services.
5. Set the API `DATABASE_URL` to the Render PostgreSQL internal connection string.
6. Set API `CLIENT_URL` to the final frontend URL.
7. Set frontend `VITE_API_URL` to `https://<api-service>.onrender.com/api`.
8. Deploy. Render rebuilds the frontend after the API URL is configured.

For a static frontend, ensure the host rewrites unknown routes to `/index.html` so React Router pages work on refresh.
