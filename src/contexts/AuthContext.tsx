import React, { createContext, useContext, useEffect, useState } from 'react';

// Define a minimal user interface compatible with old Firebase usage
interface CustomUser {
  uid: string;
  email: string | null;
  displayName?: string | null;
  photoURL?: string | null;
  username?: string;
}

interface AuthContextType {
  user: CustomUser | null;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  loading: boolean;
  setAuth: (data: { user: CustomUser, isAdmin: boolean, isSuperAdmin: boolean } | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<CustomUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load from localStorage on mount
    const savedAuth = localStorage.getItem('etl_auth');
    if (savedAuth) {
      try {
        const { user, isAdmin, isSuperAdmin } = JSON.parse(savedAuth);
        setUser(user);
        setIsAdmin(isAdmin);
        setIsSuperAdmin(isSuperAdmin);
      } catch (e) {
        console.error("Failed to parse saved auth", e);
      }
    }
    setLoading(false);
  }, []);

  const setAuth = (data: { user: CustomUser, isAdmin: boolean, isSuperAdmin: boolean } | null) => {
    if (data) {
      setUser(data.user);
      setIsAdmin(data.isAdmin);
      setIsSuperAdmin(data.isSuperAdmin);
      localStorage.setItem('etl_auth', JSON.stringify(data));
    } else {
      setUser(null);
      setIsAdmin(false);
      setIsSuperAdmin(false);
      localStorage.removeItem('etl_auth');
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, isSuperAdmin, loading, setAuth }}>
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
