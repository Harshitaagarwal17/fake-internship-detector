import { createContext, useContext, useState, useEffect } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

const AuthContext = createContext(null);

// Set to true to use mock auth (no Firebase project needed)
const USE_MOCK_AUTH = true;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (USE_MOCK_AUTH) {
      const saved = localStorage.getItem('internshield_user');
      if (saved) setUser(JSON.parse(saved));
      setLoading(false);
      return;
    }

    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsub;
  }, []);

  const login = async (email, password) => {
    if (USE_MOCK_AUTH) {
      const mockUser = { uid: 'mock-uid', email, displayName: email.split('@')[0], photoURL: null };
      setUser(mockUser);
      localStorage.setItem('internshield_user', JSON.stringify(mockUser));
      return mockUser;
    }
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signup = async (email, password, name) => {
    if (USE_MOCK_AUTH) {
      const mockUser = { uid: 'mock-uid-' + Date.now(), email, displayName: name, photoURL: null };
      setUser(mockUser);
      localStorage.setItem('internshield_user', JSON.stringify(mockUser));
      return mockUser;
    }
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    return cred;
  };

  const loginWithGoogle = async () => {
    if (USE_MOCK_AUTH) {
      const mockUser = { uid: 'google-mock', email: 'harshitaagarwal@gmail.com', displayName: 'Harshita Agarwal', photoURL: null };
      setUser(mockUser);
      localStorage.setItem('internshield_user', JSON.stringify(mockUser));
      return mockUser;
    }
    return signInWithPopup(auth, googleProvider);
  };

  const logout = async () => {
    if (USE_MOCK_AUTH) {
      setUser(null);
      localStorage.removeItem('internshield_user');
      return;
    }
    return signOut(auth);
  };

  const resetPassword = async (email) => {
    if (USE_MOCK_AUTH) return;
    return sendPasswordResetEmail(auth, email);
  };

  const value = { user, loading, login, signup, loginWithGoogle, logout, resetPassword };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
