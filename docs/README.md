# To-Do List Backend API

A RESTful To-Do List Backend API built using **Node.js**, **Express.js**, and **MongoDB**. This project was developed as part of the **CodSoft Backend Development Internship (Task 3)**.

## Features

- Create a new task
- Retrieve all tasks
- Retrieve a task by ID
- Update an existing task
- Delete a task
- Mark tasks as completed or pending
- Search tasks by title
- Filter tasks by completion status
- Request validation using Zod
- Centralized error handling
- Interactive API documentation using Swagger UI

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Zod
- Swagger UI
- Morgan
- CORS
- Dotenv

## Project Structure

```
.
├── docs
│   └── swagger.yaml
├── src
│   ├── config
│   │   └── db.js
│   ├── controllers
│   │   └── task.controller.js
│   ├── middleware
│   │   ├── error.middleware.js
│   │   └── validate.js
│   ├── models
│   │   └── task.model.js
│   ├── routes
│   │   └── task.routes.js
│   ├── validations
│   │   └── task.validation.js
│   ├── app.js
│   └── server.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Installation

### Clone the repository

```bash
git clone https://github.com/your-username/CODSOFT_TASK3.git
cd CODSOFT_TASK3
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file in the project root.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### Start the development server

```bash
npm run dev
```

The server will start at:

```
http://localhost:5000
```

## API Documentation

Swagger UI is available at:

```
http://localhost:5000/api-docs
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Search Tasks

```
GET /api/tasks?search=meeting
```

### Filter by Completion Status

```
GET /api/tasks?completed=true
```

### Search and Filter Together

```
GET /api/tasks?search=meeting&completed=false
```

## Example Request

### Create Task

```http
POST /api/tasks
```

```json
{
  "title": "Complete CodSoft Task",
  "description": "Build the To-Do Backend API",
  "completed": false
}
```

## Example Response

```json
{
  "_id": "...",
  "title": "Complete CodSoft Task",
  "description": "Build the To-Do Backend API",
  "completed": false,
  "createdAt": "...",
  "updatedAt": "..."
}
```

## Validation

- Title is required
- Title must be between 3 and 100 characters
- Description cannot exceed 500 characters

## Author

**Darshan B N**

## Internship

This project was developed as part of the **CodSoft Backend Development Internship (Task 3 - To-Do List Backend)**.

