"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

type ThemePreference = "system" | "light" | "dark";
type ResolvedTheme = "light" | "dark";

interface ThemeContextValue {
  preference: ThemePreference;
  resolved: ResolvedTheme;
  setPreference: (preference: ThemePreference) => void;
  toggle: () => void;
}

const STORAGE_KEY = "theme";
const listeners = new Set<() => void>();

function readPreference(): ThemePreference {
  if (typeof window === "undefined") return "system";
  return (
    (window.localStorage.getItem(STORAGE_KEY) as ThemePreference | null) ??
    "system"
  );
}

function getServerPreference(): ThemePreference {
  return "system";
}

function getSystemPreference(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function resolvePreference(preference: ThemePreference): ResolvedTheme {
  return preference === "system" ? getSystemPreference() : preference;
}

/** Real resolved theme, computed live — only safe to call on the client, after hydration. */
function readResolved(): ResolvedTheme {
  return resolvePreference(readPreference());
}

/**
 * Matches the value the server rendered (it always sees preference "system"
 * and has no matchMedia, so it resolves to "light"). Using a fixed value here
 * — instead of computing the real system preference — is what lets
 * useSyncExternalStore reconcile the mismatch silently after hydration
 * instead of raising a hydration-mismatch error.
 */
function getServerResolved(): ResolvedTheme {
  return "light";
}

function applyTheme(resolved: ResolvedTheme) {
  const root = document.documentElement;
  root.classList.toggle("dark", resolved === "dark");
  root.setAttribute("data-theme", resolved);
}

/** Applies the DOM side effect immediately, outside of React's render cycle. */
function syncDom() {
  applyTheme(readResolved());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onMediaChange = () => {
    syncDom();
    callback();
  };
  media.addEventListener("change", onMediaChange);
  return () => {
    listeners.delete(callback);
    media.removeEventListener("change", onMediaChange);
  };
}

function emit() {
  for (const listener of listeners) listener();
}

function writePreference(next: ThemePreference) {
  window.localStorage.setItem(STORAGE_KEY, next);
  syncDom();
  emit();
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const preference = useSyncExternalStore(
    subscribe,
    readPreference,
    getServerPreference,
  );
  const resolved = useSyncExternalStore(
    subscribe,
    readResolved,
    getServerResolved,
  );

  const setPreference = useCallback((next: ThemePreference) => {
    writePreference(next);
  }, []);

  const toggle = useCallback(() => {
    writePreference(resolved === "dark" ? "light" : "dark");
  }, [resolved]);

  const value = useMemo(
    () => ({ preference, resolved, setPreference, toggle }),
    [preference, resolved, setPreference, toggle],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}

/** Inline script string, run before hydration to avoid a flash of the wrong theme. */
export const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('${STORAGE_KEY}');
    var isDark = stored === 'dark' || (stored !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  } catch (e) {}
})();
`;
