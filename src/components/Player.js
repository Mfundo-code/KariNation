import React, { useEffect } from 'react';
import { usePlayer } from '../context/PlayerContext';  // Fixed import statement

const Player = () => {
  const { currentSong, isPlaying, togglePlay, audioRef } = usePlayer();
  
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSong]);
  
  if (!currentSong) return null;
  
  return (
    <div style={styles.player}>
      <div style={styles.songInfo}>
        <h4 style={styles.title}>{currentSong.title}</h4>
        <p style={styles.artist}>{currentSong.artistName}</p>
      </div>
      
      <button onClick={togglePlay} style={styles.playButton}>
        {isPlaying ? '⏸' : '▶'}
      </button>
      
      <audio
        ref={audioRef}
        src={`http://localhost:5198/uploads/${currentSong.filePath}`}
        onEnded={togglePlay}
      />
    </div>
  );
};

const styles = {
  player: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#1a202c',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    padding: '12px 24px',
    boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
    zIndex: 1000,
  },
  songInfo: {
    flex: 1,
  },
  title: {
    margin: 0,
    fontSize: '16px',
  },
  artist: {
    margin: '4px 0 0',
    fontSize: '14px',
    color: '#a0aec0',
  },
  playButton: {
    backgroundColor: '#4299e1',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    fontSize: '16px',
    cursor: 'pointer',
  },
};

export default Player;