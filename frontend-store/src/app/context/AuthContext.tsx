import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export type UserRole = 'superadmin' | 'employee';

export interface User {
  _id: string;
  loginId: string;
  role: UserRole;
  companyName?: string;
}

interface LoginResponse {
  user: User;
  token: string;
}

interface AuthContextValue {
  user: User | null;
  login: (loginId: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = sessionStorage.getItem('b2b_user');
      if (stored) {
        return JSON.parse(stored) as User;
      }
    } catch (_) {
      // Ignore parsing errors
    }
    return null;
  });

  const login = useCallback(async (loginId: string, password: string) => {
    try {
      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ loginId: loginId.trim(), password }),
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error || 'Login failed' };
      }

      const { user: userData, token } = data as LoginResponse;
      
      setUser(userData);
      sessionStorage.setItem('b2b_user', JSON.stringify(userData));
      sessionStorage.setItem('b2b_token', token);

      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Network error. Please try again.' };
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem('b2b_user');
    sessionStorage.removeItem('b2b_token');
  }, []);

  const value: AuthContextValue = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'superadmin',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
