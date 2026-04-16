/**
 * FlightScore — useRecommendation hook
 * Sprint 7: fetches best loyalty program for a given flight.
 * Falls back to local mock when API is unreachable.
 */

import { useState, useEffect } from "react";

const API_BASE = "/api/v1";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface ProgramResult {
  program: string;
  label: string;
  currency: string;
  eligible: boolean;
  base_miles: number;
  tier_bonus_miles: number;
  total_miles: number;
  accrual_tier: number;
  tier: string;
  tier_bonus_pct: number;
  miles_to_next_tier: number | null;
  next_tier_label: string | null;
  partner_discount_applied: boolean;
  score: number;
  reason: string;
}

export interface RecommendationResult {
  best_program: string;
  best_label: string;
  estimated_miles: number;
  currency: string;
  reason: string;
  ranking: ProgramResult[];
  flight_info: {
    airline: string;
    fare_class: string;
    distance_km: number;
  };
}

export interface RecommendationInput {
  airline: string;
  fare_class: string;
  distance_km: number;
}

// ── Mock fallback ─────────────────────────────────────────────────────────────

function mockRecommendation(input: RecommendationInput): RecommendationResult {
  const programs: ProgramResult[] = [
    {
      program: "latam_pass",
      label: "LATAM Pass",
      currency: "pontos",
      eligible: true,
      base_miles: Math.round(input.distance_km * 0.54 * 0.85),
      tier_bonus_miles: Math.round(input.distance_km * 0.54 * 0.85 * 0.5),
      total_miles: Math.round(input.distance_km * 0.54 * 0.85 * 1.5),
      accrual_tier: 0.85,
      tier: "gold",
      tier_bonus_pct: 0.5,
      miles_to_next_tier: 5200,
      next_tier_label: "Platinum",
      partner_discount_applied: false,
      score: Math.round(input.distance_km * 0.54 * 0.85 * 1.5) + 200,
      reason: "companhia titular do programa; bônus de categoria gold (+50%); faltam 5.200 milhas para Platinum",
    },
    {
      program: "smiles",
      label: "Smiles (GOL)",
      currency: "milhas",
      eligible: true,
      base_miles: Math.round(input.distance_km * 0.54 * 0.7),
      tier_bonus_miles: 0,
      total_miles: Math.round(input.distance_km * 0.54 * 0.7),
      accrual_tier: 0.7,
      tier: "none",
      tier_bonus_pct: 0,
      miles_to_next_tier: 10000,
      next_tier_label: "Prata",
      partner_discount_applied: true,
      score: Math.round(input.distance_km * 0.54 * 0.7),
      reason: "parceiro comercial (70% de acréscimo); você não está cadastrado neste programa",
    },
    {
      program: "aadvantage",
      label: "AAdvantage (American)",
      currency: "miles",
      eligible: true,
      base_miles: Math.round(input.distance_km * 0.54 * 0.8),
      tier_bonus_miles: 0,
      total_miles: Math.round(input.distance_km * 0.54 * 0.8),
      accrual_tier: 0.8,
      tier: "none",
      tier_bonus_pct: 0,
      miles_to_next_tier: null,
      next_tier_label: null,
      partner_discount_applied: true,
      score: Math.round(input.distance_km * 0.54 * 0.8),
      reason: "mesma aliança (80% de acréscimo); você não está cadastrado neste programa",
    },
  ];

  const best = programs[0];
  return {
    best_program: best.program,
    best_label: best.label,
    estimated_miles: best.total_miles,
    currency: best.currency,
    reason: best.reason,
    ranking: programs,
    flight_info: input,
  };
}

// ── Hook ──────────────────────────────────────────────────────────────────────

export function useRecommendation(input: RecommendationInput | null) {
  const [data, setData]       = useState<RecommendationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    if (!input || !input.airline || !input.fare_class || !input.distance_km) return;

    let cancelled = false;
    setLoading(true);
    setError(null);

    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("fs_access_token")
        : null;

    fetch(`${API_BASE}/recommendation`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(input),
    })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<RecommendationResult>;
      })
      .then((d) => {
        if (!cancelled) setData(d);
      })
      .catch(() => {
        // API unreachable → use mock
        if (!cancelled) setData(mockRecommendation(input));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [input?.airline, input?.fare_class, input?.distance_km]);

  return { data, loading, error };
}
