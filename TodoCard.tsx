import React from 'react';

interface TodoCardProps {
  todo: {
    id: string;
    title: string;
    completed: boolean;
  };
  onToggleComplete: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoCard: React.FC<TodoCardProps> = ({ todo, onToggleComplete, onEdit, onDelete }) => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'var(--color-card-bg)',
        borderRadius: 'var(--border-radius-md)',
        padding: 'var(--spacing-md) var(--spacing-lg)',
        marginBottom: 'var(--spacing-sm)',
        boxShadow: 'var(--shadow-sm)',
        borderLeft: todo.completed ? '5px solid #4CAF50' : '5px solid var(--color-accent-cyan)', // Color accent border
        transition: 'all 0.3s ease',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px) scale(1.01)')} // Hover lift and scale animation
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0) scale(1)')}
    >
      <div style={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleComplete(todo.id)}
          style={{ marginRight: 'var(--spacing-md)', transform: 'scale(1.2)' }}
        />
        <span
          style={{
            textDecoration: todo.completed ? 'line-through' : 'none',
            color: todo.completed ? 'rgba(255, 255, 255, 0.6)' : 'var(--color-text-light)',
            fontSize: '1.1em',
            flexGrow: 1,
          }}
        >
          {todo.title}
        </span>
        {todo.completed && (
          <span
            style={{
              marginLeft: 'var(--spacing-md)',
              padding: 'var(--spacing-xs) var(--spacing-sm)',
              borderRadius: 'var(--border-radius-sm)',
              background: '#4CAF50', // Green for completed
              fontSize: '0.8em',
              fontWeight: 'var(--font-weight-medium)',
            }}
          >
            Completed
          </span>
        )}
      </div>

      <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
        <button
          onClick={() => onEdit(todo.id)}
          style={{ background: 'none', border: 'none', color: 'var(--color-accent-cyan)', cursor: 'pointer', padding: 'var(--spacing-xs)' }}
          title="Edit Todo"
        >
          ✏️ {/* Edit Icon */}
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          style={{ background: 'none', border: 'none', color: '#f44336', cursor: 'pointer', padding: 'var(--spacing-xs)' }} // Red for delete
          title="Delete Todo"
        >
          🗑️ {/* Delete Icon */}
        </button>
      </div>
    </div>
  );
};

export default TodoCard;