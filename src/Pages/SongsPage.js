import React, { useState, useEffect } from 'react';
import SongItem from '../components/SongItem';
import { getAllSongs, deleteSong } from '../services/songs';
import { useAuth } from '../context/AuthContext';

const SongsPage = () => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isSuperUser } = useAuth();

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const response = await getAllSongs();
        setSongs(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch songs:', error);
        setLoading(false);
      }
    };

    fetchSongs();
  }, []);

  const handleDelete = async (songId) => {
    try {
      await deleteSong(songId);
      setSongs(songs.filter(song => song.id !== songId));
    } catch (error) {
      console.error('Failed to delete song:', error);
    }
  };

  if (loading) return <div style={styles.loading}>Loading songs...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>All Songs</h1>
      <div style={styles.songList}>
        {songs.map(song => (
          <SongItem 
            key={song.id} 
            song={song} 
            onDelete={isSuperUser ? handleDelete : null}
            isAdmin={isSuperUser}
          />
        ))}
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
  songList: {
    display: 'grid',
    gap: '20px'
  },
  loading: {
    padding: '24px',
    textAlign: 'center'
  }
};

export default SongsPage;