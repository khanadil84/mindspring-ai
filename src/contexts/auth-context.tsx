"use client";

import { createContext, useContext, useEffect, useMemo, useCallback, useState } from "react";
import type { AppUser } from "@/types";

interface AuthContextType {
  user: AppUser | null;
  loading: boolean;
  login: (name: string) => Promise<void>;
  logout: () => Promise<void>;
}

const USER_KEY = "mindspring_user";

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
});

function loadUser(): AppUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed.uid === "string" && typeof parsed.displayName === "string"
      ? parsed
      : null;
  } catch {
    return null;
  }
}

function saveUser(user: AppUser) {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch {
    console.warn("Unable to persist user session");
  }
}

function clearUser() {
  try {
    localStorage.removeItem(USER_KEY);
  } catch {
    console.warn("Unable to clear user session");
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(loadUser());
    setLoading(false);
  }, []);

  const login = useCallback(async (name: string) => {
    const newUser: AppUser = {
      uid: `user_${Date.now()}`,
      displayName: name.trim(),
      photoURL: null,
      email: `${name.toLowerCase().replace(/\s+/g, ".")}@mindspring.local`,
    };
    saveUser(newUser);
    setUser(newUser);
  }, []);

  const logout = useCallback(async () => {
    clearUser();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, login, logout }),
    [user, loading, login, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
