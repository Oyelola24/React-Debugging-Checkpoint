import React, { useState, useEffect } from 'react';

function Counter({ count, onIncrement, onReset }) {
  // BUG 1: Unnecessary local state that duplicates prop
  const [localCount, setLocalCount] = useState(count);
  
  // BUG 2: useEffect with missing dependency causing stale closure
  useEffect(() => {
    setLocalCount(count);
  }, []); // Missing count dependency

  // BUG 3: Incorrect prop validation
  if (typeof count !== 'number') {
    console.error('Count prop must be a number');
    return null; // This will cause component to disappear
  }

  // BUG 4: Unnecessary re-renders due to local state
  const handleLocalIncrement = () => {
    setLocalCount(prev => prev + 1);
  };

  return (
    <div className="counter">
      <h3>Counter: {localCount}</h3>
      <p>Prop value: {count}</p>
      <div>
        <button className="button" onClick={onIncrement}>
          Increment (Prop)
        </button>
        <button className="button" onClick={handleLocalIncrement}>
          Increment (Local)
        </button>
        <button className="button" onClick={onReset}>
          Reset
        </button>
      </div>
      <div style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
        <p>Debug Info:</p>
        <p>Local Count: {localCount}</p>
        <p>Prop Count: {count}</p>
        <p>Props: {JSON.stringify({ count, onIncrement: typeof onIncrement, onReset: typeof onReset })}</p>
      </div>
    </div>
  );
}

export default Counter;
