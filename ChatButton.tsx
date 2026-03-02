import React from 'react';

interface ChatButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

const ChatButton: React.FC<ChatButtonProps> = ({ onClick, isOpen }) => {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'fixed',
        bottom: 'var(--spacing-xl)',
        right: 'var(--spacing-xl)',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        background: 'linear-gradient(45deg, var(--color-primary-start), var(--color-accent-cyan))',
        color: 'white',
        border: 'none',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '1.8em',
        cursor: 'pointer',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
        zIndex: 1001, // Above other content
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform += ' scale(1.05)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = isOpen ? 'rotate(45deg)' : 'rotate(0deg)')}
    >
      {isOpen ? '✖' : '💬'}
    </button>
  );
};

export default ChatButton;