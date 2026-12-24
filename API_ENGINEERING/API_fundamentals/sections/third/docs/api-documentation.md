# Task Management API Documentation

## Base URL

http://localhost:3000/api/v1

## 1. Create Task

POST /tasks

Description:
Creates a new task.

Request Body:
{
  "title": "Learn Express",
  "description": "Build REST APIs"
}

Success Response: 201 Created

{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Express",
    "description": "Build REST APIs",
    "completed": false
  }
}

Possible Errors:
- 400: Invalid request data
- 500: Internal server error

---

## 2. Get All Tasks

GET /tasks

Description:
Returns all available tasks.

Success Response: 200 OK

{
  "success": true,
  "data": []
}

Possible Errors:
- 500: Internal server error

---

## 3. Get Task By ID

GET /tasks/:id

Description:
Returns a task using its ID.

Path Parameters:
- id: Unique task identifier (integer)

Success Response: 200 OK

{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Express",
    "description": "Build REST APIs",
    "completed": false
  }
}

Possible Errors:
- 400: Invalid task ID
- 404: Task not found
- 500: Internal server error

---

## 4. Update Task

PUT /tasks/:id

Description:
Updates an existing task.

Path Parameters:
- id: Unique task identifier (integer)

Request Body:
{
  "title": "Learn Advanced Express",
  "description": "Build production APIs",
  "completed": true
}

Success Response: 200 OK

{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Advanced Express",
    "description": "Build production APIs",
    "completed": true
  }
}

Possible Errors:
- 400: Invalid request
- 404: Task not found
- 500: Internal server error

---

## 5. Delete Task

DELETE /tasks/:id

Description:
Deletes an existing task.

Path Parameters:
- id: Unique task identifier (integer)

Success Response: 200 OK

{
  "success": true,
  "message": "Task deleted successfully"
}

Possible Errors:
- 400: Invalid task ID
- 404: Task not found
- 500: Internal server error