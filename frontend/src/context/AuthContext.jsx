import React, { createContext, useState } from 'react';
import { fetchBackendStatus } from '../shared/services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isOnline, setIsOnline] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const checkStatus = async () => {
    try {
      const data = await fetchBackendStatus();
      const isFullyOnline = data?.status === 'online' && data?.database === 'connected';
      setIsOnline(isFullyOnline);
      return isFullyOnline;
    } catch (e) {
      setIsOnline(false);
      return false;
    }
  };

  const value = {
    currentUser,
    setCurrentUser,
    isOnline,
    setIsOnline,
    checkStatus,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
