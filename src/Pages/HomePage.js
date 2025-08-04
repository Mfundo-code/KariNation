import React from 'react';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { currentUser } = useAuth();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Admin Dashboard</h1>
      <div style={styles.welcome}>
        <p>Welcome back, <strong>{currentUser?.email}</strong></p>
        <p>Role: <strong>{currentUser?.role === 'SuperUser' ? 'Administrator' : 'User'}</strong></p>
      </div>
      
      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <h3>Total Users</h3>
          <p style={styles.statValue}>1,250</p>
        </div>
        <div style={styles.statCard}>
          <h3>Songs Uploaded</h3>
          <p style={styles.statValue}>4,320</p>
        </div>
        <div style={styles.statCard}>
          <h3>Active Competitions</h3>
          <p style={styles.statValue}>12</p>
        </div>
      </div>
      
      <div style={styles.recentActivity}>
        <h2>Recent Activity</h2>
        <ul style={styles.activityList}>
          <li style={styles.activityItem}>User "john@example.com" uploaded a new song</li>
          <li style={styles.activityItem}>Competition "Summer Hits 2023" started</li>
          <li style={styles.activityItem}>5 new users registered</li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '24px'
  },
  title: {
    marginBottom: '24px',
    color: '#2d3748'
  },
  welcome: {
    backgroundColor: '#ebf8ff',
    padding: '16px',
    borderRadius: '8px',
    borderLeft: '4px solid #3182ce',
    marginBottom: '24px'
  },
  statsContainer: {
    display: 'flex',
    gap: '20px',
    marginBottom: '32px',
    flexWrap: 'wrap'
  },
  statCard: {
    flex: '1',
    minWidth: '200px',
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    textAlign: 'center'
  },
  statValue: {
    fontSize: '24px',
    fontWeight: '700',
    marginTop: '8px'
  },
  recentActivity: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    marginBottom: '24px'
  },
  activityList: {
    listStyleType: 'none',
    padding: 0
  },
  activityItem: {
    padding: '10px 0',
    borderBottom: '1px solid #e2e8f0'
  }
};

export default HomePage;