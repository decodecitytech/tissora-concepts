"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type GuestOccasion = "wedding" | "corporate" | "social" | "exploring" | "";

interface GuestState {
  guestName: string;
  occasion: GuestOccasion;
  hasEntered: boolean;
}

interface GuestContextValue extends GuestState {
  ready: boolean;
  saveGuest: (name: string, occasion: GuestOccasion) => void;
  markEntered: () => void;
}

const STORAGE_KEY = "tissora_guest_profile";
const SESSION_ENTERED_KEY = "tissora_welcome_entered";

const GuestContext = createContext<GuestContextValue | null>(null);

function sanitizeFirstName(raw: string): string {
  return raw.trim().replace(/\s+/g, " ").slice(0, 40);
}

export function GuestProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GuestState>({
    guestName: "",
    occasion: "",
    hasEntered: false,
  });
  const [ready, setReady] = useState(false);

  // Clear any previously cached guest profile so the welcome screen plays fresh on every reload
  useEffect(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(SESSION_ENTERED_KEY);
    } catch {
      // Ignore storage errors
    } finally {
      setReady(true);
    }
  }, []);

  const saveGuest = useCallback((rawName: string, nextOccasion: GuestOccasion) => {
    const guestName = sanitizeFirstName(rawName);
    setState((prev) => ({
      ...prev,
      guestName,
      occasion: nextOccasion,
      hasEntered: true,
    }));
  }, []);

  const markEntered = useCallback(() => {
    setState((prev) => ({ ...prev, hasEntered: true }));
  }, []);

  return (
    <GuestContext.Provider value={{ ...state, ready, saveGuest, markEntered }}>
      {children}
    </GuestContext.Provider>
  );
}

export function useGuest() {
  const ctx = useContext(GuestContext);
  if (!ctx) {
    return {
      guestName: "",
      occasion: "" as GuestOccasion,
      hasEntered: false,
      ready: false,
      saveGuest: () => {},
      markEntered: () => {},
    };
  }
  return ctx;
}
