import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;

interface AuthValue {
  isAdmin: boolean;
  user: User | null;
  loading: boolean;
  loginWithGoogle: () => Promise<boolean>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthValue>({
  isAdmin: false,
  user: null,
  loading: true,
  loginWithGoogle: async () => false,
  logout: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const isAdmin = useMemo(() => {
    return !!user && user.email === ADMIN_EMAIL;
  }, [user]);

  const loginWithGoogle = async (): Promise<boolean> => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user.email === ADMIN_EMAIL;
    } catch {
      return false;
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  const value = useMemo<AuthValue>(
    () => ({
      isAdmin,
      user,
      loading,
      loginWithGoogle,
      logout,
    }),
    [isAdmin, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;