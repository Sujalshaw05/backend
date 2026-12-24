# Task Manegment API Contract

Base URL : /api/v1

## 1. Create Task

POST /tasks

Request Body:
{
  "title": "Learn Express",
  "description": "Practice API development"
}

Success Response: 201 Created

{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Express",
    "description": "Practice API development",
    "completed": false
  }
}

Error Responses:
- 400 Bad Request
- 500 Internal Server Error

## 2. Get All Tasks

GET /tasks

Success Response: 200 OK

{
  "success": true,
  "data": []
}

Error Responses:
- 500 Internal Server Error

## 3. Get Task By ID

GET /tasks/:id

Success Response: 200 OK

{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Express",
    "description": "Practice API development",
    "completed": false
  }
}

Error Responses:
- 400 Bad Request
- 404 Not Found
- 500 Internal Server Error

## 4. Update Task

PUT /tasks/:id

Request Body:
{
  "title": "Learn Express Advanced",
  "description": "Build REST APIs",
  "completed": true
}

Success Response: 200 OK

{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Express Advanced",
    "description": "Build REST APIs",
    "completed": true
  }
}

Error Responses:
- 400 Bad Request
- 404 Not Found
- 500 Internal Server Error

## 5. Delete Task

DELETE /tasks/:id

Success Response: 200 OK

{
  "success": true,
  "message": "Task deleted successfully"
}

Error Responses:
- 400 Bad Request
- 404 Not Found
- 500 Internal Server Error
