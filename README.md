# Task-Flow

Task-Flow is a single-user personal task manager built for the AcmeAI Fellowship technical assignment. It supports viewing, creating, editing, prioritizing, completing/uncompleting, deleting, and filtering tasks through a React frontend and an Express REST API backed by SQLite.

## Tech stack

- Frontend: React, TypeScript, Vite, custom CSS
- Backend: Node.js, Express, sql.js
- Database: SQLite file persisted through sql.js
- Tests: Node test runner + Supertest

## Prerequisites

- Node.js 20 or 22 LTS recommended
- npm 10 or newer

## Project structure

```text
task-flow/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   ├── tests/
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── types/
│   │   └── App.tsx
│   ├── .env.example
│   └── package.json
└── README.md
```

## Local setup

1. Clone the repository and enter it.
2. Install root helper dependencies:

   ```bash
   npm install
   ```

3. Install frontend and backend dependencies:

   ```bash
   npm run install:all
   ```

4. Create backend environment file:

   ```bash
   cp backend/.env.example backend/.env
   ```

5. Create frontend environment file:

   ```bash
   cp frontend/.env.example frontend/.env
   ```

6. Start both apps:

   ```bash
   npm run dev
   ```

7. Open the frontend at `http://localhost:3000`. The backend runs at `http://localhost:5000`.

## Database setup and seeding

No manual database setup is required. On backend startup, the app creates `backend/data/taskflow.sqlite` and initializes the `tasks` table if it does not already exist. This version uses `sql.js`, so it avoids native SQLite compilation problems on Windows.

The app intentionally starts without seed tasks so reviewers can verify the create flow. To reset local data, stop the backend and delete `backend/data/taskflow.sqlite`.

## API endpoints

All API responses are JSON and follow this shape:

```json
{ "success": true, "data": {} }
```

Errors follow this shape:

```json
{ "success": false, "error": { "message": "Validation failed.", "details": {} } }
```

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | List all tasks |
| GET | `/api/tasks?status=pending` | List pending tasks |
| GET | `/api/tasks?status=completed` | List completed tasks |
| POST | `/api/tasks` | Create a task with `{ "title": "...", "description": "...", "priority": "medium" }` |
| PUT | `/api/tasks/:id` | Update title, description, priority, or status |
| PATCH | `/api/tasks/:id/toggle` | Toggle pending/completed |
| DELETE | `/api/tasks/:id` | Delete a task |

## Run tests

```bash
npm test
```

The included backend tests cover validation, create, update, toggle, delete, and 404 behavior.

## Deploy Frontend to GitHub Pages

GitHub Pages can host the React frontend only. The Express API and SQLite database still need a backend host such as Render, Railway, or another Node-capable service.

1. Host the backend somewhere and copy its API base URL, for example:

   ```text
   https://your-backend.example.com/api
   ```

2. In GitHub, open the repository settings:

   ```text
   Settings > Secrets and variables > Actions > Variables
   ```

3. Add a repository variable:

   ```text
   VITE_API_BASE_URL=https://your-backend.example.com/api
   ```

4. Enable GitHub Pages:

   ```text
   Settings > Pages > Source > GitHub Actions
   ```

5. Push to `main`. The workflow deploys the frontend to:

   ```text
   https://moon145-iut.github.io/task_assess/
   ```

## Assignment compliance checklist

- Real database persistence: SQLite, not localStorage or in-memory arrays.
- Required schema fields: `id`, `title`, `description`, `priority`, `status`, `created_at`, `updated_at`.
- Required REST endpoints: implemented under `/api/tasks`.
- JSON responses with meaningful status codes: `200`, `201`, `400`, `404`, and `500`.
- Frontend communicates with backend only through HTTP `fetch` calls.
- Frontend and backend validation reject empty task titles and show a visible error.
- UI includes visible task list, title/priority/status/creation date, create form, edit mechanism, checkbox toggle, delete confirmation, and pending/completed visual distinction.
- Bonus filter bar is included for All, Pending, and Completed.
- Custom CSS and responsive layout are included.
- Environment variables are documented in `.env.example` files. Do not commit real `.env` files.

## AI assistance disclosure

AI assistance was used to refactor and document this project. Every part of the code should be reviewed and understood before submission.

# task_assess
