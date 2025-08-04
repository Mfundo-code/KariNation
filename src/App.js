import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PlayerProvider } from './context/PlayerContext';
import DrawerMenu from './components/DrawerMenu';
import Player from './components/Player';
import HomePage from './Pages/HomePage';
import UsersPage from './Pages/UsersPage';
import SongsPage from './Pages/SongsPage';
import CompetitionPage from './Pages/CompetitionPage';
import UploadPage from './Pages/UploadPage';
import LeaderboardPage from './Pages/LeaderboardPage';
import LoginPage from './Pages/Auth/LoginPage';

function AppContent() {
  const { currentUser } = useAuth();
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const navigate = useNavigate();

  const toggleDrawer = () => setDrawerOpen(!drawerOpen);

  if (!currentUser) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <DrawerMenu isOpen={drawerOpen} onClose={toggleDrawer} />
      
      <div style={{ flex: 1, padding: '24px', marginLeft: drawerOpen ? '280px' : 0 }}>
        <button onClick={toggleDrawer} style={styles.menuButton}>
          ☰
        </button>
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/songs" element={<SongsPage />} />
          <Route path="/competitions" element={<CompetitionPage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      
      <Player />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <PlayerProvider>
        <Router>
          <AppContent />
        </Router>
      </PlayerProvider>
    </AuthProvider>
  );
}

const styles = {
  menuButton: {
    position: 'fixed',
    top: '16px',
    left: '16px',
    zIndex: 100,
    backgroundColor: '#3182ce',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    padding: '8px 12px',
    fontSize: '20px',
    cursor: 'pointer'
  }
};

export default App;