import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { loginApi } from '@/api/client';

export type UserRole = 'admin' | 'store';

export interface User {
  id: string;
  username: string;
  role: UserRole;
  companyName?: string;
}

interface AuthContextValue {
  user: User | null;
  login: (username: string, password: string) => Promise<User | null>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = sessionStorage.getItem('b2b_user');
      if (stored) {
        const parsed = JSON.parse(stored) as User;
        const roleMap: Record<string, UserRole> = {
          superadmin: 'admin',
          employee: 'store',
        };
        return { ...parsed, role: roleMap[parsed.role] || parsed.role as UserRole };
      }
    } catch (_) {}
    return null;
  });

  const login = useCallback(async (username: string, password: string): Promise<User | null> => {
    const { data, error } = await loginApi(username.trim(), password);
    if (error || !data?.user) return null;
    const u = data.user;
    const roleMap: Record<string, UserRole> = {
      superadmin: 'admin',
      employee: 'store',
    };
    const newUser: User = {
      id: u._id,           // Backend returns _id
      username: u.loginId, // Backend returns loginId
      role: roleMap[u.role] || 'store',
      companyName: u.companyName,
    };
    setUser(newUser);
    sessionStorage.setItem('b2b_user', JSON.stringify(newUser));
    
    // Store JWT token for authenticated API calls
    if (data.token) {
      sessionStorage.setItem('b2b_token', data.token);
    }
    
    return newUser;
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
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
