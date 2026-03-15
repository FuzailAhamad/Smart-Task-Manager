# Smart Task Manager

## Overview

This is a simple full-stack Task Manager application built using React, Flask, and MySQL.

The application allows users to create, complete, and delete tasks while maintaining persistent storage in a relational database.

The goal of this project was to build a small, well-structured system that demonstrates clear architecture, maintainability, and correctness rather than feature complexity.

---

## Tech Stack

Frontend  
- React
- JavaScript (ES6)
- CSS (Glassmorphism UI)

Backend  
- Python
- Flask

Database  
- MySQL

ORM  
- SQLAlchemy

Communication  
- REST API
- Fetch API

---

## Architecture

The system follows a simple 3-tier architecture:

React Frontend  
⬇  
Flask REST API  
⬇  
MySQL Database

The frontend communicates with the backend through RESTful APIs, and the backend handles business logic and database operations.

---

## API Endpoints

GET /tasks  
Fetch all tasks

POST /tasks  
Create a new task

PUT /tasks/{id}  
Toggle task completion status

DELETE /tasks/{id}  
Delete a task

---

## Key Technical Decisions

### 1. Flask for Backend

Flask was chosen because it is lightweight and suitable for building simple REST APIs quickly while keeping the codebase easy to understand.

### 2. SQLAlchemy ORM

SQLAlchemy was used to interact with the MySQL database through Python objects instead of writing raw SQL queries. This improves maintainability and reduces the chances of query errors.

### 3. React for Frontend

React was used to build a responsive UI and manage application state efficiently while interacting with the backend APIs.

### 4. Simple RESTful Design

The API follows REST principles where different HTTP methods represent operations:

GET → retrieve data  
POST → create data  
PUT → update data  
DELETE → remove data

---

## Observability

Errors are returned with appropriate HTTP status codes and JSON responses so that failures can be easily diagnosed during development.

---

### Database Configuration

Update the database connection string in `backend/config.py` with your MySQL credentials before running the application.

---

## AI Usage

AI tools were used to assist with:

- UI styling improvements
- Code structure suggestions
- minor debugging assistance

All generated code was manually reviewed and tested before integration.

---

## Future Improvements

- User authentication
- Task categories
- Pagination for large task lists
- Unit tests for backend API
- Docker containerization