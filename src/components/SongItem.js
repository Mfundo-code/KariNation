import React from 'react';
import { usePlayer } from '../context/PlayerContext';
import { FaPlay, FaPause, FaHeart, FaRegHeart, FaStar } from 'react-icons/fa';
import api from '../services/api';
import { recordInteraction } from '../services/interactions';

const SongItem = ({ song, onDelete, isAdmin }) => {
  const { currentSong, isPlaying, playSong, togglePlay } = usePlayer();
  const [isLiked, setIsLiked] = React.useState(false);
  const [userRating, setUserRating] = React.useState(0);
  
  const isCurrent = currentSong && currentSong.id === song.id;
  
  React.useEffect(() => {
    // In a real app, we'd fetch user's interaction with this song
    setIsLiked(false);
    setUserRating(0);
  }, [song.id]);
  
  const handlePlay = () => {
    if (isCurrent && isPlaying) {
      togglePlay();
    } else {
      playSong(song);
      recordInteraction({ songId: song.id });
    }
  };
  
  const toggleLike = () => {
    const newLikeState = !isLiked;
    setIsLiked(newLikeState);
    recordInteraction({ 
      songId: song.id, 
      like: newLikeState 
    });
  };
  
  const handleRating = (rating) => {
    setUserRating(rating);
    recordInteraction({ 
      songId: song.id, 
      rating: rating 
    });
  };
  
  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div>
          <h3 style={styles.title}>{song.title}</h3>
          <p style={styles.artist}>{song.artistName}</p>
        </div>
        
        <div style={styles.actions}>
          <button 
            onClick={handlePlay}
            style={styles.playButton}
          >
            {isCurrent && isPlaying ? <FaPause /> : <FaPlay />}
          </button>
          
          {isAdmin && onDelete && (
            <button 
              onClick={() => onDelete(song.id)} 
              style={styles.deleteButton}
            >
              Delete
            </button>
          )}
        </div>
      </div>
      
      <div style={styles.stats}>
        <div style={styles.stat}>
          <button onClick={toggleLike} style={styles.likeButton}>
            {isLiked ? <FaHeart color="#e53e3e" /> : <FaRegHeart />}
            <span>{song.likeCount}</span>
          </button>
        </div>
        
        <div style={styles.stat}>
          <FaStar color="#f6e05e" />
          <span>{song.averageRating.toFixed(1)} ({song.ratingCount})</span>
        </div>
        
        <div style={styles.stat}>
          <span>Plays: {song.playCount}</span>
        </div>
      </div>
      
      <div style={styles.rating}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => handleRating(star)}
            style={styles.starButton}
          >
            <FaStar color={star <= userRating ? "#f6e05e" : "#cbd5e0"} />
          </button>
        ))}
      </div>
      
      <div style={styles.audioContainer}>
        <audio 
          controls 
          style={styles.audioPlayer}
          src={`http://localhost:5198/uploads/${song.filePath}`}
        />
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    marginBottom: '20px',
  },
  header: {
    padding: '16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f7fafc',
    borderBottom: '1px solid #e2e8f0',
  },
  title: {
    margin: 0,
    fontSize: '18px',
    color: '#2d3748',
    fontWeight: '600',
  },
  artist: {
    margin: '4px 0 0',
    fontSize: '14px',
    color: '#718096',
  },
  actions: {
    display: 'flex',
    gap: '8px',
  },
  playButton: {
    backgroundColor: '#3182ce',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  deleteButton: {
    backgroundColor: '#e53e3e',
    color: 'white',
    padding: '6px 12px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  stats: {
    display: 'flex',
    padding: '12px 16px',
    gap: '20px',
    borderBottom: '1px solid #e2e8f0',
  },
  stat: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '14px',
    color: '#4a5568',
  },
  likeButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
  },
  rating: {
    display: 'flex',
    padding: '12px 16px',
    gap: '8px',
    borderBottom: '1px solid #e2e8f0',
  },
  starButton: {
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    fontSize: '18px',
  },
  audioContainer: {
    padding: '12px 16px',
  },
  audioPlayer: {
    width: '100%',
  },
};

export default SongItem;