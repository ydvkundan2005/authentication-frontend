import { useState } from 'react';
import AuthContext from './AuthContext.js';
import api from '../services/api';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => sessionStorage.getItem('authToken')
  );

  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem('authUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const isAuthenticated = Boolean(token);

  const signup = async (userData) => {
    const response = await api.post('/auth/signup', userData);
    return response.data;
  };

  const login = async (credentials) => {
    const response = await api.post('/auth/login', credentials);

    const {
      token: newToken,
      user: userData,
    } = response.data.data;

    sessionStorage.setItem('authToken', newToken);
    sessionStorage.setItem('authUser', JSON.stringify(userData));

    setToken(newToken);
    setUser(userData);

    return response.data;
  };

  const logout = () => {
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('authUser');

    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    isAuthenticated,
    signup,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
