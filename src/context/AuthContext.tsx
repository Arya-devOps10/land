import { 
  createContext, 
  useContext, 
  useState, 
  useEffect, 
  type ReactNode 
} from 'react';

// 1. Define the shape of our User and Auth State
interface User {
  address: string;
  role: 'admin' | 'citizen';
  connectedAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (address: string) => Promise<void>;
  logout: () => void;
}

// 2. Create the Context with an undefined default
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthProvider: Wraps the app to provide authentication state.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 3. Persistance: Check localStorage on boot
  useEffect(() => {
    const savedUser = localStorage.getItem('geo_ledger_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  // 4. Mock Login Logic
  const login = async (address: string) => {
    setIsLoading(true);
    
    // Simulate a network/blockchain delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newUser: User = {
      address,
      role: 'citizen', // Default role for now
      connectedAt: new Date().toISOString(),
    };

    setUser(newUser);
    localStorage.setItem('geo_ledger_user', JSON.stringify(newUser));
    setIsLoading(false);
  };

  // 5. Logout Logic
  const logout = () => {
    setUser(null);
    localStorage.removeItem('geo_ledger_user');
    window.location.href = '/'; // Kick back to landing
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * useAuth Hook: The shortcut to access this context in any component.
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}