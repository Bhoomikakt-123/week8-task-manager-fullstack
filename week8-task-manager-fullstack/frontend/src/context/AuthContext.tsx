import { createContext, useEffect, useMemo, useState } from 'react';
import { User } from '../types/task';
import { loginUser, logoutUser, registerUser } from '../services/auth';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userJson = localStorage.getItem('user');
    if (userJson) setUser(JSON.parse(userJson));
    setLoading(false);
  }, []);

  const value = useMemo(() => ({
    user,
    loading,
    isAuthenticated: Boolean(user && localStorage.getItem('accessToken')),
    login: async (email: string, password: string) => {
      const data = await loginUser(email, password);
      setUser(data.user);
    },
    register: async (name: string, email: string, password: string) => {
      await registerUser(name, email, password);
    },
    logout: async () => {
      await logoutUser();
      setUser(null);
    },
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
