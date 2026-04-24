import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { UserDto } from '../types';

const TOKEN_KEY = 'auth-token';
const USER_KEY = 'auth-user';

interface AuthContextType {
  currentUser: UserDto | null;
  token: string | null;
  isLoggedIn: boolean;
  saveUser: (user: UserDto) => void;
  saveToken: (token: string) => void;
  signOut: () => void;
  getToken: () => string | null;
  getUser: () => UserDto | null;
  saveLink: (link: string) => void;
  getLink: () => string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserDto | null>(() => {
    const raw = sessionStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as UserDto;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState<string | null>(() =>
    sessionStorage.getItem(TOKEN_KEY)
  );

  const saveToken = useCallback((t: string) => {
    sessionStorage.setItem(TOKEN_KEY, t);
    setToken(t);
  }, []);

  const saveUser = useCallback((user: UserDto) => {
    sessionStorage.setItem(USER_KEY, JSON.stringify(user));
    setCurrentUser(user);
  }, []);

  const signOut = useCallback(() => {
    sessionStorage.clear();
    setCurrentUser(null);
    setToken(null);
  }, []);

  const getToken = () => sessionStorage.getItem(TOKEN_KEY);
  const getUser = () => {
    const raw = sessionStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as UserDto;
    } catch {
      return null;
    }
  };

  const saveLink = (link: string) => sessionStorage.setItem('linkactual', link);
  const getLink = () => sessionStorage.getItem('linkactual');

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        token,
        isLoggedIn: !!token && !!currentUser,
        saveUser,
        saveToken,
        signOut,
        getToken,
        getUser,
        saveLink,
        getLink,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
