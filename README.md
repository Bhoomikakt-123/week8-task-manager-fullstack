# Week 8: Frontend-Backend Integration with React  
## Task Management Full Stack Application

A complete full stack task management application built with **React + TypeScript** for the frontend and **Spring Boot** for the backend.  
This project includes **JWT authentication, task CRUD operations, PostgreSQL integration, WebSocket setup, Docker support, and CI workflow files**.

---

## Project Structure

```text
week8-task-manager-fullstack/
│── backend/
│   ├── src/main/java/com/taskmanager/
│   │   ├── TaskManagerApplication.java
│   │   ├── config/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── security/
│   │   ├── model/
│   │   ├── dto/
│   │   ├── repository/
│   │   └── enums/
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   └── db/migration/
│   ├── Dockerfile
│   └── pom.xml
│
│── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
│── docker-compose.yml
│── .github/workflows/
│── .gitignore
└── README.md
```

---

## Features

### Backend
- Spring Boot REST API
- JWT authentication with refresh token flow
- PostgreSQL database integration
- Flyway database migration setup
- Spring Security configuration
- Task CRUD operations
- WebSocket-ready configuration
- Docker support

### Frontend
- React + TypeScript + Vite
- Login/Register UI structure
- Task dashboard
- API service layer using Axios
- Hooks for task and auth handling
- Protected route structure
- Responsive UI starter structure
- Docker support

---

## Technologies Used

### Frontend
- React
- TypeScript
- Vite
- Axios
- React Router
- Tailwind CSS / basic styling structure

### Backend
- Java 17
- Spring Boot 3
- Spring Security
- Spring Data JPA
- PostgreSQL
- Flyway
- JWT
- WebSocket
- Maven

### DevOps
- Docker
- Docker Compose
- GitHub Actions

---

## Requirements Before Running

Install these first:

### Required Software
- **Java 17**
- **Maven 3.9+**
- **Node.js 18+**
- **npm 9+**
- **PostgreSQL**
- **Git**
- **VS Code** or IntelliJ IDEA

### Optional
- Docker Desktop
- Postman

---

## How to Extract the Project

1. Download the ZIP file.
2. Extract it.
3. Open the extracted folder in **VS Code**.

---

# Backend Setup

## Step 1: Go to backend folder
```bash
cd backend
```

## Step 2: Configure PostgreSQL
Open PostgreSQL and create a database:

```sql
CREATE DATABASE taskmanager_db;
```

You may also create a user if needed:

```sql
CREATE USER taskuser WITH PASSWORD 'taskpassword';
GRANT ALL PRIVILEGES ON DATABASE taskmanager_db TO taskuser;
```

## Step 3: Check `application.yml`
Make sure your backend configuration matches your PostgreSQL setup.

Example values:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/taskmanager_db
    username: postgres
    password: postgres
  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true
```

If your local PostgreSQL username/password is different, change it there.

## Step 4: Install dependencies and run backend
```bash
mvn clean install
mvn spring-boot:run
```

## Step 5: Backend runs on
```text
http://localhost:8080
```

---

# Frontend Setup

## Step 1: Open a new terminal
Go to frontend folder:

```bash
cd frontend
```

## Step 2: Install node modules
```bash
npm install
```

## Step 3: Create environment file
Inside `frontend/`, create a file named:

```text
.env
```

Add:

```env
VITE_API_URL=http://localhost:8080/api
```

## Step 4: Run frontend
```bash
npm run dev
```

## Step 5: Frontend runs on
```text
http://localhost:5173
```

---

# Running Full Project Locally

You need **both backend and frontend running**:

### Terminal 1
```bash
cd backend
mvn spring-boot:run
```

### Terminal 2
```bash
cd frontend
npm install
npm run dev
```

Then open:

```text
http://localhost:5173
```

---

# Docker Run Instructions

## Step 1: Open project root
```bash
cd week8-task-manager-fullstack
```

## Step 2: Run all containers
```bash
docker-compose up --build
```

## Step 3: Access application
- Frontend: `http://localhost:3000` or as configured in docker-compose
- Backend: `http://localhost:8080`
- Database: `localhost:5432`

## Step 4: Stop containers
```bash
docker-compose down
```

---

# API Endpoints

## Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`

## Task APIs
- `GET /api/tasks`
- `GET /api/tasks/{id}`
- `POST /api/tasks`
- `PUT /api/tasks/{id}`
- `DELETE /api/tasks/{id}`
- `PUT /api/tasks/{id}/status`

---

# How Authentication Works

1. User registers or logs in.
2. Backend returns:
   - `accessToken`
   - `refreshToken`
3. Frontend stores tokens in local storage.
4. Frontend sends access token in:
```http
Authorization: Bearer <token>
```
5. If token expires, frontend uses refresh token to get a new access token.

---

# Database Notes

- Database used: **PostgreSQL**
- Tables are managed through **JPA + Flyway**
- Task data and user data are stored in PostgreSQL
- Migration scripts are placed in:

```text
backend/src/main/resources/db/migration/
```

---

# WebSocket Notes

WebSocket support is included for real-time updates.

Typical endpoint:
```text
ws://localhost:8080/ws
```

Can be used for:
- task status updates
- notifications
- collaborative features

---

# Testing the Project

## Backend
Run:
```bash
mvn test
```

## Frontend
Run:
```bash
npm test
```

If the template uses Vitest, run:
```bash
npm run test
```

---

# Build for Production

## Frontend build
```bash
cd frontend
npm run build
```

## Backend build
```bash
cd backend
mvn clean package
```

---

# Common Problems and Fixes

## 1. Port already in use
If `8080` or `5173` is already used, stop the other running process or change the port.

## 2. PostgreSQL connection failed
Check:
- PostgreSQL is running
- database name is correct
- username/password is correct
- port is correct

## 3. `npm install` fails
Make sure Node.js version is 18 or above:
```bash
node -v
npm -v
```

## 4. Maven build fails
Check:
```bash
java -version
mvn -version
```

Use Java 17.

## 5. CORS error
Make sure backend CORS configuration allows frontend URL such as:
```text
http://localhost:5173
```

---

# How to Push This Project to GitHub

## Step 1: Open terminal in project root
```bash
git init
```

## Step 2: Add remote repository
```bash
git remote add origin https://github.com/Bhoomikakt-123/week8-task-manager-fullstack.git
```

If origin already exists:
```bash
git remote remove origin
git remote add origin https://github.com/Bhoomikakt-123/week8-task-manager-fullstack.git
```

## Step 3: Add files
```bash
git add .
```

## Step 4: Commit
```bash
git commit -m "Initial full stack task manager project"
```

## Step 5: Push
```bash
git branch -M main
git push -u origin main
```

---

# Submission Checklist

Make sure these are included before submission:

- [x] backend folder
- [x] frontend folder
- [x] Dockerfile in backend
- [x] Dockerfile in frontend
- [x] docker-compose.yml
- [x] README.md
- [x] .gitignore
- [x] GitHub workflow files
- [x] source code files
- [x] configuration files
- [x] migration files

---

# Suggested Demo Flow

1. Start backend
2. Start frontend
3. Register a user
4. Login
5. Create a task
6. Edit task
7. Change task status
8. Delete task
9. Show database storage
10. Show API endpoints in Postman

---

# Important Note

This project is prepared as a **complete academic submission starter/full project structure**.  
Depending on your local environment, you may need to:
- update database credentials
- run `npm install`
- run `mvn clean install`
- adjust some ports if already occupied
- refine UI and business logic further if your faculty expects fully polished production behavior

---

# Author

Prepared for **Week 8: Frontend-Backend Integration with React** submission.

