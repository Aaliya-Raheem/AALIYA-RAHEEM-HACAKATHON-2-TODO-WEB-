# Database Specification: Aaliya Raheem Todo Web Application

## 1. Introduction
This document defines the database schema for the "Aaliya Raheem Todo Web Application." The primary database is SQLite, utilized through SQLAlchemy ORM.

## 2. Entities and Relationships

### 2.1 User Entity (`users` table)
Represents a user of the application.
-   **Table Name**: `users`
-   **Fields**:
    -   `id` (Integer, Primary Key, Indexed): Unique identifier for the user.
    -   `email` (String, Unique, Indexed): User's email address, used for login. Must be unique.
    -   `hashed_password` (String): Hashed password for security.
    -   `is_active` (Boolean, Default: True): Indicates if the user account is active.
-   **Relationships**:
    -   One-to-Many with `Todo`: A user can have multiple Todo items. (back-populated as `todos` in `User` model).

### 2.2 Todo Entity (`todos` table)
Represents a single Todo item.
-   **Table Name**: `todos`
-   **Fields**:
    -   `id` (Integer, Primary Key, Indexed): Unique identifier for the Todo item.
    -   `title` (String, Indexed): The main title or description of the Todo.
    -   `description` (String, Indexed, Nullable): Optional detailed description for the Todo.
    -   `completed` (Boolean, Default: False): Status of the Todo item (completed or not).
    -   `owner_id` (Integer, Foreign Key to `users.id`): Links the Todo item to its owning user.
-   **Relationships**:
    -   Many-to-One with `User`: A Todo item belongs to one user. (back-populated as `owner` in `Todo` model).

## 3. Database Management
-   **ORM**: SQLAlchemy is used to define and interact with the database models.
-   **Migration**: For production environments, Alembic (or similar) would be used for schema migrations. For this hackathon, `Base.metadata.create_all(bind=engine)` is used for initial schema creation.
-   **Connection**: SQLite database file (`./sql_app.db`) will be created in the `backend` directory.

## 4. Example SQLAlchemy Models (from `models.py`)

```python
from sqlalchemy import Boolean, Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship

from .db import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_active = Column(Boolean, default=True)

    todos = relationship("Todo", back_populates="owner")

class Todo(Base):
    __tablename__ = "todos"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(String, index=True)
    completed = Column(Boolean, default=False)
    owner_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", back_populates="todos")
```
