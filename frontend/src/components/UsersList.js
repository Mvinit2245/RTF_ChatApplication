import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function UsersList() {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get('http://localhost:5001/api/users', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUsers(res.data))
      .catch(() => alert('Failed to load users'));
  }, [token]);

  return (
    <div style={styles.sidebar}>
      <h3 style={styles.heading}>Chats</h3>
      {users.length === 0 ? (
        <p style={styles.noUsers}>No users found</p>
      ) : (
        <div style={styles.userList}>
          {users.map((user) => (
            <div
              key={user.id}
              style={styles.userRow}
              onClick={() => navigate(`/chat?user=${user.id}`)}
            >
              <img
                src={`https://api.dicebear.com/7.x/thumbs/svg?seed=${user.username}`}
                alt="avatar"
                style={styles.avatar}
              />
              <div style={styles.userInfo}>
                <span style={styles.username}>{user.username}</span>
                <span style={styles.lastMessage}>Click to start chat</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  sidebar: {
    width: '300px',
    height: '100vh',
    backgroundColor: '#fff',
    borderRight: '1px solid #e5e7eb',
    display: 'flex',
    flexDirection: 'column',
  },
  heading: {
    padding: '15px',
    borderBottom: '1px solid #e5e7eb',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#1f2937',
  },
  noUsers: {
    textAlign: 'center',
    color: '#9ca3af',
    marginTop: '20px',
    fontStyle: 'italic',
  },
  userList: {
    flex: 1,
    overflowY: 'auto',
  },
  userRow: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 15px',
    cursor: 'pointer',
    transition: 'background 0.2s ease',
  },
  userRowHover: {
    backgroundColor: '#f3f4f6',
  },
  avatar: {
    width: '45px',
    height: '45px',
    borderRadius: '50%',
    marginRight: '12px',
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  username: {
    fontWeight: '600',
    color: '#111827',
    fontSize: '15px',
  },
  lastMessage: {
    fontSize: '13px',
    color: '#6b7280',
  },
};

export default UsersList;
