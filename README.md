# Task Manager AI

A full-stack Task Management System built using the MERN stack (MongoDB, Express.js, React.js, Node.js).  
This application allows users to create, view, update, and delete tasks, while also providing an AI-based feature to generate suggested task descriptions and priorities from a given title.

---

## Features

- Create, read, update, and delete tasks
- Each task includes:
  - Title
  - Description
  - Status (`TODO`, `IN_PROGRESS`, `DONE`)
  - Priority (`LOW`, `MEDIUM`, `HIGH`)
- AI-powered suggestion feature for:
  - Task description
  - Task priority
- Search tasks by title
- Filter tasks by status and priority
- Summary dashboard cards for quick task overview
- Backend unit tests
- API integration tests

---

## Tech Stack

### Frontend
- React.js
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Testing
- Jest
- Supertest

---

## Project Structure

```bash
task-manager-ai/
  backend/
    src/
      config/
      controllers/
      models/
      routes/
      services/
      tests/
      app.js
      server.js
    .env
    package.json

  frontend/
    src/
      components/
      services/
      App.jsx
      App.css
      main.jsx
    package.json

  README.md
  AI_USAGE.md
  DECISION.md
````

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd task-manager-ai
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/task_manager_ai
```

Run backend:

```bash
npm run dev
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on:

```text
http://localhost:5173
```

---

## API Endpoints

### Task APIs

```text
GET    /api/tasks
GET    /api/tasks/:id
POST   /api/tasks
PUT    /api/tasks/:id
DELETE /api/tasks/:id
```

### AI API

```text
POST   /api/ai/suggest
```

---

## Testing

Run backend tests:

```bash
cd backend
npm test
```

### Includes:

* Unit tests for AI logic and controllers
* Integration test for API endpoint

---

## Notes

* The AI feature uses a mock implementation for consistent and testable behavior
* The project follows a modular structure for maintainability

