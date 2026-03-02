const CHATBOT_API_BASE_URL = 'http://localhost:8001'; // RAG Chatbot Backend URL
const TODO_REGCHAT_API_BASE_URL = 'http://localhost:8002'; // Todo RegChat Backend URL

interface ChatMessage {
    role: 'user' | 'ai';
    content: string;
}

interface ChatRequest {
    session_id: string;
    message: string;
}

interface ChatResponse {
    session_id: string;
    response: string;
    history: ChatMessage[];
}

interface NaturalLanguageCommandRequest {
    command: string;
    user_id: number;
}

interface TodoActionResponse {
    action: string; // e.g., "add_todo", "complete_todo", "list_todos"
    details: any; // Details specific to the action, e.g., {"title": "Buy milk"}
    message: string; // A human-readable message about the action
}

interface APIError {
    detail: string;
}

// --- Chatbot API Calls ---

export const sendChatMessage = async (sessionId: string, message: string): Promise<ChatResponse> => {
    const response = await fetch(`${CHATBOT_API_BASE_URL}/chat`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ session_id: sessionId, message: message }),
    });

    if (!response.ok) {
        const errorData: APIError = await response.json();
        throw new Error(errorData.detail || 'Failed to send message to chatbot');
    }
    return response.json();
};

export const fetchChatHistory = async (sessionId: string): Promise<ChatMessage[]> => {
    const response = await fetch(`${CHATBOT_API_BASE_URL}/chat/history/${sessionId}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        const errorData: APIError = await response.json();
        throw new Error(errorData.detail || 'Failed to fetch chat history');
    }
    return response.json();
};

// --- Todo RegChat API Calls ---

export const sendNaturalLanguageCommand = async (command: string, userId: number): Promise<TodoActionResponse> => {
    const response = await fetch(`${TODO_REGCHAT_API_BASE_URL}/parse_command`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ command: command, user_id: userId }),
    });

    if (!response.ok) {
        const errorData: APIError = await response.json();
        throw new Error(errorData.detail || 'Failed to send natural language command');
    }
    return response.json();
};