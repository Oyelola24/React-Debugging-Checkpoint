import React, { useState, useEffect } from 'react';

function DebugPanel({ appState }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [renderCount, setRenderCount] = useState(0);

  // Track component re-renders
  useEffect(() => {
    setRenderCount(prev => prev + 1);
  });

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="component-card">
      <h2>🔧 Debug Panel</h2>
      <button 
        className="button" 
        onClick={toggleExpanded}
        style={{ marginBottom: '15px' }}
      >
        {isExpanded ? 'Collapse' : 'Expand'} Debug Info
      </button>

      {isExpanded && (
        <div>
          <div style={{ marginBottom: '20px' }}>
            <h4>Component Info</h4>
            <p><strong>Render Count:</strong> {renderCount}</p>
            <p><strong>Last Updated:</strong> {new Date().toLocaleTimeString()}</p>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h4>App State</h4>
            <div style={{ 
              backgroundColor: '#f5f5f5', 
              padding: '10px', 
              borderRadius: '4px',
              fontFamily: 'monospace',
              fontSize: '12px',
              maxHeight: '300px',
              overflow: 'auto'
            }}>
              <pre>{JSON.stringify(appState, null, 2)}</pre>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h4>State Summary</h4>
            <ul style={{ textAlign: 'left' }}>
              <li><strong>Users:</strong> {appState.users.length} total</li>
              <li><strong>Active Users:</strong> {appState.users.filter(u => u.active).length}</li>
              <li><strong>Counter:</strong> {appState.counter}</li>
              <li><strong>Todos:</strong> {appState.todos.length} total</li>
              <li><strong>Completed Todos:</strong> {appState.todos.filter(t => t.completed).length}</li>
            </ul>
          </div>

          <div>
            <h4>Debugging Tips</h4>
            <ul style={{ textAlign: 'left', fontSize: '14px' }}>
              <li>Use React Developer Tools to inspect component state</li>
              <li>Check the Console for any error messages</li>
              <li>Compare local state vs props in each component</li>
              <li>Look for infinite re-renders in the Profiler</li>
              <li>Inspect the component tree for unexpected behavior</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default DebugPanel;
