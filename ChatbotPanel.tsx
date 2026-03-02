import React, { useState, useRef, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { sendChatMessage, fetchChatHistory, sendNaturalLanguageCommand, TodoActionResponse } from '../services/chatbotApi';
import { Todo as ApiTodo } from '../services/api'; // Assuming Todo interface from main API

interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
}

interface ChatbotPanelProps {
  userId: number | null; // User ID from DashboardPage for NLP commands
  onTodoAction: (action: TodoActionResponse) => void; // Callback for todo actions
}

const ChatbotPanel: React.FC<ChatbotPanelProps> = ({ userId, onTodoAction }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let currentSessionId = localStorage.getItem('chatbotSessionId');
    if (!currentSessionId) {
      currentSessionId = uuidv4();
      localStorage.setItem('chatbotSessionId', currentSessionId);
    }
    setSessionId(currentSessionId);

    const loadHistory = async () => {
      if (currentSessionId) {
        try {
          const history = await fetchChatHistory(currentSessionId);
          setMessages(history);
        } catch (err) {
          console.error('Failed to load chat history:', err);
          setMessages([{ role: 'ai', content: 'Failed to load previous chat. Starting fresh.' }]);
        }
      }
    };
    loadHistory();
  }, []);

  useEffect(scrollToBottom, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (inputMessage.trim() === '') return;

    const userMessage: ChatMessage = { role: 'user', content: inputMessage };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    try {
      if (userId === null) {
        setMessages((prevMessages) => [...prevMessages, { role: 'ai', content: 'Please log in to use the chatbot.' }]);
        return;
      }

      // First, try to send to todo-regchat for natural language parsing
      const nlResponse = await sendNaturalLanguageCommand(userMessage.content, userId);

      if (nlResponse && nlResponse.action !== "unrecognized") {
        // If todo-regchat recognized an action, inform DashboardPage
        onTodoAction(nlResponse);
        setMessages((prevMessages) => [...prevMessages, { role: 'ai', content: nlResponse.message }]);
      } else {
        // If not a todo action, send to general chatbot
        if (sessionId) {
          const chatResponse = await sendChatMessage(sessionId, userMessage.content);
          setMessages((prevMessages) => [...prevMessages, { role: 'ai', content: chatResponse.response }]);
        } else {
          setMessages((prevMessages) => [...prevMessages, { role: 'ai', content: 'Error: Chat session not initialized.' }]);
        }
      }
    } catch (err) {
      console.error('Error sending message:', err);
      setMessages((prevMessages) => [...prevMessages, { role: 'ai', content: 'Sorry, I am having trouble connecting right now.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <button className="chatbot-toggle-button" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '✖' : '💬'}
      </button>

      <div className={`chatbot-panel ${isOpen ? 'open' : ''}`}>
        <div className="chatbot-header">
          <h3>Chatbot</h3>
          <button className="chatbot-close-button" onClick={() => setIsOpen(false)}>✖</button>
        </div>
        <div className="chatbot-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`message-bubble ${msg.role}`}>
              {msg.content}
            </div>
          ))}
          {isTyping && (
            <div className="typing-indicator show">Typing...</div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div className="chatbot-input-area">
          <input
            type="text"
            placeholder="Type your message..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSendMessage();
              }
            }}
            disabled={isTyping}
          />
          <button onClick={handleSendMessage} disabled={isTyping}>Send</button>
        </div>
      </div>
    </>
  );
};

export default ChatbotPanel;
