import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * useAuth Hook
 * -----------------
 * This is the primary way to interact with the authentication state.
 * Use this in any component to get the current user, login, or logout.
 * * Example:
 * const { user, logout, isAuthenticated } = useAuth();
 */
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider. Check your App.tsx wrapping.');
  }

  return context;
};