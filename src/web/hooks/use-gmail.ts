/**
 * FlightScore — useGmail hook
 * Sprint 8: Gmail OAuth connect + fetch status
 */
import { useState, useEffect, useCallback } from "react";

const API = "/api/v1/email";

export interface EmailConnection {
  id: string;
  provider: string;
  email_address: string;
  is_active: boolean;
  last_synced_at: string | null;
  created_at: string;
}

export interface FetchResult {
  emails_found: number;
  attachments_found: number;
  flights_queued: number;
  message: string;
}

function authHeader() {
  const token = typeof window !== "undefined"
    ? localStorage.getItem("fs_access_token")
    : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function useGmail() {
  const [connections, setConnections] = useState<EmailConnection[]>([]);
  const [loading,     setLoading]     = useState(false);
  const [fetching,    setFetching]    = useState(false);
  const [fetchResult, setFetchResult] = useState<FetchResult | null>(null);
  const [error,       setError]       = useState<string | null>(null);

  const loadConnections = useCallback(async () => {
    setLoading(true);
    try {
      const r = await fetch(`${API}/connections`, { headers: authHeader() });
      if (r.ok) setConnections(await r.json());
    } catch {
      // silently fall through
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadConnections(); }, [loadConnections]);

  // Read URL param after OAuth redirect
  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("gmail_connected") === "1") {
      loadConnections();
      window.history.replaceState({}, "", window.location.pathname);
    }
    if (sp.get("gmail_error")) {
      setError(`Erro ao conectar Gmail: ${sp.get("gmail_error")}`);
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, [loadConnections]);

  const connect = useCallback(async () => {
    setError(null);
    try {
      const r = await fetch(`${API}/oauth/init`, { headers: authHeader() });
      if (!r.ok) throw new Error("Falha ao iniciar OAuth");
      const { auth_url } = await r.json();
      window.location.href = auth_url;
    } catch (e: any) {
      setError(e.message ?? "Erro desconhecido");
    }
  }, []);

  const disconnect = useCallback(async (connectionId: string) => {
    try {
      await fetch(`${API}/connections/${connectionId}`, {
        method: "DELETE",
        headers: authHeader(),
      });
      setConnections((prev) => prev.filter((c) => c.id !== connectionId));
    } catch {
      setError("Falha ao desconectar conta.");
    }
  }, []);

  const fetchEmails = useCallback(async () => {
    setFetching(true);
    setFetchResult(null);
    setError(null);
    try {
      const r = await fetch(`${API}/fetch`, {
        method: "POST",
        headers: authHeader(),
      });
      if (!r.ok) {
        const body = await r.json().catch(() => ({}));
        throw new Error(body.detail ?? `HTTP ${r.status}`);
      }
      const result: FetchResult = await r.json();
      setFetchResult(result);
      await loadConnections(); // refresh last_synced_at
    } catch (e: any) {
      setError(e.message ?? "Erro ao buscar e-mails");
    } finally {
      setFetching(false);
    }
  }, [loadConnections]);

  const gmailConnection = connections.find((c) => c.provider === "gmail") ?? null;

  return {
    connections,
    gmailConnection,
    loading,
    fetching,
    fetchResult,
    error,
    connect,
    disconnect,
    fetchEmails,
    reload: loadConnections,
  };
}
