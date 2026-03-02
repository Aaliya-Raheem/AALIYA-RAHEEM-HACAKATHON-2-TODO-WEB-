from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Dict
import json
import os
from datetime import datetime

# Placeholder for Gemini Chat API - replace with actual SDK integration
class GeminiChatAPI:
    def send_message(self, message: str, history: List[Dict]) -> str:
        # Simulate a Gemini response
        response = f"AI response to: {message}"
        if history:
            response += f" (Based on history: {len(history)} previous turns)"
        return response

# Configuration
HISTORY_FOLDER = os.path.join(os.getcwd(), "..", "history") # Relative to project root
if not os.path.exists(HISTORY_FOLDER):
    os.makedirs(HISTORY_FOLDER)

app = FastAPI()
gemini_api = GeminiChatAPI()

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    session_id: str
    message: str

class ChatResponse(BaseModel):
    session_id: str
    response: str
    history: List[ChatMessage]

def load_chat_history(session_id: str) -> List[ChatMessage]:
    history_file = os.path.join(HISTORY_FOLDER, f"{session_id}.json")
    if os.path.exists(history_file):
        with open(history_file, 'r') as f:
            try:
                return [ChatMessage(**msg) for msg in json.load(f)]
            except json.JSONDecodeError:
                return []
    return []

def save_chat_history(session_id: str, history: List[ChatMessage]):
    history_file = os.path.join(HISTORY_FOLDER, f"{session_id}.json")
    with open(history_file, 'w') as f:
        json.dump([msg.dict() for msg in history], f, indent=4)

@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    session_id = request.session_id
    user_message = request.message

    # Load history
    chat_history = load_chat_history(session_id)

    # Add user message to history
    chat_history.append(ChatMessage(role="user", content=user_message))

    # Get AI response (using placeholder Gemini API)
    ai_response_content = gemini_api.send_message(user_message, chat_history)

    # Add AI response to history
    chat_history.append(ChatMessage(role="ai", content=ai_response_content))

    # Save updated history
    save_chat_history(session_id, chat_history)

    return ChatResponse(
        session_id=session_id,
        response=ai_response_content,
        history=chat_history
    )

@app.get("/chat/history/{session_id}", response_model=List[ChatMessage])
async def get_chat_history(session_id: str):
    return load_chat_history(session_id)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001) # Running on a different port than main backend
