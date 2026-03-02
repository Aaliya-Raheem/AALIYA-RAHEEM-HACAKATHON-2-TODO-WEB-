import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AddTodo from '../components/AddTodo';
import TodoCard from '../components/TodoCard';
import FilterTabs from '../components/FilterTabs';
import ChatButton from '../components/ChatButton';
import ChatPanel from '../components/ChatPanel';
import LoadingSkeleton from '../components/LoadingSkeleton'; // Import LoadingSkeleton

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

type FilterType = 'all' | 'active' | 'completed';

interface ChatMessage {
  text: string;
  sender: 'user' | 'bot';
}

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [currentFilter, setCurrentFilter] = useState<FilterType>('all');
  const [isChatPanelOpen, setIsChatPanelOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [isLoadingTodos, setIsLoadingTodos] = useState(true); // New loading state for todos

  useEffect(() => {
    // Simulate fetching todos
    setTimeout(() => {
      setTodos([
        { id: '1', title: 'Learn React', completed: false },
        { id: '2', title: 'Build Todo App', completed: true },
        { id: '3', title: 'Integrate Chatbot', completed: false },
      ]);
      setIsLoadingTodos(false);
    }, 1500);
  }, []);

  const handleLogout = () => {
    console.log('User logged out');
    navigate('/login');
  };

  const handleAddTodo = (title: string) => {
    const newTodo: Todo = {
      id: String(Date.now()),
      title,
      completed: false,
    };
    setTodos((prevTodos) => [...prevTodos, newTodo]);
    console.log('Todo added:', newTodo);
  };

  const handleToggleComplete = (id: string) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleEditTodo = (id: string) => {
    const todoToEdit = todos.find(todo => todo.id === id);
    if (todoToEdit) {
        const newTitle = prompt(`Edit todo:`, todoToEdit.title);
        if (newTitle !== null && newTitle.trim() !== '') {
            setTodos((prevTodos) =>
                prevTodos.map((todo) =>
                    todo.id === id ? { ...todo, title: newTitle.trim() } : todo
                )
            );
        }
    }
  };

  const handleDeleteTodo = (id: string) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    console.log('Todo deleted:', id);
  };

  const filteredTodos = useMemo(() => {
    switch (currentFilter) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo) => todo.completed);
      case 'all':
      default:
        return todos;
    }
  }, [todos, currentFilter]);

  const handleSendMessage = (text: string) => {
    const newUserMessage: ChatMessage = { text, sender: 'user' };
    setChatMessages((prevMessages) => [...prevMessages, newUserMessage]);
    setIsBotTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse: ChatMessage = {
        text: `Echo: "${text}". I'm still under development!`,
        sender: 'bot',
      };
      setChatMessages((prevMessages) => [...prevMessages, botResponse]);
      setIsBotTyping(false);
    }, 1000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%' }}>
      <Navbar appName="Todo App" userName="Aaliya" onLogout={handleLogout} />
      <main style={{
        flexGrow: 1,
        paddingTop: 'calc(var(--spacing-xl) * 4)',
        padding: 'var(--spacing-md) var(--spacing-xl)',
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto',
        boxSizing: 'border-box',
        color: 'var(--color-text-light)'
      }}>
        <h2>Welcome to your Dashboard, Aaliya!</h2>
        <AddTodo onAddTodo={handleAddTodo} />
        <FilterTabs currentFilter={currentFilter} onFilterChange={setCurrentFilter} />
        <div style={{ marginTop: 'var(--spacing-xl)' }}>
          {isLoadingTodos ? (
            <>
              <LoadingSkeleton height="50px" marginBottom="var(--spacing-sm)" />
              <LoadingSkeleton height="50px" marginBottom="var(--spacing-sm)" />
              <LoadingSkeleton height="50px" marginBottom="var(--spacing-sm)" />
            </>
          ) : filteredTodos.length === 0 ? (
            <p>No {currentFilter === 'active' ? 'active' : currentFilter === 'completed' ? 'completed' : ''} todos yet.</p>
          ) : (
            <div className="todo-list-grid">
              {filteredTodos.map((todo) => (
                <TodoCard
                  key={todo.id}
                  todo={todo}
                  onToggleComplete={handleToggleComplete}
                  onEdit={handleEditTodo}
                  onDelete={handleDeleteTodo}
                />
              ))}
            </div>
          )}
        </div>
      </main>
      <ChatButton onClick={() => setIsChatPanelOpen(!isChatPanelOpen)} isOpen={isChatPanelOpen} />
      <ChatPanel
        isOpen={isChatPanelOpen}
        onClose={() => setIsChatPanelOpen(false)}
        onSendMessage={handleSendMessage}
        messages={chatMessages}
        isBotTyping={isBotTyping}
      />
    </div>
  );
};

export default DashboardPage;