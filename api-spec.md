# API Specification: Aaliya Raheem Todo Web Application

## 1. Introduction
This document details the API specifications for the backend services of the "Aaliya Raheem Todo Web Application." It covers authentication, user management, and Todo item management.

## 2. Base URL
-   Main Backend: `/` (e.g., `http://localhost:8000`)
-   RAG Chatbot Backend: `/` (e.g., `http://localhost:8001`)

## 3. Authentication & User Endpoints

### 3.1 `POST /token` - Authenticate User & Get Token
-   **Description**: Authenticates a user with email and password, returning an access token.
-   **Request Body (form-data)**:
    -   `username` (string, required): User's email.
    -   `password` (string, required): User's password.
-   **Response (200 OK)**:
    ```json
    {
        "access_token": "eyJ...",
        "token_type": "bearer"
    }
    ```
-   **Error Responses**:
    -   `401 Unauthorized`: "Incorrect username or password"

### 3.2 `POST /users/` - Create New User
-   **Description**: Registers a new user.
-   **Request Body (JSON)**: `schemas.UserCreate`
    ```json
    {
        "email": "user@example.com",
        "password": "strongpassword"
    }
    ```
-   **Response (200 OK)**: `schemas.User` (excluding password hash)
    ```json
    {
        "id": 1,
        "email": "user@example.com",
        "is_active": true,
        "todos": []
    }
    ```
-   **Error Responses**:
    -   `400 Bad Request`: "Email already registered"

### 3.3 `GET /users/me/` - Get Current User
-   **Description**: Retrieves details of the currently authenticated user.
-   **Authentication**: Requires valid JWT in `Authorization: Bearer <token>` header.
-   **Response (200 OK)**: `schemas.User`
-   **Error Responses**:
    -   `401 Unauthorized`: "Could not validate credentials"
    -   `400 Bad Request`: "Inactive user"

## 4. Todo Endpoints (`/todos`)

### 4.1 `POST /todos/` - Create New Todo
-   **Description**: Creates a new Todo item for the authenticated user.
-   **Authentication**: Requires valid JWT.
-   **Request Body (JSON)**: `schemas.TodoCreate`
    ```json
    {
        "title": "Buy groceries",
        "description": "Milk, eggs, bread"
    }
    ```
-   **Response (200 OK)**: `schemas.Todo`
    ```json
    {
        "id": 1,
        "title": "Buy groceries",
        "description": "Milk, eggs, bread",
        "completed": false,
        "owner_id": 1
    }
    ```

### 4.2 `GET /todos/` - Get All Todos for Current User
-   **Description**: Retrieves a list of all Todo items belonging to the authenticated user.
-   **Authentication**: Requires valid JWT.
-   **Query Parameters**:
    -   `skip` (integer, optional, default: 0)
    -   `limit` (integer, optional, default: 100)
-   **Response (200 OK)**: `List[schemas.Todo]`
    ```json
    [
        {
            "id": 1,
            "title": "Buy groceries",
            "description": "Milk, eggs, bread",
            "completed": false,
            "owner_id": 1
        },
        {
            "id": 2,
            "title": "Walk the dog",
            "description": null,
            "completed": true,
            "owner_id": 1
        }
    ]
    ```

### 4.3 `GET /todos/{todo_id}` - Get Specific Todo by ID
-   **Description**: Retrieves a single Todo item by its ID, belonging to the authenticated user.
-   **Authentication**: Requires valid JWT.
-   **Path Parameters**:
    -   `todo_id` (integer, required): The ID of the Todo item.
-   **Response (200 OK)**: `schemas.Todo`
-   **Error Responses**:
    -   `404 Not Found`: "Todo not found" (if ID doesn't exist or doesn't belong to user)

### 4.4 `PUT /todos/{todo_id}` - Update Specific Todo by ID
-   **Description**: Updates an existing Todo item for the authenticated user.
-   **Authentication**: Requires valid JWT.
-   **Path Parameters**:
    -   `todo_id` (integer, required): The ID of the Todo item to update.
-   **Request Body (JSON)**: `schemas.TodoCreate` (can contain partial updates, but currently expects full object for simplicity with `TodoCreate` schema)
    ```json
    {
        "title": "Buy organic groceries",
        "description": "Organic milk, free-range eggs, whole wheat bread",
        "completed": true
    }
    ```
-   **Response (200 OK)**: `schemas.Todo` (the updated Todo item)
-   **Error Responses**:
    -   `404 Not Found`: "Todo not found"

### 4.5 `DELETE /todos/{todo_id}` - Delete Specific Todo by ID
-   **Description**: Deletes a Todo item for the authenticated user.
-   **Authentication**: Requires valid JWT.
-   **Path Parameters**:
    -   `todo_id` (integer, required): The ID of the Todo item to delete.
-   **Response (204 No Content)**: Empty response.
-   **Error Responses**:
    -   `404 Not Found`: "Todo not found"

## 5. Chatbot Endpoints (RAG Chatbot Backend)

### 5.1 `POST /chat` - Send Message to Chatbot
-   **Description**: Sends a message to the RAG chatbot and receives a response. Manages chat history by session ID.
-   **Request Body (JSON)**: `schemas.ChatRequest` (Pydantic model defined in `backend-regchat/main.py`)
    ```json
    {
        "session_id": "unique-user-session-id",
        "message": "What is on my todo list?"
    }
    ```
-   **Response (200 OK)**: `schemas.ChatResponse` (Pydantic model defined in `backend-regchat/main.py`)
    ```json
    {
        "session_id": "unique-user-session-id",
        "response": "AI response based on your message and history.",
        "history": [
            {"role": "user", "content": "Hello"},
            {"role": "ai", "content": "Hi there!"},
            {"role": "user", "content": "What is on my todo list?"},
            {"role": "ai", "content": "AI response..."}
        ]
    }
    ```

### 5.2 `GET /chat/history/{session_id}` - Get Chat History
-   **Description**: Retrieves the conversation history for a given session ID.
-   **Path Parameters**:
    -   `session_id` (string, required): The unique identifier for the chat session.
-   **Response (200 OK)**: `List[schemas.ChatMessage]`
    ```json
    [
        {"role": "user", "content": "Hello"},
        {"role": "ai", "content": "Hi there!"}
    ]
    ```
-   **Error Responses**: None (returns empty list if session history not found).
