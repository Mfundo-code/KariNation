import React, { useState, useEffect } from 'react';
import SongItem from '../components/SongItem';
import { getTopSongs, getMostPlayedSongs } from '../services/api';
import { useAuth } from '../context/AuthContext';

const LeaderboardPage = () => {
  const [topSongs, setTopSongs] = useState([]);
  const [mostPlayed, setMostPlayed] = useState([]);
  const [activeTab, setActiveTab] = useState('top10');
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        if (activeTab === 'top10') {
          const response = await getTopSongs();
          setTopSongs(response.data);
        } else {
          const response = await getMostPlayedSongs();
          setMostPlayed(response.data);
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch leaderboard:', error);
        setLoading(false);
      }
    };
    
    fetchData();
  }, [activeTab]);

  const isAdmin = currentUser?.isAdmin || false;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Leaderboard</h1>
      
      <div style={styles.tabs}>
        <button 
          style={{ ...styles.tab, ...(activeTab === 'top10' && styles.activeTab) }}
          onClick={() => setActiveTab('top10')}
        >
          Top 10 Songs
        </button>
        <button 
          style={{ ...styles.tab, ...(activeTab === 'mostplayed' && styles.activeTab) }}
          onClick={() => setActiveTab('mostplayed')}
        >
          Most Played Songs
        </button>
      </div>
      
      {loading ? (
        <div style={styles.loading}>Loading leaderboard...</div>
      ) : (
        <div style={styles.list}>
          {activeTab === 'top10' ? (
            topSongs.map((song, index) => (
              <div key={song.id} style={styles.leaderboardItem}>
                <div style={styles.rank}>{index + 1}</div>
                <SongItem 
                  song={song} 
                  onDelete={isAdmin ? (() => {}) : null}
                  isAdmin={isAdmin}
                />
              </div>
            ))
          ) : (
            mostPlayed.map((song, index) => (
              <div key={song.id} style={styles.leaderboardItem}>
                <div style={styles.rank}>{index + 1}</div>
                <SongItem 
                  song={song} 
                  onDelete={isAdmin ? (() => {}) : null}
                  isAdmin={isAdmin}
                />
              </div>
            ))
          )}
        </div>
      )}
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
  tabs: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px'
  },
  tab: {
    backgroundColor: '#e2e8f0',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500'
  },
  activeTab: {
    backgroundColor: '#3182ce',
    color: 'white'
  },
  list: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
  },
  leaderboardItem: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '20px',
    paddingBottom: '20px',
    borderBottom: '1px solid #e2e8f0'
  },
  rank: {
    width: '40px',
    height: '40px',
    backgroundColor: '#3182ce',
    color: 'white',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '18px',
    marginRight: '20px',
    flexShrink: 0
  },
  loading: {
    padding: '24px',
    textAlign: 'center'
  }
};

export default LeaderboardPage;