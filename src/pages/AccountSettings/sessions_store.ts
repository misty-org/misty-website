import { create } from "zustand";

import {
  fetchSessions,
  signOutOtherSessions,
  signOutSession,
  type AccountSession,
} from "./security_api";

interface SessionsState {
  sessions: AccountSession[] | null;
  error: string;
  load: () => Promise<void>;
  signOut: (id: string) => Promise<void>;
  signOutOthers: () => Promise<number>;
  reset: () => void;
}

const sorted = (sessions: AccountSession[]) =>
  [...sessions].sort(
    (a, b) =>
      Number(b.current) - Number(a.current) ||
      Date.parse(b.last_used_at) - Date.parse(a.last_used_at),
  );

let loading: Promise<void> | null = null;

export const useSessionsStore = create<SessionsState>((set, get) => ({
  sessions: null,
  error: "",
  load: () =>
    (loading ??= fetchSessions()
      .then((sessions) => set({ sessions: sorted(sessions), error: "" }))
      .catch((error: unknown) =>
        set({ error: error instanceof Error ? error.message : "Your sessions couldn't load." }),
      )
      .finally(() => {
        loading = null;
      })),
  signOut: async (id) => {
    await signOutSession(id);
    set((state) => ({
      sessions: state.sessions?.filter((session) => session.id !== id) ?? null,
    }));
    void get().load();
  },
  signOutOthers: async () => {
    const count = await signOutOtherSessions();
    set((state) => ({
      sessions: state.sessions?.filter((session) => session.current) ?? null,
    }));
    void get().load();
    return count;
  },
  reset: () => {
    loading = null;
    set({ sessions: null, error: "" });
  },
}));
