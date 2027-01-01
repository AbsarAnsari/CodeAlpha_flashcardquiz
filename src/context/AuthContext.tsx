import type { User } from '@react-native-firebase/auth';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { subscribeToAuth } from '@/services/authService';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      return subscribeToAuth(
        (authenticatedUser) => {
          setUser(authenticatedUser);
          setError(null);
          setLoading(false);
        },
        (authError) => {
          setError(authError.message);
          setLoading(false);
        },
      );
    } catch (authError) {
      setError(authError instanceof Error ? authError.message : 'Authentication could not start.');
      setLoading(false);
    }
  }, []);

  return <AuthContext.Provider value={{ user, loading, error }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return context;
}
