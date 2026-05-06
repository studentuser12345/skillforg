'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { User, UserRole } from './types';
import { mockUsers } from './mock-data';

interface AuthState {
  isLoggedIn: boolean;
  user: User | null;
  role: UserRole | null;
  isLoading: boolean;
}

type AuthAction =
  | { type: 'LOGIN'; user: User }
  | { type: 'LOGOUT' }
  | { type: 'INITIALIZE' };

interface AuthContextType extends AuthState {
  login: (email: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN':
      return {
        isLoggedIn: true,
        user: action.user,
        role: action.user.role,
        isLoading: false,
      };
    case 'LOGOUT':
      return {
        isLoggedIn: false,
        user: null,
        role: null,
        isLoading: false,
      };
    case 'INITIALIZE':
      return {
        ...state,
        isLoading: false,
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, {
    isLoggedIn: false,
    user: null,
    role: null,
    isLoading: true,
  });

  const login = async (email: string, role: UserRole): Promise<boolean> => {
    // Simulate API call
    const user = mockUsers.find(u => u.email === email && u.role === role);
    if (user) {
      dispatch({ type: 'LOGIN', user });
      localStorage.setItem('skillforge_user', JSON.stringify(user));
      return true;
    }
    return false;
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
    localStorage.removeItem('skillforge_user');
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('skillforge_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        dispatch({ type: 'LOGIN', user: parsed });
      } catch (e) {
        console.error('Failed to parse user from local storage:', e);
        localStorage.removeItem('skillforge_user');
        dispatch({ type: 'INITIALIZE' });
      }
    } else {
      dispatch({ type: 'INITIALIZE' });
    }
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
