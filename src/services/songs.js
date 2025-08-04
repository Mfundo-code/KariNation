import api from './api';

export const uploadSong = async (formData) => {
  return await api.post('/songs/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

export const getAllSongs = async () => {
  return await api.get('/songs');
};

export const deleteSong = async (id) => {
  return await api.delete(`/songs/${id}`);
};

export const getTopSongs = async () => {
  return await api.get('/songs/top');
};

export const getMostPlayedSongs = async () => {
  return await api.get('/songs/mostplayed');
};