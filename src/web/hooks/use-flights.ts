/**
 * FlightScore — Data hooks
 * Sprint 5: client-side hooks wrapping the FastAPI backend.
 * Falls back to mock data when the API is unreachable (dev/demo mode).
 */

import { useState, useEffect, useCallback } from "react";
import { FLIGHTS, STATS, Flight } from "@/lib/mock-data";

const API_BASE = "/api/v1";

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("fs_access_token")
      : null;

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail ?? `HTTP ${res.status}`);
  }
  return res.json();
}

// ── Types ─────────────────────────────────────────────────────
export interface FlightFilters {
  airline?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
}

export interface PaginatedFlights {
  items: Flight[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface DashboardStats {
  totalMiles: number;
  milesThisYear: number;
  uncreditedFlights: number;
  pendingFlights: number;
  milesAtRisk: number;
  upcomingDeadlines: number;
  totalFlights: number;
  creditedFlights: number;
  expiredFlights: number;
  milesPerMonth: { month: string; miles: number }[];
}

// ── useFlights ────────────────────────────────────────────────
export function useFlights(
  filters: FlightFilters = {},
  page = 1,
  pageSize = 10
) {
  const [data, setData] = useState<PaginatedFlights | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Try real API first
      const limit = pageSize;
      const offset = (page - 1) * pageSize;
      const raw = await apiFetch<Flight[]>(
        `/flights?limit=${limit}&offset=${offset}`
      );
      setData({
        items: raw,
        total: raw.length,
        page,
        pageSize,
        totalPages: Math.ceil(raw.length / pageSize),
      });
    } catch {
      // Fall back to mock data with client-side filtering
      let items = [...FLIGHTS];

      if (filters.airline)
        items = items.filter((f) =>
          f.airline.toLowerCase().includes(filters.airline!.toLowerCase())
        );
      if (filters.status)
        items = items.filter((f) => f.status === filters.status);
      if (filters.search) {
        const q = filters.search.toLowerCase();
        items = items.filter(
          (f) =>
            f.flightNumber.toLowerCase().includes(q) ||
            f.origin.toLowerCase().includes(q) ||
            f.destination.toLowerCase().includes(q) ||
            f.airline.toLowerCase().includes(q) ||
            f.pnr.toLowerCase().includes(q)
        );
      }
      if (filters.dateFrom)
        items = items.filter((f) => f.date >= filters.dateFrom!);
      if (filters.dateTo)
        items = items.filter((f) => f.date <= filters.dateTo!);

      const total = items.length;
      const start = (page - 1) * pageSize;
      setData({
        items: items.slice(start, start + pageSize),
        total,
        page,
        pageSize,
        totalPages: Math.max(1, Math.ceil(total / pageSize)),
      });
    } finally {
      setLoading(false);
    }
  }, [filters.airline, filters.status, filters.search, filters.dateFrom, filters.dateTo, page, pageSize]);

  useEffect(() => { load(); }, [load]);

  return { data, loading, error, refetch: load };
}

// ── useFlight(id) ─────────────────────────────────────────────
export function useFlight(id: string) {
  const [flight, setFlight] = useState<Flight | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    apiFetch<Flight>(`/flights/${id}`)
      .then(setFlight)
      .catch(() => {
        const mock = FLIGHTS.find((f) => f.id === id) ?? FLIGHTS[0];
        setFlight(mock);
      })
      .finally(() => setLoading(false));
  }, [id]);

  return { flight, loading, error };
}

// ── useDashboardStats ─────────────────────────────────────────
export function useDashboardStats() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentFlights, setRecentFlights] = useState<Flight[]>([]);
  const [milesOverTime, setMilesOverTime] = useState<{ month: string; miles: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<Flight[]>("/flights?limit=200")
      .then((flights) => {
        const credited = flights.filter((f) => f.status === "credited").length;
        const uncredited = flights.filter((f) => f.status === "uncredited" || (f as any).status === "not_credited").length;
        const pending = flights.filter((f) => f.status === "pending").length;
        const expired = flights.filter((f) => f.status === "expired").length;
        const totalMiles = flights.reduce((s, f) => s + ((f as any).milesTotal ?? 0), 0);
        const monthly = _buildMonthlyChart(flights);

        setStats({
          totalMiles,
          milesThisYear: totalMiles,
          uncreditedFlights: uncredited,
          pendingFlights: pending,
          milesAtRisk: 0,
          upcomingDeadlines: 0,
          totalFlights: flights.length,
          creditedFlights: credited,
          expiredFlights: expired,
          milesPerMonth: monthly,
        });
        setRecentFlights(flights.slice(0, 10));
        setMilesOverTime(monthly);
      })
      .catch(() => {
        // Mock fallback
        const monthly = [
          { month: "Nov", miles: 8420 },
          { month: "Dez", miles: 12300 },
          { month: "Jan", miles: 6800 },
          { month: "Fev", miles: 15200 },
          { month: "Mar", miles: 9750 },
          { month: "Abr", miles: 32480 },
        ];
        setStats({ ...STATS, milesPerMonth: monthly });
        setRecentFlights(FLIGHTS.slice(0, 10));
        setMilesOverTime(monthly);
      })
      .finally(() => setLoading(false));
  }, []);

  return { stats, recentFlights, milesOverTime, loading };
}

function _buildMonthlyChart(flights: Flight[]) {
  const acc: Record<string, number> = {};
  for (const f of flights) {
    const m = f.date?.slice(0, 7) ?? "unknown";
    acc[m] = (acc[m] ?? 0) + ((f as any).milesTotal ?? 0);
  }
  return Object.entries(acc)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([month, miles]) => ({ month: month.slice(5), miles }));
}
