import React, { useState } from 'react';
import InputField from './InputField';
import PrimaryButton from './PrimaryButton';

interface AddTodoProps {
  onAddTodo: (title: string) => void;
}

const AddTodo: React.FC<AddTodoProps> = ({ onAddTodo }) => {
  const [todoTitle, setTodoTitle] = useState('');

  const handleAdd = () => {
    if (todoTitle.trim()) {
      onAddTodo(todoTitle.trim());
      setTodoTitle('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div className="glass-card" style={{ padding: 'var(--spacing-md)', marginBottom: 'var(--spacing-xl)' }}>
      <h3 style={{ marginTop: 0, marginBottom: 'var(--spacing-md)', color: 'var(--color-text-light)' }}>Add New Todo</h3>
      <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
        <InputField
          id="new-todo-title"
          placeholder="What needs to be done?"
          value={todoTitle}
          onChange={(e) => setTodoTitle(e.target.value)}
          onKeyPress={handleKeyPress}
          style={{ flexGrow: 1 }}
        />
        <PrimaryButton onClick={handleAdd}>Add Todo</PrimaryButton>
      </div>
    </div>
  );
};

export default AddTodo;