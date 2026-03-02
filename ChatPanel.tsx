import React, { useState, useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import InputField from './InputField';
import PrimaryButton from './PrimaryButton';

interface ChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSendMessage: (message: string) => void;
  messages: { text: string; sender: 'user' | 'bot' }[];
  isBotTyping: boolean;
}

const ChatPanel: React.FC<ChatPanelProps> = ({ isOpen, onClose, onSendMessage, messages, isBotTyping }) => {
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSend = () => {
    if (inputMessage.trim()) {
      onSendMessage(inputMessage.trim());
      setInputMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages, isBotTyping]);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 'var(--spacing-xl)',
        right: isOpen ? 'var(--spacing-xl)' : '-350px', // Slide in/out
        width: '350px',
        height: '500px',
        background: 'rgba(255, 255, 255, 0.1)', // Glass effect
        backdropFilter: 'blur(10px)',
        borderRadius: 'var(--border-radius-lg)',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid var(--color-border-light)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'right 0.3s ease-in-out',
        zIndex: 1000,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: 'var(--spacing-md)',
          borderBottom: '1px solid var(--color-border-light)',
          color: 'var(--color-text-light)',
        }}
      >
        <h4 style={{ margin: 0 }}>Todo AI Assistant</h4>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-text-light)',
            fontSize: '1.2em',
            cursor: 'pointer',
          }}
        >
          ✖
        </button>
      </div>

      <div
        style={{
          flexGrow: 1,
          overflowY: 'auto',
          padding: 'var(--spacing-md)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {messages.map((msg, index) => (
          <MessageBubble key={index} message={msg} />
        ))}
        {isBotTyping && (
          <MessageBubble message={{ text: 'Typing...', sender: 'bot' }} />
        )}
        <div ref={messagesEndRef} />
      </div>

      <div
        style={{
          padding: 'var(--spacing-md)',
          borderTop: '1px solid var(--color-border-light)',
          display: 'flex',
          gap: 'var(--spacing-sm)',
        }}
      >
        <InputField
          id="chat-input"
          placeholder="Type a message..."
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          style={{ flexGrow: 1 }}
        />
        <PrimaryButton onClick={handleSend}>Send</PrimaryButton>
      </div>
    </div>
  );
};

export default ChatPanel;