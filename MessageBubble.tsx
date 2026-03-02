import React from 'react';

interface MessageBubbleProps {
  message: {
    text: string;
    sender: 'user' | 'bot';
  };
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.sender === 'user';

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        marginBottom: 'var(--spacing-sm)',
      }}
    >
      <div
        style={{
          maxWidth: '70%',
          padding: 'var(--spacing-sm) var(--spacing-md)',
          borderRadius: 'var(--border-radius-md)',
          background: isUser ? 'var(--color-accent-cyan)' : 'rgba(255, 255, 255, 0.2)',
          color: 'white',
          boxShadow: 'var(--shadow-sm)',
          wordBreak: 'break-word',
        }}
      >
        {message.text}
      </div>
    </div>
  );
};

export default MessageBubble;