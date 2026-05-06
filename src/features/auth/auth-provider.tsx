"use client";

import * as React from "react";
import type { UserRole } from "@/schemas/travel";

export interface MockSession {
  role: UserRole;
  name: string;
  email: string;
}

interface AuthContextValue {
  session: MockSession | undefined;
  signIn: (role: UserRole) => MockSession;
  signOut: () => void;
}

const authStorageKey = "travelbuddy.mock-session";

const demoSessions: Record<UserRole, MockSession> = {
  traveler: {
    role: "traveler",
    name: "Avery Lane",
    email: "avery@example.com"
  },
  admin: {
    role: "admin",
    name: "Elena Park",
    email: "elena@travelbuddy.example"
  }
};

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = React.useState<MockSession | undefined>(undefined);

  React.useEffect(() => {
    const stored = window.localStorage.getItem(authStorageKey);
    if (!stored) {
      return;
    }
    try {
      const parsed = JSON.parse(stored) as MockSession;
      if (parsed.role === "traveler" || parsed.role === "admin") {
        setSession(parsed);
      }
    } catch {
      window.localStorage.removeItem(authStorageKey);
    }
  }, []);

  const signIn = React.useCallback((role: UserRole) => {
    const nextSession = demoSessions[role];
    setSession(nextSession);
    window.localStorage.setItem(authStorageKey, JSON.stringify(nextSession));
    return nextSession;
  }, []);

  const signOut = React.useCallback(() => {
    setSession(undefined);
    window.localStorage.removeItem(authStorageKey);
  }, []);

  const value = React.useMemo<AuthContextValue>(() => ({ session, signIn, signOut }), [session, signIn, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = React.useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used within AuthProvider.");
  }
  return value;
}
