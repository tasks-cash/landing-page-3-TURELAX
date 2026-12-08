"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";

export type ClientProfile = {
  id: string;
  name: string;
  initials: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  projectsCount: number;
  totalSpent: number;
  status: string;
  joined: string;
  profile?: Record<string, unknown>;
};

type ClientContextValue = {
  client: ClientProfile | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
};

const ClientContext = createContext<ClientContextValue>({
  client: null,
  loading: true,
  error: null,
  refresh: async () => {},
  logout: async () => {},
});

export function useClient() {
  return useContext(ClientContext);
}

export function ClientProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [client, setClient] = useState<ClientProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch("/api/client/me", { credentials: "include" });
      if (!res.ok) {
        if (res.status === 401) {
          router.push("/login");
          return;
        }
        throw new Error("Failed to load profile");
      }
      const data = await res.json();
      setClient(data.client);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load profile");
    } finally {
      setLoading(false);
    }
  }, [router]);

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    router.push("/login");
    router.refresh();
  }, [router]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <ClientContext.Provider value={{ client, loading, error, refresh, logout }}>
      {children}
    </ClientContext.Provider>
  );
}
