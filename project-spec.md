# Project Specification: Aaliya Raheem Todo Web Application

## 1. Introduction
This document outlines the comprehensive specifications for the "Aaliya Raheem Todo Web Application," a full-stack project designed to manage tasks with both backend API integration and local storage capabilities, alongside a RAG chatbot for intelligent task management. The application aims to be professional, production-ready, and adhere to modern development standards.

## 2. Core Features

### 2.1 Backend
-   **Technology Stack**: FastAPI (Python), SQLAlchemy for ORM.
-   **Authentication**: User registration and login with JWT (JSON Web Tokens).
-   **Database**: SQLite or compatible database.
-   **API Structure**: Clean, RESTful API endpoints for Todo management.
-   **Error Handling**: Proper HTTP exception handling.
-   **CORS**: Enabled for frontend integration.
-   **Modules**: `main.py`, `models.py`, `db.py`, `auth.py`, `schemas.py`, `crud.py`, `requirements.txt`, `routes/` folder.

### 2.2 Backend RegChat
-   **Technology Stack**: FastAPI (Python).
-   **Functionality**: Separate service for RAG (Retrieval-Augmented Generation) chatbot.
-   **Chat Endpoint**: Dedicated API endpoint for chat interactions.
-   **History Management**: Load and save chat history from/to the `history/` folder (JSON files).
-   **Memory Storage**: Simple memory storage for chatbot conversations.
-   **Gemini Integration**: Ready for integration with Gemini Chat API.
-   **Modularity**: Clean, modular code structure.

### 2.3 Frontend
-   **Technology Stack**: Vite + React (TypeScript).
-   **UI/UX**: Modern UI with professional color scheme, responsive layout, animated buttons, card-based Todo design.
-   **Todo Operations**: Add, Edit, Delete, Toggle Complete for Todo items.
-   **Filtering**: Filter Todos by All, Active, and Completed states.
-   **Backend Connectivity**: Fully connected to the main backend API for Todo management and user authentication.
-   **Reusable Components**: Clean and reusable React components.

### 2.4 Frontend LocalStorage
-   **Technology Stack**: Vite + React (TypeScript).
-   **Functionality**: Alternative version of the frontend.
-   **Data Storage**: Todos stored purely in browser's `localStorage`.
-   **Independence**: Works fully in the browser without backend dependency.
-   **Reusable Components**: Clean and reusable React components (shared where possible with main frontend).

### 2.5 Todo RegChat Integration
-   **User Interface**: Chatbot panel integrated directly inside the main Todo web application (frontend).
-   **Natural Language Commands**: Users can type natural language commands to manage Todos (e.g., "add a new task: buy groceries", "mark 'read book' as completed").
-   **AI Response Display**: Display AI responses from the chatbot in the UI.
-   **Conversation History**: Show conversation history within the chat panel.
-   **Action Conversion**: Convert natural language messages into corresponding Todo actions (via the `todo-regchat` service).

## 3. Project Structure
The project will adhere to the following top-level directory structure:
-   `AALIYA RAHEEM TODO WEB APPLICATION/` (Root Folder Name)
    -   `.gemini/`
    -   `.specify/`
    -   `.spec-kit/`
        -   `project-spec.md` (This file)
        -   `api-spec.md`
        -   `ui-spec.md`
        -   `database-spec.md`
    -   `backend/` (Main Backend Service)
    -   `backend-regchat/` (RAG Chatbot Service)
    -   `frontend/` (Main Frontend with Backend API Integration)
    -   `frontend-localstorage/` (Alternative Frontend with LocalStorage)
    -   `history/` (Chat Logs Storage)
    -   `todo-regchat/` (Service for converting natural language to Todo actions)

## 4. Spec Driven Development
-   All major components will have their specifications (API, UI, Database) documented in markdown files within `.spec-kit/` before implementation.
-   Implementation will strictly follow these specifications.

## 5. UI Requirements (General)
-   Modern, aesthetically pleasing layout.
-   Soft shadows and rounded corners for elements.
-   Smooth transitions and animations for user interactions.
-   Professional typography.
-   Clean spacing and margins throughout the application.

## 6. Deliverables
-   A complete, runnable project with the described folder tree.
-   Fully functional backend code.
-   Fully functional frontend code (both API-driven and LocalStorage versions).
-   Integrated Todo chatbot.
-   Clear instructions to run both backend services and both frontend applications.
-   Environment setup steps.
-   Appropriate NPM scripts (including `dev`) for frontend projects.
-   Backend commands for running (e.g., `uvicorn main:app --reload`).
-   No missing dependencies.
-   Minimal to no placeholder code in final delivery.
-   All components production-ready in terms of structure and basic functionality.
