/**
 * FlightScore — RecommendationPanel
 * Sprint 7: "Melhor programa para creditar" section in Flight Detail.
 *
 * Shows:
 *  - Winner card (best program + estimated miles + reason)
 *  - Expandable ranking table of all eligible programs
 *  - Tier progress bar when user is close to next tier
 */

import React, { useState } from "react";
import { useRecommendation, ProgramResult } from "@/hooks/use-recommendation";

// ── Sub-components ────────────────────────────────────────────────────────────

function TierBadge({ tier }: { tier: string }) {
  const colors: Record<string, string> = {
    none:     "bg-gray-100 text-gray-500",
    silver:   "bg-slate-200 text-slate-700",
    gold:     "bg-yellow-100 text-yellow-700",
    platinum: "bg-blue-100 text-blue-700",
    diamond:  "bg-purple-100 text-purple-700",
    // Brazilian
    prata:    "bg-slate-200 text-slate-700",
    ouro:     "bg-yellow-100 text-yellow-700",
    diamante: "bg-purple-100 text-purple-700",
  };
  const label: Record<string, string> = {
    none: "Sem categoria", silver: "Silver", gold: "Gold",
    platinum: "Platinum", diamond: "Diamond",
    prata: "Prata", ouro: "Ouro", diamante: "Diamante",
  };
  const cls = colors[tier.toLowerCase()] ?? "bg-gray-100 text-gray-500";
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cls}`}>
      {label[tier.toLowerCase()] ?? tier}
    </span>
  );
}

function TierProgress({
  milesToNext,
  nextLabel,
  currentMiles,
}: {
  milesToNext: number;
  nextLabel: string;
  currentMiles: number;
}) {
  const total = currentMiles + milesToNext;
  const pct   = total > 0 ? Math.min(100, Math.round((currentMiles / total) * 100)) : 0;
  return (
    <div className="mt-2">
      <div className="flex justify-between text-xs text-gray-500 mb-1">
        <span>Progresso para {nextLabel}</span>
        <span>{milesToNext.toLocaleString("pt-BR")} faltam</span>
      </div>
      <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-500 rounded-full transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function ProgramRow({ p, rank }: { p: ProgramResult; rank: number }) {
  return (
    <tr className={rank === 0 ? "bg-blue-50" : "hover:bg-gray-50 transition-colors"}>
      <td className="py-2.5 px-3 text-sm font-medium text-gray-800 flex items-center gap-2">
        {rank === 0 && (
          <span className="text-xs bg-blue-600 text-white rounded px-1.5 py-0.5 font-semibold">
            ★ Melhor
          </span>
        )}
        {p.label}
      </td>
      <td className="py-2.5 px-3 text-sm text-center">
        <TierBadge tier={p.tier} />
      </td>
      <td className="py-2.5 px-3 text-sm text-right text-gray-700">
        {p.base_miles.toLocaleString("pt-BR")}
      </td>
      <td className="py-2.5 px-3 text-sm text-right">
        {p.tier_bonus_miles > 0 ? (
          <span className="text-green-600 font-medium">
            +{p.tier_bonus_miles.toLocaleString("pt-BR")}
          </span>
        ) : (
          <span className="text-gray-400">—</span>
        )}
      </td>
      <td className="py-2.5 px-3 text-sm text-right font-semibold text-gray-900">
        {p.total_miles.toLocaleString("pt-BR")}
        <span className="text-xs font-normal text-gray-500 ml-1">{p.currency}</span>
      </td>
      <td className="py-2.5 px-3 text-xs text-gray-500 max-w-[220px] truncate" title={p.reason}>
        {p.reason}
      </td>
    </tr>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

interface RecommendationPanelProps {
  airline: string;
  fareClass: string;
  distanceKm: number;
  className?: string;
}

export default function RecommendationPanel({
  airline,
  fareClass,
  distanceKm,
  className = "",
}: RecommendationPanelProps) {
  const [expanded, setExpanded] = useState(false);

  const { data, loading } = useRecommendation(
    airline && fareClass && distanceKm
      ? { airline, fare_class: fareClass, distance_km: distanceKm }
      : null
  );

  if (!airline || !fareClass || !distanceKm) return null;

  if (loading) {
    return (
      <div className={`rounded-xl border border-gray-200 p-5 ${className}`}>
        <div className="h-4 w-48 bg-gray-200 rounded animate-pulse mb-3" />
        <div className="h-16 bg-gray-100 rounded animate-pulse" />
      </div>
    );
  }

  if (!data) return null;

  const best = data.ranking[0];

  return (
    <div className={`rounded-xl border border-blue-200 bg-white shadow-sm ${className}`}>
      {/* Header */}
      <div className="px-5 pt-5 pb-3 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
          Melhor programa para creditar
        </h3>
      </div>

      {/* Winner card */}
      <div className="px-5 py-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg font-bold text-gray-900">{data.best_label}</span>
              <TierBadge tier={best.tier} />
            </div>
            <p className="text-2xl font-extrabold text-blue-600">
              {data.estimated_miles.toLocaleString("pt-BR")}
              <span className="text-sm font-medium text-gray-500 ml-1">{data.currency}</span>
            </p>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">{data.reason}</p>

            {/* Tier progress */}
            {best.miles_to_next_tier != null && best.next_tier_label && (
              <TierProgress
                milesToNext={best.miles_to_next_tier}
                nextLabel={best.next_tier_label}
                currentMiles={best.total_miles}
              />
            )}
          </div>

          {/* Miles breakdown pill */}
          <div className="flex-shrink-0 bg-blue-50 rounded-lg px-4 py-3 text-center min-w-[90px]">
            <p className="text-xs text-blue-500 font-medium">Base</p>
            <p className="text-sm font-bold text-blue-700">
              {best.base_miles.toLocaleString("pt-BR")}
            </p>
            {best.tier_bonus_miles > 0 && (
              <>
                <p className="text-xs text-green-500 font-medium mt-1">Bônus</p>
                <p className="text-sm font-bold text-green-600">
                  +{best.tier_bonus_miles.toLocaleString("pt-BR")}
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Toggle ranking */}
      <div className="px-5 pb-4">
        <button
          onClick={() => setExpanded((v) => !v)}
          className="text-xs text-blue-600 hover:text-blue-800 font-medium underline-offset-2 hover:underline transition-colors"
        >
          {expanded ? "▲ Ocultar comparativo" : `▼ Ver todos os ${data.ranking.length} programas`}
        </button>
      </div>

      {/* Full ranking table */}
      {expanded && (
        <div className="border-t border-gray-100 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
                <th className="py-2 px-3">Programa</th>
                <th className="py-2 px-3 text-center">Categoria</th>
                <th className="py-2 px-3 text-right">Base</th>
                <th className="py-2 px-3 text-right">Bônus</th>
                <th className="py-2 px-3 text-right">Total</th>
                <th className="py-2 px-3">Motivo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.ranking.map((p, i) => (
                <ProgramRow key={p.program} p={p} rank={i} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
