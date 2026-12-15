import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const STORAGE_KEY = 'northstar-session';

function readSession() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved).user ?? null : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession);

  async function login(email, password) {
    if (!email.trim() || !password) {
      throw new Error('Enter your email and password to continue.');
    }

    const session = {
      token: `mock-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      user: { email: email.trim().toLowerCase() },
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    setUser(session.user);
  }

  function logout() {
    window.localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider.');
  return context;
}
