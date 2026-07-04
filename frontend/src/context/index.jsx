import React from 'react';
import { AuthProvider } from './AuthContext';
import { DataProvider } from './DataContext';

export const AppProvider = ({ children }) => {
  return (
    <AuthProvider>
      <DataProvider>
        {children}
      </DataProvider>
    </AuthProvider>
  );
};

export { AuthContext } from './AuthContext';
export { DataContext } from './DataContext';
