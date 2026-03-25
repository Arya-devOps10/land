import { type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: ReactNode;
}

/**
 * ProtectedRoute: The Gatekeeper
 * -----------------------------
 * 1. Checks if the AuthContext is still loading (reading from localStorage).
 * 2. If not authenticated, redirects to /auth/login.
 * 3. Saves the "intended destination" so we can send them back after login.
 */
export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // 1. Show a professional loading screen while checking session
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
          Securing Session...
        </p>
      </div>
    );
  }

  // 2. Redirect to Login if not authenticated
  if (!isAuthenticated) {
    // We pass the current location to 'state' so we can redirect back 
    // to the specific page they were trying to access later.
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  // 3. If authenticated, render the protected content
  return <>{children}</>;
}