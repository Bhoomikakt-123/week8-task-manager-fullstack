# Week 8 - Task Management Full Stack Application

A complete full stack task manager with React + TypeScript frontend and Spring Boot backend. It includes JWT authentication, refresh tokens, task CRUD, drag-and-drop task board, WebSocket task updates, PostgreSQL, Flyway migrations, Docker support, and starter tests.

## Project Structure

```text
week8-task-manager-fullstack/
├── backend/
├── frontend/
├── docker-compose.yml
├── .github/workflows/ci.yml
├── .gitignore
└── README.md
```

## Features

### Backend
- Spring Boot 3 + Java 17
- Spring Security + JWT auth
- Refresh token support
- Task CRUD REST APIs
- PostgreSQL + Flyway
- STOMP WebSocket task updates
- Validation and global exception handling
- Swagger / OpenAPI

### Frontend
- React 18 + TypeScript + Vite
- React Router
- Axios API layer
- Context API for auth and tasks
- Drag and drop board using `@dnd-kit/core`
- Login and registration pages
- Protected routes
- WebSocket real-time refresh
- Responsive UI with custom CSS

## Quick Start

### Run with Docker

```bash
docker-compose up --build
```

Apps:
- Frontend: http://localhost:3000
- Backend: http://localhost:8080
- Swagger: http://localhost:8080/swagger-ui/index.html

### Manual Run

#### Backend
```bash
cd backend
mvn spring-boot:run
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Default Test User
Register a new user from the UI or call the register endpoint first.

## Main API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`

### Tasks
- `GET /api/tasks`
- `GET /api/tasks/{id}`
- `POST /api/tasks`
- `PUT /api/tasks/{id}`
- `DELETE /api/tasks/{id}`
- `PUT /api/tasks/{id}/status`

### WebSocket
- Endpoint: `/ws`
- Topic: `/topic/tasks`

## Environment Variables

### Backend
Use `backend/.env.example` as reference:
- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`
- `JWT_SECRET`
- `JWT_EXPIRATION_MS`
- `JWT_REFRESH_EXPIRATION_MS`
- `FRONTEND_URL`

### Frontend
Use `frontend/.env.example` as reference:
- `VITE_API_URL`
- `VITE_WS_URL`

## Submission Notes
This package includes all requested folders, source files, config files, Docker setup, CI workflow, and starter tests so you can unzip and work directly in VS Code.
