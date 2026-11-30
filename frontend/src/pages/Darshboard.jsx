import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{"name":"Guest"}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'Arial' }}>
      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Welcome, {user.name} 👋</h2>
        <button onClick={handleLogout} style={{ background: 'red', color: 'white', padding: '8px 15px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      <p>UCU Lost & Found Dashboard</p>

      {/* 3 Boxes */}
      <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
        <div style={{ flex: 1, background: '#ffe0e0', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
          <h3>🔴 Lost Items</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>0</p>
        </div>
        <div style={{ flex: 1, background: '#e0ffe0', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
          <h3>🟢 Found Items</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>0</p>
        </div>
        <div style={{ flex: 1, background: '#e0e0ff', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
          <h3>📋 My Reports</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>0</p>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
        <button onClick={() => navigate('/report-lost')} style={{ flex: 1, padding: '15px', background: '#007bff', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
          Report Lost Item
        </button>
        <button onClick={() => navigate('/report-found')} style={{ flex: 1, padding: '15px', background: 'green', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
          Report Found Item
        </button>
      </div>
    </div>
  );
}

export default Dashboard;