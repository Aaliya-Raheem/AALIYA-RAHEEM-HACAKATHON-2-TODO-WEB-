const API_BASE_URL = 'http://localhost:8000'; // Main Backend URL

interface User {
  id: number;
  email: string;
  is_active: boolean;
}

interface Todo {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  owner_id: number; // Correctly added owner_id
}

interface TokenResponse {
  access_token: string;
  token_type: string;
}

interface APIError {
  detail: string;
}

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  if (token) {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    };
  }
  return {
    'Content-Type': 'application/json',
  };
};

// --- Authentication API Calls ---

export const loginUser = async (email: string, password: string): Promise<TokenResponse> => {
  const formData = new URLSearchParams();
  formData.append('username', email);
  formData.append('password', password);

  const response = await fetch(`${API_BASE_URL}/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: formData.toString(),
  });

  if (!response.ok) {
    const errorData: APIError = await response.json();
    throw new Error(errorData.detail || 'Login failed');
  }
  return response.json();
};

export const signupUser = async (name: string, email: string, password: string): Promise<User> => {
  const response = await fetch(`${API_BASE_URL}/users/`, {
    method: 'POST',
    headers: getAuthHeaders(), // No auth needed for signup
    body: JSON.stringify({ name, email, password }),
  });

  if (!response.ok) {
    const errorData: APIError = await response.json();
    throw new Error(errorData.detail || 'Signup failed');
  }
  return response.json();
};

export const fetchCurrentUser = async (): Promise<User> => {
  const response = await fetch(`${API_BASE_URL}/users/me/`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const errorData: APIError = await response.json();
    throw new Error(errorData.detail || 'Failed to fetch current user');
  }
  return response.json();
};

// --- Todo API Calls ---

export const fetchTodos = async (): Promise<Todo[]> => {
  const response = await fetch(`${API_BASE_URL}/todos/`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const errorData: APIError = await response.json();
    throw new Error(errorData.detail || 'Failed to fetch todos');
  }
  return response.json();
};

export const addTodo = async (title: string, description?: string): Promise<Todo> => {
  const response = await fetch(`${API_BASE_URL}/todos/`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ title, description }),
  });

  if (!response.ok) {
    const errorData: APIError = await response.json();
    throw new Error(errorData.detail || 'Failed to add todo');
  }
  return response.json();
};

export const updateTodo = async (id: number, title: string, description?: string, completed?: boolean): Promise<Todo> => {
  const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify({ title, description, completed }),
  });

  if (!response.ok) {
    const errorData: APIError = await response.json();
    throw new Error(errorData.detail || 'Failed to update todo');
  }
  return response.json();
};

export const deleteTodo = async (id: number): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const errorData: APIError = await response.json();
    throw new Error(errorData.detail || 'Failed to delete todo');
  }
};
