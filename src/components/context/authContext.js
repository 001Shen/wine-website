// src/context/authContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';

// Create and export the context
export const authContext = createContext(); // ADD export here

export const useAuth = () => {
  const context = useContext(authContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in as admin on app load
    const token = localStorage.getItem('token');
    const adminData = localStorage.getItem('admin');
    
    if (token && adminData) {
      setIsAdmin(true);
    }
    setLoading(false);
  }, []);

  const login = (token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('admin', JSON.stringify(userData));
    setIsAdmin(true);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    setIsAdmin(false);
  };

  const value = {
    isAdmin,
    login,
    logout,
    loading
  };

  return (
    <authContext.Provider value={value}>
      {children}
    </authContext.Provider>
  );
};