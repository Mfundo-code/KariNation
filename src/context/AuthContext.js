import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('karination_user'));
    if (user) {
      setCurrentUser(user);
      // Set token for future requests
      api.defaults.headers.common['Authorization'] = `Token ${user.token}`;
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/login/', { email, password });
      
      // Check for admin status
      const isAdmin = response.data.is_staff || false;
      
      const user = {
        email,
        token: response.data.token,
        isAdmin
      };
      
      localStorage.setItem('karination_user', JSON.stringify(user));
      setCurrentUser(user);
      
      // Set token for future requests
      api.defaults.headers.common['Authorization'] = `Token ${user.token}`;
      
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('karination_user');
    delete api.defaults.headers.common['Authorization'];
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    login,
    logout,
    isAdmin: currentUser?.isAdmin || false
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}