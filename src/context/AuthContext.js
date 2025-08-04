import React, { createContext, useState, useContext, useEffect } from 'react';
import { login as apiLogin } from '../services/auth';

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
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await apiLogin(email, password);
      if (response.role === 'SuperUser' || response.role === 'User') {
        const user = {
          email,
          token: response.token,
          role: response.role
        };
        localStorage.setItem('karination_user', JSON.stringify(user));
        setCurrentUser(user);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('karination_user');
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    login,
    logout,
    isSuperUser: currentUser?.role === 'SuperUser'
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}