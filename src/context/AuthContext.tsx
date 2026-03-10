import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginApi, registerApi } from '@/services/api';

interface User {
  id: number;
  full_name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('ncmp_auth');
    if (stored) {
      const obj = JSON.parse(stored);
      setUser(obj.user);
      setToken(obj.token);
    }
  }, []);

  const save = (u: User, t: string) => {
    setUser(u);
    setToken(t);
    localStorage.setItem('ncmp_auth', JSON.stringify({ user: u, token: t }));
  };

  const login = async (email: string, password: string) => {
    const data = await loginApi({ email, password });
    save(data.user, data.token);
  };

  const register = async (info: any) => {
    const data = await registerApi(info);
    save(data.user, data.token);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('ncmp_auth');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
