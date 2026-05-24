// ─────────────────────────────────────────────────────────────────────────────
// TODO (Backend Phase): Replace this entire file with real API-backed auth.
//   - Swap localStorage persistence for server sessions / JWT cookies
//   - Replace login/signup/logout with fetch() calls to your API endpoints
//   - planType, billing dates, etc. should come from the database, not local state
// ─────────────────────────────────────────────────────────────────────────────
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type PlanType = null | "free_trial" | "pro";

type AuthState = {
  isLoggedIn: boolean;
  userName: string;
  email: string;
  discordUsername: string;
  planType: PlanType;
  planStartDate: string | null;
  billingCycleDate: string | null;
};

type AuthContextValue = AuthState & {
  login: (data: { userName: string; email: string }) => void;
  signup: (data: { userName: string; email: string; discordUsername: string }) => void;
  logout: () => void;
  startFreeTrial: () => void;
  activatePro: () => void;
  cancelPlan: () => void;
};

const STORAGE_KEY = "clientmate.auth";
const empty: AuthState = {
  isLoggedIn: false,
  userName: "",
  email: "",
  discordUsername: "",
  planType: null,
  planStartDate: null,
  billingCycleDate: null,
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(empty);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setState({ ...empty, ...JSON.parse(raw) });
    } catch {
      // ignore
    }
  }, []);

  const persist = (next: AuthState) => {
    setState(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const value: AuthContextValue = {
    ...state,
    login: ({ userName, email }) =>
      persist({ ...state, isLoggedIn: true, userName, email }),
    signup: ({ userName, email, discordUsername }) =>
      persist({ ...state, isLoggedIn: true, userName, email, discordUsername }),
    logout: () => persist(empty),
    startFreeTrial: () =>
      persist({ ...state, planType: "free_trial", planStartDate: new Date().toISOString(), billingCycleDate: null }),
    activatePro: () => {
      const now = new Date();
      const renew = new Date(now);
      renew.setDate(renew.getDate() + 30);
      persist({ ...state, planType: "pro", planStartDate: now.toISOString(), billingCycleDate: renew.toISOString() });
    },
    cancelPlan: () => persist({ ...state, planType: null, planStartDate: null, billingCycleDate: null }),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

// Helpers
const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function getDaysUsed(startDate: string | null): number {
  if (!startDate) return 0;
  const diff = (Date.now() - new Date(startDate).getTime()) / MS_PER_DAY;
  return Math.max(1, Math.min(999, Math.floor(diff) + 1));
}

export function getDaysRemaining(startDate: string | null, total: number): number {
  return Math.max(0, total - getDaysUsed(startDate) + 1);
}

export function getPlanProgress(startDate: string | null, total: number): number {
  return Math.min(100, Math.round((getDaysUsed(startDate) / total) * 100));
}

export function formatDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

export function getRenewalDate(startDate: string | null): string {
  if (!startDate) return "—";
  const d = new Date(startDate);
  d.setDate(d.getDate() + 30);
  return formatDate(d.toISOString());
}
