import { ReactNode, createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, signOut, User } from 'firebase/auth';
import { auth } from '../services/firebase';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login(email: string, password: string): Promise<void>;
  signup(email: string, password: string): Promise<void>;
  reset(email: string): Promise<void>;
  logout(): Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  async function login(email: string, password: string) {
    await signInWithEmailAndPassword(auth, email, password);
  }
  async function signup(email: string, password: string) {
    await createUserWithEmailAndPassword(auth, email, password);
  }
  async function reset(email: string) {
    await sendPasswordResetEmail(auth, email);
  }
  async function logout() { await signOut(auth); }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, reset, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

