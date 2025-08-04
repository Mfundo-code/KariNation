// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5198/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(config => {
  const user = JSON.parse(localStorage.getItem('superuser'));
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export default api;