import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaHome, FaUsers, FaMusic, FaTrophy, FaUpload, FaChartBar, FaSignOutAlt } from 'react-icons/fa';

const DrawerMenu = ({ isOpen, onClose }) => {
  const { currentUser, logout } = useAuth();
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: <FaHome />, path: '/' },
    { name: 'Users', icon: <FaUsers />, path: '/users', adminOnly: true },
    { name: 'Songs', icon: <FaMusic />, path: '/songs' },
    { name: 'Competitions', icon: <FaTrophy />, path: '/competitions', adminOnly: true },
    { name: 'Upload', icon: <FaUpload />, path: '/upload' },
    { name: 'Leaderboard', icon: <FaChartBar />, path: '/leaderboard' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div style={isOpen ? styles.overlay : styles.hidden}>
      <div style={styles.backdrop} onClick={onClose} />
      
      <div style={styles.drawer}>
        <div style={styles.header}>
          <div style={styles.logo}>KariNation</div>
          {currentUser && (
            <div style={styles.userInfo}>
              <div style={styles.userEmail}>{currentUser.email}</div>
              <div style={styles.userRole}>{currentUser.role === 'SuperUser' ? 'Administrator' : 'User'}</div>
            </div>
          )}
        </div>
        
        <nav style={styles.nav}>
          {menuItems.map((item) => {
            if (item.adminOnly && currentUser?.role !== 'SuperUser') return null;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  ...styles.navItem,
                  ...(isActive(item.path) && styles.activeNavItem)
                }}
                onClick={onClose}
              >
                <span style={styles.navIcon}>{item.icon}</span>
                <span style={styles.navText}>{item.name}</span>
              </Link>
            );
          })}
        </nav>
        
        <div style={styles.footer}>
          <button 
            onClick={() => {
              onClose();
              logout();
            }}
            style={styles.logoutButton}
          >
            <FaSignOutAlt style={styles.logoutIcon} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  hidden: {
    display: 'none',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  drawer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: '280px',
    backgroundColor: '#1a202c',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 1001,
  },
  header: {
    padding: '24px',
    borderBottom: '1px solid #2d3748',
  },
  logo: {
    fontSize: '20px',
    fontWeight: '700',
    marginBottom: '8px',
  },
  userInfo: {
    fontSize: '14px',
  },
  userEmail: {
    fontWeight: '600',
    marginBottom: '4px',
  },
  userRole: {
    color: '#a0aec0',
    fontSize: '12px',
  },
  nav: {
    flex: 1,
    padding: '16px 0',
    overflowY: 'auto',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '14px 24px',
    color: '#cbd5e0',
    textDecoration: 'none',
    transition: 'background-color 0.2s',
  },
  activeNavItem: {
    backgroundColor: '#2d3748',
    borderLeft: '4px solid #4299e1',
    color: 'white',
  },
  navIcon: {
    marginRight: '16px',
    fontSize: '18px',
  },
  navText: {
    fontSize: '16px',
    fontWeight: '500',
  },
  footer: {
    padding: '16px 24px',
    borderTop: '1px solid #2d3748',
  },
  logoutButton: {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    padding: '12px',
    backgroundColor: 'transparent',
    color: '#cbd5e0',
    border: 'none',
    fontSize: '16px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'color 0.2s',
    '&:hover': {
      color: 'white',
    }
  },
  logoutIcon: {
    marginRight: '12px',
    fontSize: '18px',
  },
};

export default DrawerMenu;