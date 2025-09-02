import React, { useState } from 'react';

function UserList({ users, onUpdateUser, onDeleteUser }) {
  // BUG 1: Local state that should be derived from props
  const [localUsers, setLocalUsers] = useState(users);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', email: '' });

  // BUG 2: Missing dependency in useEffect causing stale data
  React.useEffect(() => {
    setLocalUsers(users);
  }, []); // Missing users dependency

  // BUG 3: Incorrect form handling - mutating state directly
  const handleEdit = (user) => {
    setEditingId(user.id);
    setEditForm({ name: user.name, email: user.email });
  };

  // BUG 4: Incorrect update logic - not using the callback properly
  const handleSave = () => {
    if (editingId) {
      onUpdateUser(editingId, editForm);
      // BUG: Not waiting for parent update, just updating local state
      setLocalUsers(prev => 
        prev.map(user => 
          user.id === editingId 
            ? { ...user, ...editForm }
            : user
        )
      );
      setEditingId(null);
      setEditForm({ name: '', email: '' });
    }
  };

  // BUG 5: Missing validation
  const handleInputChange = (field, value) => {
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  // BUG 6: Incorrect delete handling
  const handleDelete = (userId) => {
    onDeleteUser(userId);
    // BUG: Not waiting for parent update, just updating local state
    setLocalUsers(prev => prev.filter(user => user.id !== userId));
  };

  return (
    <div>
      <h3>Users ({localUsers.length})</h3>
      <ul className="user-list">
        {localUsers.map(user => (
          <li key={user.id} className="user-item">
            {editingId === user.id ? (
              <div>
                <input
                  className="input"
                  type="text"
                  value={editForm.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Name"
                />
                <input
                  className="input"
                  type="email"
                  value={editForm.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Email"
                />
                <button className="button" onClick={handleSave}>
                  Save
                </button>
                <button 
                  className="button" 
                  onClick={() => setEditingId(null)}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div>
                <span>
                  <strong>{user.name}</strong> ({user.email})
                  <span style={{ 
                    color: user.active ? 'green' : 'red',
                    marginLeft: '10px'
                  }}>
                    {user.active ? 'Active' : 'Inactive'}
                  </span>
                </span>
                <div>
                  <button 
                    className="button" 
                    onClick={() => handleEdit(user)}
                  >
                    Edit
                  </button>
                  <button 
                    className="button danger" 
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
      
      <div style={{ marginTop: '20px', fontSize: '12px', color: '#666' }}>
        <p>Debug Info:</p>
        <p>Local Users Count: {localUsers.length}</p>
        <p>Props Users Count: {users.length}</p>
        <p>Editing ID: {editingId}</p>
        <p>Edit Form: {JSON.stringify(editForm)}</p>
      </div>
    </div>
  );
}

export default UserList;
