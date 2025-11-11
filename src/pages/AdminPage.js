import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import Card from '../components/common/Card';

const AdminPage = () => {
  const { user } = useAuth();

  // DUMMY: In a real application, we would check user.role === 'admin'
  // For now, we'll just display a message.

  return (
    <div className="page-container">
      <h1>Admin Dashboard</h1>
      <Card>
        <h2>Welcome, {user ? user.name : 'Admin'}!</h2>
        <p>This is the administrative area. Here you can manage users, courses, posts, and other content.</p>
        
        {/* DUMMY: Placeholder for admin functionalities */}
        <div style={{ marginTop: '2rem' }}>
          <h3>User Management</h3>
          <p>List users, change roles, deactivate accounts.</p>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <h3>Content Management</h3>
          <p>Manage courses, quizzes, posts, and handle reported content.</p>
        </div>

      </Card>
    </div>
  );
};

export default AdminPage;
