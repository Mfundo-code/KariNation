import React, { createContext, useState, useContext, useRef } from 'react';

const PlayerContext = createContext();

export function usePlayer() {
  return useContext(PlayerContext);
}

export function PlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  
  const playSong = (song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };
  
  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  return (
    <PlayerContext.Provider value={{ 
      currentSong, 
      isPlaying, 
      playSong, 
      togglePlay,
      audioRef
    }}>
      {children}
    </PlayerContext.Provider>
  );
}