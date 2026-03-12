# Task Portal (MERN-style) — Assignment

This repo contains a minimal Task Management Portal with:
- Backend: Next.js API routes (backend/)
- Frontend: Vite + React (frontend/)
- Database: MongoDB (connect via `MONGODB_URI`)

Features:
- Add Task (title required, description optional)
- View Tasks (list, created date, status)
- Mark Task Completed / toggle
- Filter (All / Pending / Completed)
- User authentication (email/password, JWT)

Run (development)

1. Start MongoDB (local or Atlas). Set `MONGODB_URI` and `JWT_SECRET` in environment.

2. Start backend:

```bash
cd backend
npm install
npm run dev
```

3. Start frontend:

```bash
cd frontend
npm install
npm run dev
```

By default frontend calls API at `http://localhost:3001/api`. Set `VITE_API_BASE` to change.

API Design (NON AI GENERATED)
- POST /api/auth/register — body: { email, password, name } — returns { token, user }
- POST /api/auth/login — body: { email, password } — returns { token, user }
- GET /api/tasks?status=all|pending|completed — Authorization: Bearer <token> — returns tasks for authenticated user
- POST /api/tasks — Authorization: Bearer <token> — body: { title, description } — creates a task
- PATCH /api/tasks/:id — Authorization: Bearer <token> — body: { status: 'pending'|'completed' } — updates task status

State Management (NON AI GENERATED)
- Frontend uses a React Context `AuthContext` (frontend/src/contexts/AuthContext.jsx) to store `user`, `token`, and provide `authFetch` helper.
- Components call `authFetch` to interact with protected APIs. LocalStorage used to persist token and user.

AI Prompts Used

1) Project scaffold prompt (used to generate initial files):

"Generate a minimal MERN-style project scaffold: Next.js API-only backend providing JWT auth and task CRUD; Vite React frontend with login/register, add/view tasks, toggle status and filters. Use MongoDB, bcrypt for passwords, jsonwebtoken for tokens. Keep code minimal and clear."

2) API route implementation prompt (used to write handlers):

"Write Next.js API route handlers for register, login, and tasks (GET/POST and PATCH). Authenticate using Bearer JWT. Use mongodb native driver and a shared connection helper. Return sensible HTTP status codes."

3) Frontend prompt (used to build React components):

"Create a small Vite React app with an `AuthContext` that stores JWT token and user in localStorage. Add Login, Register, AddTask, TaskList components that call the Next.js API. Implement simple filtering and status toggle."

What AI generated vs what I modified

- AI-generated: initial scaffolding and code snippets for API and frontend components.
- Modified/Reviewed by me (NON AI GENERATED):
  - API design and route signatures.
  - State-management approach and `AuthContext` implementation details.
  - Integrations between frontend and backend (endpoint paths, headers). 

Notes
- This is a minimal implementation intended for the assignment. For production, add input validation, rate limiting, CSRF protections, secure cookie storage for tokens, and proper error handling.
