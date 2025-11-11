import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import Card from '../components/common/Card';

const DashboardPage = () => {
  const { user } = useAuth();

  return (
    <div className="page-container">
      <h1>Dashboard</h1>
      <Card>
        <h2>Welcome, {user ? user.name : 'Guest'}!</h2>
        <p>This is your personal dashboard. Here you will find your enrolled courses, recent activity, and progress.</p>
        
        {/* DUMMY: Placeholder content for the dashboard */}
        <div style={{ marginTop: '2rem' }}>
          <h3>My Courses</h3>
          <p>You have no enrolled courses yet.</p>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <h3>My Activity</h3>
          <p>No recent activity.</p>
        </div>

      </Card>
    </div>
  );
};

export default DashboardPage;
