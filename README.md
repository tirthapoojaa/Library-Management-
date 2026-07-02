# Library Management System

A full-stack Library Management System built with a Spring Boot REST API and a React/Vite frontend.

The app lets users view books, add new books, and search books by author. The backend stores data in an in-memory H2 database, so the seed data is recreated whenever the backend restarts.

## Project Structure

```text
.
├── bookapp/        # Spring Boot backend API
├── library-ui/     # React + Vite frontend
└── README.md       # Project documentation
```

## Tech Stack

### Backend

- Java 17 project configuration
- Spring Boot
- Spring Web MVC
- Spring Data JPA
- Jakarta Bean Validation
- H2 in-memory database
- Maven Wrapper

### Frontend

- React
- Vite
- Axios
- JavaScript
- CSS

## Features

- View all books
- Add a book with title, author, and year
- Validate required title and author fields
- Validate that year is a positive number
- Search books by author name
- Show loading state while fetching books
- Show saving state while adding a book
- Show validation errors returned by the backend
- Display a no-results message for empty searches
- Enable frontend-backend communication with CORS

## Architecture

```text
React UI
   |
   | Axios HTTP requests
   v
Spring Boot Controller
   |
   | Spring Data JPA repository
   v
H2 in-memory database
```

Current note: `BookService` exists in the backend, but `BookController` currently calls `BookRepository` directly.

## Backend Overview

Backend source code is in `bookapp/`.

Important files:

- `src/main/java/com/example/bookapp/BookappApplication.java`
  - Spring Boot application entry point.
- `src/main/java/com/example/bookapp/model/Book.java`
  - JPA entity for a book.
  - Fields: `id`, `title`, `author`, `year`.
  - The Java `year` field is mapped to the database column `published_year`.
- `src/main/java/com/example/bookapp/repository/BookRepository.java`
  - Spring Data JPA repository.
  - Provides built-in CRUD methods.
  - Adds `findByAuthorContainingIgnoreCase(String author)` for author search.
- `src/main/java/com/example/bookapp/controller/BookController.java`
  - REST controller for `/books`.
  - Handles list, create, and author search requests.
- `src/main/resources/application.properties`
  - H2 database and JPA configuration.
- `src/main/resources/data.sql`
  - Inserts seed books when the app starts.

## Frontend Overview

Frontend source code is in `library-ui/`.

Important files:

- `src/main.jsx`
  - React entry point.
- `src/App.jsx`
  - Main app shell.
- `src/components/BookList.jsx`
  - Fetches books from the backend.
  - Handles add-book form state.
  - Handles author search.
  - Shows loading, saving, validation, and empty-result states.
- `src/components/BookCard.jsx`
  - Displays one book.
- `src/App.css`
  - Main app styling.

## API Reference

The backend runs on `http://localhost:8080` by default.

### Get All Books

```http
GET /books
```

Example:

```bash
curl http://localhost:8080/books
```

Example response:

```json
[
  {
    "id": 1,
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "year": 2008
  },
  {
    "id": 2,
    "title": "Effective Java",
    "author": "Joshua Bloch",
    "year": 2018
  }
]
```

### Add Book

```http
POST /books
Content-Type: application/json
```

Example:

```bash
curl -X POST http://localhost:8080/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Domain-Driven Design","author":"Eric Evans","year":2003}'
```

Example response:

```json
{
  "id": 4,
  "title": "Domain-Driven Design",
  "author": "Eric Evans",
  "year": 2003
}
```

Validation error example:

```json
{
  "title": "Title is required",
  "author": "Author is required"
}
```

### Search By Author

```http
GET /books/search?author={authorName}
```

Example:

```bash
curl "http://localhost:8080/books/search?author=martin"
```

If matching books are found, the API returns `200 OK` with a JSON array.

If no matching books are found, the API returns `404 Not Found`.

## Database

The project uses H2 in-memory storage:

```properties
spring.datasource.url=jdbc:h2:mem:testdb
spring.jpa.hibernate.ddl-auto=create
spring.sql.init.mode=always
```

Because the database is in memory:

- Added books exist only while the backend process is running.
- Restarting the backend recreates the schema.
- Restarting the backend reloads the seed rows from `data.sql`.

The H2 console is enabled at:

```text
http://localhost:8080/h2-console
```

Connection settings:

```text
JDBC URL: jdbc:h2:mem:testdb
User: sa
Password: leave blank
```

## Running The Project

Open two terminal windows: one for the backend and one for the frontend.

### 1. Start Backend

```bash
cd bookapp
./mvnw spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 2. Start Frontend

Install dependencies the first time:

```bash
cd library-ui
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Build And Test

### Backend Tests

```bash
cd bookapp
./mvnw test
```

### Frontend Build

```bash
cd library-ui
npm run build
```

### Frontend Lint

```bash
cd library-ui
npm run lint
```

## Seed Data

The backend starts with these books from `bookapp/src/main/resources/data.sql`:

- Clean Code, Robert C. Martin, 2008
- Effective Java, Joshua Bloch, 2018
- Spring in Action, Craig Walls, 2022

## CORS

The backend allows requests from the Vite development server:

```java
@CrossOrigin(origins = "http://localhost:5173")
```

If the frontend runs on a different port, update the CORS origin in `BookController`.

## Common Troubleshooting

### Backend is not reachable from frontend

Check that the backend is running:

```bash
curl http://localhost:8080/books
```

If that fails, start the backend from `bookapp/`.

### Frontend shows no books

Make sure:

- Backend is running on port `8080`.
- Frontend is running on port `5173`.
- CORS origin in `BookController` matches the frontend URL.

### Added books disappear

This is expected. The app uses an in-memory H2 database, so data resets when the backend restarts.

### Port already in use

Another process may already be using port `8080` or `5173`. Stop the existing process or run the app on another port.

## Future Enhancements

- Use the service layer consistently from the controller
- Add get-by-id endpoint
- Add update-book endpoint
- Add delete-book endpoint
- Add pagination and sorting
- Add persistent database support such as PostgreSQL or MySQL
- Add authentication and user roles
- Add backend integration tests for API behavior
- Add frontend tests for form and search behavior
- Add Docker setup for local development

## Learning Outcomes

This project demonstrates:

- Building REST APIs with Spring Boot
- Mapping Java entities with JPA
- Using Spring Data repositories
- Validating request data
- Returning JSON responses
- Connecting React to a backend with Axios
- Managing React component state
- Handling loading, error, and empty-result UI states
- Working with an in-memory development database
