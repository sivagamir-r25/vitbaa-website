"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getCurrentUser, logout, type AuthUser } from "@/lib/auth";
import { getMyProfile, type AlumniProfile } from "@/lib/api/profile";

export type SessionStatus = "pending" | "approved" | "rejected" | "none";
type SessionValue = {
  user: AuthUser | null;
  profile: AlumniProfile | null;
  status: SessionStatus;
  loading: boolean;
  refresh: () => Promise<void>;
  establishSession: (user: AuthUser) => Promise<void>;
  clearSession: () => void;
  signOut: () => Promise<void>;
};

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profile, setProfile] = useState<AlumniProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      setProfile(currentUser ? await getMyProfile(currentUser.id) : null);
    } finally {
      setLoading(false);
    }
  }, []);

  const establishSession = useCallback(async (verifiedUser: AuthUser) => {
    setLoading(true);
    setUser(verifiedUser);
    try {
      setProfile(await getMyProfile(verifiedUser.id));
    } finally {
      setLoading(false);
    }
  }, []);

  const clearSession = useCallback(() => {
    setUser(null);
    setProfile(null);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    async function loadSession() {
      try {
        const currentUser = await getCurrentUser();
        const currentProfile = currentUser ? await getMyProfile(currentUser.id) : null;
        if (active) {
          setUser(currentUser);
          setProfile(currentProfile);
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadSession();
    return () => { active = false; };
  }, []);

  const signOut = useCallback(async () => {
    try {
      await logout();
    } finally {
      setUser(null);
      setProfile(null);
    }
  }, []);

  const value = useMemo<SessionValue>(() => ({
    user,
    profile,
    status: profile?.approvalStatus ?? "none",
    loading,
    refresh,
    establishSession,
    clearSession,
    signOut,
  }), [user, profile, loading, refresh, establishSession, clearSession, signOut]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionValue {
  const value = useContext(SessionContext);
  if (!value) throw new Error("useSession must be used within SessionProvider.");
  return value;
}
