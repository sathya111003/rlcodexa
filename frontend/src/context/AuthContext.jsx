import React, { createContext, useState } from 'react';
import { fetchBackendStatus } from '../shared/services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isOnline, setIsOnline] = useState(false);
  const [globalLoading, setGlobalLoading] = useState(true);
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
      const isServerOnline = data?.status === 'online';
      setIsOnline(isServerOnline);
      return isServerOnline;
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
    globalLoading,
    setGlobalLoading,
    checkStatus,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
