/**
 * FlightScore — DeadlineAlertBanner
 * Sprint 9: persistent alert bar for flights with critical crediting deadlines.
 *
 * Shows per-flight rows with urgency level + days remaining + quick action.
 */

import React, { useState } from "react";
import { Link } from "wouter";

export interface CriticalFlight {
  id: string;
  airline: string;
  flight_number?: string;
  flight_date?: string;
  daysRemaining: number;
  status: string;
}

interface Props {
  flights: CriticalFlight[];
}

function urgencyClass(days: number) {
  if (days <= 3) return { bg: "bg-red-50", border: "border-red-200", text: "text-red-800", badge: "bg-red-500 text-white", icon: "🚨" };
  if (days <= 7) return { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-800", badge: "bg-orange-400 text-white", icon: "⚠️" };
  return { bg: "bg-yellow-50", border: "border-yellow-200", text: "text-yellow-800", badge: "bg-yellow-400 text-white", icon: "📋" };
}

export default function DeadlineAlertBanner({ flights }: Props) {
  const [collapsed, setCollapsed] = useState(false);

  if (!flights.length) return null;

  const mostUrgent = Math.min(...flights.map((f) => f.daysRemaining));
  const cls = urgencyClass(mostUrgent);

  if (collapsed) {
    return (
      <button
        onClick={() => setCollapsed(false)}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border ${cls.bg} ${cls.border} text-left transition-all hover:opacity-90`}
      >
        <span className="text-lg">{cls.icon}</span>
        <span className={`text-[13px] font-semibold ${cls.text}`}>
          {flights.length} voo{flights.length > 1 ? "s" : ""} com prazo crítico — clique para ver
        </span>
        <span className="ml-auto text-[12px] text-gray-400">▼ expandir</span>
      </button>
    );
  }

  return (
    <div className={`rounded-xl border ${cls.border} ${cls.bg} overflow-hidden`}>
      {/* Header */}
      <div className={`flex items-center justify-between px-4 py-3 border-b ${cls.border}`}>
        <div className="flex items-center gap-2">
          <span className="text-lg">{cls.icon}</span>
          <span className={`text-[14px] font-bold ${cls.text}`}>
            {flights.length} voo{flights.length > 1 ? "s" : ""} com prazo crítico de crédito
          </span>
        </div>
        <button
          onClick={() => setCollapsed(true)}
          className="text-[12px] text-gray-400 hover:text-gray-600 transition-colors"
        >
          ✕ minimizar
        </button>
      </div>

      {/* Flight rows */}
      <div className="divide-y divide-orange-100">
        {flights.map((f) => {
          const rowCls = urgencyClass(f.daysRemaining);
          return (
            <div key={f.id} className="flex items-center gap-4 px-4 py-2.5">
              {/* Urgency badge */}
              <span className={`flex-shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full ${rowCls.badge}`}>
                {f.daysRemaining === 0 ? "HOJE!" : `${f.daysRemaining}d`}
              </span>

              {/* Flight info */}
              <div className="flex-1 min-w-0">
                <span className={`text-[13px] font-semibold ${cls.text}`}>
                  {f.airline}{f.flight_number ? ` · ${f.flight_number}` : ""}
                </span>
                {f.flight_date && (
                  <span className="text-[12px] text-gray-500 ml-2">
                    {new Date(f.flight_date).toLocaleDateString("pt-BR")}
                  </span>
                )}
              </div>

              {/* Action */}
              <Link
                href={`/app/flights/${f.id}`}
                className="flex-shrink-0 text-[12px] font-semibold text-blue-600 hover:text-blue-800 hover:underline transition-colors"
              >
                Creditar →
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
