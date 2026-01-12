## Task Management System

![System Architecture](System_Architecture_Diagram.svg)

### Docker / containerisation

1. Navigate to the project:

   - Run the file **build.ps1** with the PowerShell and lets the **Docker** do the works.

   - The API will start on `http://localhost:5000`.
   - The UI will start on `http://localhost:8080`.

SQLServer database `Tasks` and default user will be created automatically when the API started.

### Backend (.NET) API (implemented in `TaskManagement.Api`)

- **Technology**

  - .NET Core Web API with controllers.
  - EF Core with SQLServer (`tasks.db` file) for persistence.
  - CORS configuration
  - Authentication and Authorization configuration

- **Tasks endpoints**

  - `GET /api/Tasks` → returns all tasks.
  - `GET /api/Tasks/{id}` → returns a single task by id.
  - `POST /api/Tasks` → creates a new task.
  - `PUT /api/Tasks/{id}` → updates an existing task.
  - `DELETE /api/Tasks/{id}` → deletes a task.

  Data model (conceptually):

  - **TaskModel**
    - `id: number`
    - `title: string` (required, max 200)
    - `description?: string` (max 2000)
    - `priority: number`
    - `status: "Open" | "Completed"`
    - `createdAt: DateTime`
    - `modifiedAt: DateTime`

- **Authentication endpoint**
  - `POST /api/auth/login`
    - Body: `{ "username": "string", "password": "string" }`
    - Response: jwt token - `{ "auth_token": "string", "expires_in": "number", "jti": "string"}`.

## Task Management System – React Frontend

This is a responsive React frontend for a simple Task Management System. It supports:

- **Task CRUD**: create, view, update, delete tasks.
- **Filtering**: view all, open, or completed tasks.
- **Grouping, drag, drop**: group by column header using Kendo UI trial version.
- **Authentication**: login flow with jwt validation.
- **API integration**: designed to talk to a .NET Core backend via REST APIs.
- **Containerisation**: Dockerfile for production deployment.

### Tech stack

- **React 18** with **TypeScript**
- **Vite** for dev/build
- **React Router** for routing
- **Context API** for task and auth state
- **Axios** for HTTP calls

---

- `src/main.tsx` – React entrypoint, wraps app with `BrowserRouter`, `AuthProvider`, `TaskProvider`.
- `src/App.tsx` – Routes and private route handling.
- `src/state/TaskContext.tsx` – Task state, CRUD operations, filtering logic.
- `src/state/AuthContext.tsx` – Optional authentication state and helpers.
- `src/utils/taskApi.ts` – Axios-based API client for tasks (`/api/tasks`).
- `src/utils/authApi.ts` – Axios-based API client for login (`/api/auth/login`).
- `src/pages/TaskPage.tsx` – Main task listing / create / filter page.
- `src/pages/LoginPage.tsx` – Login form page (used when auth is enforced).
- `src/components/Layout.tsx` – App shell and header.
- `src/components/TaskList.tsx` – Task list and item rendering.
- `src/components/TaskGrid.tsx` – Task grid and item grouping.
- `src/components/TaskForm.tsx` – Add / edit task form.
- `src/components/TaskFilters.tsx` – Status filter controls.
- `src/styles.css` – Global, responsive styles.

### Authentication

- After login successful:
- The JWT token is added to the `Authorization` header for every request.

### Unit tests

- Run the file **test_run.ps1** with the PowerShell and observe the result.
