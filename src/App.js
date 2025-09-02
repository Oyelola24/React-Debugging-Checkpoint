import React, { useState, useEffect } from 'react';
import UserList from './components/UserList';
import Counter from './components/Counter';
import TodoList from './components/TodoList';
import DebugPanel from './components/DebugPanel';
import './App.css';

function App() {
  // BUG 1: Missing dependency in useEffect causing infinite re-renders
  const [appState, setAppState] = useState({
    users: [
      { id: 1, name: 'John Doe', email: 'john@example.com', active: true },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', active: false },
      { id: 3, name: 'Bob Johnson', email: 'bob@example.com', active: true }
    ],
    counter: 0,
    todos: [
      { id: 1, text: 'Learn React', completed: false },
      { id: 2, text: 'Practice Debugging', completed: true },
      { id: 3, text: 'Build Projects', completed: false }
    ]
  });

  // BUG 2: Missing dependency array causing infinite re-renders
  useEffect(() => {
    console.log('App state updated:', appState);
    // This will cause infinite re-renders because appState is not in dependency array
  });

  // BUG 3: Incorrect state update - mutating state directly
  const updateUser = (userId, updates) => {
    const userIndex = appState.users.findIndex(user => user.id === userId);
    if (userIndex !== -1) {
      appState.users[userIndex] = { ...appState.users[userIndex], ...updates };
      setAppState({ ...appState }); // This won't trigger re-render properly
    }
  };

  // BUG 4: Incorrect counter increment
  const incrementCounter = () => {
    setAppState(prevState => ({
      ...prevState,
      counter: prevState.counter + 1
    }));
    // BUG: Setting state again immediately after
    setAppState(prevState => ({
      ...prevState,
      counter: prevState.counter + 1
    }));
  };

  // BUG 5: Missing error handling in addTodo
  const addTodo = (text) => {
    if (!text.trim()) {
      return; // Should show error message
    }
    const newTodo = {
      id: Date.now(), // BUG: Could cause duplicate IDs
      text: text.trim(),
      completed: false
    };
    setAppState(prevState => ({
      ...prevState,
      todos: [...prevState.todos, newTodo]
    }));
  };

  // BUG 6: Incorrect todo toggle logic
  const toggleTodo = (todoId) => {
    setAppState(prevState => ({
      ...prevState,
      todos: prevState.todos.map(todo => 
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
      )
    }));
    // BUG: Setting state again which will override the previous change
    setAppState(prevState => ({
      ...prevState,
      todos: prevState.todos.map(todo => 
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
      )
    }));
  };

  return (
    <div className="App">
      <div className="container">
        <h1>React Debugging Checkpoint</h1>
        
        <div className="debug-info">
          <h2>🐛 Debugging Instructions</h2>
          <p>This application contains several intentional bugs. Use React Developer Tools to:</p>
          <ul>
            <li>Inspect component state and props</li>
            <li>Identify infinite re-renders</li>
            <li>Find incorrect state updates</li>
            <li>Debug component behavior</li>
          </ul>
        </div>

        <div className="bug-list">
          <h3>🔍 Known Issues to Find:</h3>
          <ol>
            <li>Infinite re-renders in App component</li>
            <li>User updates not working properly</li>
            <li>Counter incrementing by 2 instead of 1</li>
            <li>Todo toggle not working correctly</li>
            <li>Missing error handling</li>
            <li>Potential duplicate IDs</li>
          </ol>
        </div>

        <div className="component-card">
          <h2>Counter Component</h2>
          <Counter 
            count={appState.counter} 
            onIncrement={incrementCounter}
            onReset={() => setAppState(prevState => ({ ...prevState, counter: 0 }))}
          />
        </div>

        <div className="component-card">
          <h2>User Management</h2>
          <UserList 
            users={appState.users} 
            onUpdateUser={updateUser}
            onDeleteUser={(userId) => {
              setAppState(prevState => ({
                ...prevState,
                users: prevState.users.filter(user => user.id !== userId)
              }));
            }}
          />
        </div>

        <div className="component-card">
          <h2>Todo List</h2>
          <TodoList 
            todos={appState.todos}
            onAddTodo={addTodo}
            onToggleTodo={toggleTodo}
            onDeleteTodo={(todoId) => {
              setAppState(prevState => ({
                ...prevState,
                todos: prevState.todos.filter(todo => todo.id !== todoId)
              }));
            }}
          />
        </div>

        <DebugPanel appState={appState} />
      </div>
    </div>
  );
}

export default App;
