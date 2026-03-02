# UI Specification: Aaliya Raheem Todo Web Application

## 1. Introduction
This document outlines the user interface (UI) specifications for the "Aaliya Raheem Todo Web Application." The goal is to create a modern, responsive, and intuitive user experience with a professional aesthetic, smooth animations, and clear typography.

## 2. General Design Principles
-   **Modern Aesthetic**: Clean lines, subtle gradients, and a contemporary color palette.
-   **Professional Colors**: Harmonious and accessible color scheme.
-   **Responsive Layout**: Adapts seamlessly across various screen sizes (mobile, tablet, desktop).
-   **Soft Shadows & Rounded Corners**: Applied to cards, buttons, and input fields for a friendly, modern feel.
-   **Smooth Transitions & Animations**: Subtle animations for state changes (e.g., adding/deleting a todo, marking complete, button hovers, filter changes) to enhance user feedback and engagement.
-   **Professional Typography**: Clear, legible fonts with a well-defined typographic scale for headings, body text, and UI elements.
-   **Clean Spacing & Margins**: Consistent use of whitespace to improve readability and visual hierarchy.

## 3. Core Components

### 3.1 Layout
-   **App Container**: Centralized content area with a maximum width, centered on larger screens.
-   **Header**: Application title and potentially user authentication status (e.g., "Welcome, [User Email]" or "Login/Register" buttons).
-   **Main Content Area**: Houses the Todo list, input forms, and filters.
-   **Chatbot Panel**: Collapsible/toggleable sidebar or overlay for the RAG chatbot integration.

### 3.2 User Authentication (Login/Register)
-   **Forms**: Clean, simple forms with input fields for email and password.
-   **Buttons**: Clear "Login" and "Register" buttons with hover/active states.
-   **Error Messages**: Visually distinct and clear feedback for validation errors or incorrect credentials.

### 3.3 Todo Input Form
-   **Input Field**: Text input for new Todo title.
-   **Add Button**: Animated button to add a new Todo.
-   **Optional Description**: A way to add an optional description (e.g., a small text area or expandable input).

### 3.4 Todo List
-   **Card-based Design**: Each Todo item presented as a distinct card.
-   **Todo Card Elements**:
    -   **Checkbox/Toggle**: To mark a Todo as completed/incomplete. Animated state change.
    -   **Title**: Display of the Todo title.
    -   **Description**: Optional display of the Todo description (possibly collapsed by default).
    -   **Edit Button**: Icon-based button to enter edit mode for a Todo.
    -   **Delete Button**: Icon-based button to remove a Todo.
-   **State Indicators**: Visual cues for completed Todos (e.g., strikethrough text, faded appearance, different background color).

### 3.5 Todo Filters
-   **Filter Buttons/Tabs**: "All", "Active", "Completed" options.
-   **Active State**: Clear visual indication of the currently selected filter.
-   **Animations**: Smooth transition or highlight when changing filters.

### 3.6 Chatbot Panel (Todo RegChat Integration)
-   **Toggle Button**: A prominent button to show/hide the chatbot panel.
-   **Chat Window**:
    -   **Message Display Area**: Scrollable area showing conversation history.
    -   **Message Bubbles**: Distinct styling for user messages and AI responses.
    -   **Input Field**: Text area for typing messages to the chatbot.
    -   **Send Button**: To send the message.
-   **AI Response Integration**: AI responses that translate to Todo actions should be clearly displayed, and the corresponding Todo list should update in real-time.

## 4. Frontend LocalStorage Specifics
-   The UI components will largely mirror the main frontend.
-   The key difference will be the absence of login/registration. The application will directly load and save todos from/to `localStorage`.
-   The chatbot integration will likely be absent or simplified if not directly integrated with its own API for this version.

## 5. Responsiveness
-   **Breakpoints**: Design will consider common device breakpoints (e.g., 576px, 768px, 992px, 1200px).
-   **Flexibility**: Use flexible box (flexbox) and grid layouts for robust responsiveness.
-   **Typography**: Font sizes will adjust based on screen size.

## 6. Animations and Transitions
-   **Button Hovers**: Subtle background color changes or slight scaling.
-   **Todo Item Entry/Exit**: Fade-in/fade-out or slide animations when adding/removing todos.
-   **Checkbox Toggle**: Visual feedback (e.g., a small animation) when toggling completion status.
-   **Filter Changes**: Smooth content filtering animation.
