import { useSyncExternalStore } from "react";

// Tiny in-memory store. Resets when the app closes (the backend will replace it).
type Cancellation = { reason: string; cancelledAt: string };

type State = {
  cancelled: Record<string, Cancellation>;
  profile: { name?: string; phone?: string };
  recentDestinations: string[];
};

let state: State = { cancelled: {}, profile: {}, recentDestinations: [] };
const listeners = new Set<() => void>();

function setState(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getSnapshot = () => state;

export function useAppLocal(): State {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function cancelBookingLocal(code: string, reason: string) {
  setState({
    ...state,
    cancelled: {
      ...state.cancelled,
      [code]: { reason, cancelledAt: new Date().toISOString() },
    },
  });
}

export function saveProfileLocal(profile: { name?: string; phone?: string }) {
  setState({ ...state, profile: { ...state.profile, ...profile } });
}

export function addRecentDestination(name: string) {
  const clean = name.trim();
  if (!clean) return;
  const rest = state.recentDestinations.filter(
    (item) => item.toLowerCase() !== clean.toLowerCase(),
  );
  setState({ ...state, recentDestinations: [clean, ...rest].slice(0, 3) });
}