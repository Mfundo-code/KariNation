import axios from 'axios';

// Create axios instance with base URL
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request interceptor to include auth token
api.interceptors.request.use(config => {
  const user = JSON.parse(localStorage.getItem('karination_user'));
  if (user?.token) {
    config.headers.Authorization = `Token ${user.token}`;
  }
  return config;
});

// API functions
export const login = (data) => api.post('/login/', data);
export const register = (data) => api.post('/register/', data);
export const getAllCompetitions = () => api.get('/competitions/');
export const createCompetition = (data) => api.post('/competitions/', data);
export const deleteCompetition = (id) => api.delete(`/competitions/${id}/`);
export const getAllSongs = () => api.get('/songs/');
export const deleteSong = (id) => api.delete(`/songs/${id}/`);
export const uploadSong = (data) => api.post('/songs/', data, {
  headers: {
    'Content-Type': 'multipart/form-data'
  }
});
export const likeSong = (songId, like) => api.post(`/songs/${songId}/like/`, { like });
export const rateSong = (songId, rating) => api.post(`/songs/${songId}/rate/`, { rating });
export const getUsers = () => api.get('/users/');
export const deleteUser = (id) => api.delete(`/users/${id}/`);

// Add leaderboard functions
export const getTopSongs = () => api.get('/songs/top/');
export const getMostPlayedSongs = () => api.get('/songs/most_played/');

export default api;