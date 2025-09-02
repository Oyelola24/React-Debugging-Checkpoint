import React, { useState, useEffect } from 'react';

function TodoList({ todos, onAddTodo, onToggleTodo, onDeleteTodo }) {
  // BUG 1: Local state that duplicates props
  const [localTodos, setLocalTodos] = useState(todos);
  const [newTodoText, setNewTodoText] = useState('');
  const [error, setError] = useState('');

  // BUG 2: Missing dependency causing stale data
  useEffect(() => {
    setLocalTodos(todos);
  }, []); // Missing todos dependency

  // BUG 3: Incorrect form submission handling
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!newTodoText.trim()) {
      setError('Todo text cannot be empty');
      return;
    }

    // BUG: Calling parent function but also updating local state
    onAddTodo(newTodoText);
    setLocalTodos(prev => [
      ...prev,
      {
        id: Date.now(), // BUG: Could cause duplicate IDs
        text: newTodoText.trim(),
        completed: false
      }
    ]);
    
    setNewTodoText('');
    setError('');
  };

  // BUG 4: Incorrect toggle handling
  const handleToggle = (todoId) => {
    onToggleTodo(todoId);
    // BUG: Updating local state immediately without waiting for parent
    setLocalTodos(prev => 
      prev.map(todo => 
        todo.id === todoId 
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // BUG 5: Incorrect delete handling
  const handleDelete = (todoId) => {
    onDeleteTodo(todoId);
    // BUG: Updating local state immediately without waiting for parent
    setLocalTodos(prev => prev.filter(todo => todo.id !== todoId));
  };

  // BUG 6: Missing input validation
  const handleInputChange = (e) => {
    setNewTodoText(e.target.value);
    if (error) setError(''); // Clear error on input change
  };

  return (
    <div>
      <h3>Todo List ({localTodos.length} items)</h3>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          className="input"
          type="text"
          value={newTodoText}
          onChange={handleInputChange}
          placeholder="Add new todo..."
          style={{ width: '300px' }}
        />
        <button className="button" type="submit">
          Add Todo
        </button>
      </form>

      {error && (
        <div style={{ color: 'red', marginBottom: '10px' }}>
          {error}
        </div>
      )}

      <ul className="user-list">
        {localTodos.map(todo => (
          <li 
            key={todo.id} 
            className="user-item"
            style={{ 
              textDecoration: todo.completed ? 'line-through' : 'none',
              opacity: todo.completed ? 0.7 : 1
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggle(todo.id)}
                style={{ marginRight: '10px' }}
              />
              <span>{todo.text}</span>
            </div>
            <button 
              className="button danger" 
              onClick={() => handleDelete(todo.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {localTodos.length === 0 && (
        <p style={{ color: '#666', fontStyle: 'italic' }}>
          No todos yet. Add one above!
        </p>
      )}

      <div style={{ marginTop: '20px', fontSize: '12px', color: '#666' }}>
        <p>Debug Info:</p>
        <p>Local Todos Count: {localTodos.length}</p>
        <p>Props Todos Count: {todos.length}</p>
        <p>New Todo Text: "{newTodoText}"</p>
        <p>Error: "{error}"</p>
        <p>Completed Todos: {localTodos.filter(t => t.completed).length}</p>
      </div>
    </div>
  );
}

export default TodoList;
