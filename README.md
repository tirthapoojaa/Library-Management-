# Library Management System

A full-stack Library Management System built with **Spring Boot** and **React**.

## Features

- View all books
- RESTful API with Spring Boot
- React frontend using Vite
- Axios for API communication
- JPA for database access
- Loading indicator while fetching data
- CORS-enabled frontend-backend integration

---

## Tech Stack

### Frontend
- React
- Vite
- Axios
- JavaScript
- CSS

### Backend
- Java
- Spring Boot
- Spring MVC
- Spring Data JPA
- Maven

### Database
- H2 Database

---

## Architecture

```text
React
   │
Axios
   │
HTTP Request
   │
Spring Boot Controller
   │
Service Layer
   │
JPA Repository
   │
H2 Database
   │
JSON Response
   │
React UI
```

---

## API

### Get All Books

```http
GET /books
```

Example Response:

```json
[
  {
    "id": 1,
    "title": "Clean Code",
    "author": "Robert C. Martin"
  },
  {
    "id": 2,
    "title": "Effective Java",
    "author": "Joshua Bloch"
  }
]
```

---

## Running the Project

### Backend

```bash
cd backend
./mvnw spring-boot:run
```

Runs on:

```
http://localhost:8080
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on:

```
http://localhost:5173
```

---

## Current Functionality

- Fetch books from the backend
- Display books in React
- Loading state during API requests
- Reusable React components
- Frontend-backend integration using Axios

---

## Future Enhancements

- Add Book
- Edit Book
- Delete Book
- Search Books
- Pagination
- User Authentication
- MySQL/PostgreSQL support
- Docker deployment

---

## Learning Outcomes

This project demonstrates:

- React fundamentals
- Component-based architecture
- REST API development
- Spring Boot and Spring MVC
- JPA and ORM
- HTTP communication using Axios
- Full-stack application development
