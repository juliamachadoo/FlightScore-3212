import { useState } from "react";
import { Link } from "wouter";
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Plane, ExternalLink, ClipboardCopy, Check } from "lucide-react";
import { type Flight } from "@/lib/mock-data";
import { type PaginatedFlights } from "@/hooks/use-flights";
import FlightStatusBadge from "./FlightStatusBadge";
import { TableRowSkeleton } from "./LoadingSkeleton";

interface Props {
  data: PaginatedFlights | null;
  loading: boolean;
  onPageChange: (p: number) => void;
  onSort?: (col: string) => void;
}

type SortKey = "date" | "airline" | "status";

export default function FlightTable({ data, loading, onPageChange }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("desc"); }
  };
  const setDir = setSortDir;

  const sorted = data?.items ? [...data.items].sort((a, b) => {
    const va = String((a as any)[sortKey] ?? "");
    const vb = String((b as any)[sortKey] ?? "");
    return sortDir === "asc" ? va.localeCompare(vb) : vb.localeCompare(va);
  }) : [];

  const SortIcon = ({ col }: { col: SortKey }) =>
    sortKey === col
      ? sortDir === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} />
      : <ChevronDown size={14} className="opacity-30" />;

  return (
    <div className="fs-card overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-border bg-[#FAFBFC]">
              <Th col="date" label="Data" sortKey={sortKey} onSort={handleSort} />
              <Th col="airline" label="Companhia / Voo" sortKey={sortKey} onSort={handleSort} />
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Rota</th>
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Fare</th>
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Milhas</th>
              <Th col="status" label="Status" sortKey={sortKey} onSort={handleSort} />
              <th className="px-4 py-3 text-left font-semibold text-muted-foreground">Prazo</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={8} />)
              : sorted.length === 0
              ? (
                <tr>
                  <td colSpan={8} className="py-16 text-center text-muted-foreground">
                    <Plane size={32} className="mx-auto mb-3 opacity-20" />
                    Nenhum voo encontrado
                  </td>
                </tr>
              )
              : sorted.map((f) => <FlightRow key={f.id} flight={f} />)
            }
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-[#FAFBFC]">
          <p className="text-[12px] text-muted-foreground">
            {data.total} voo{data.total !== 1 ? "s" : ""} · página {data.page} de {data.totalPages}
          </p>
          <div className="flex items-center gap-1">
            <PageBtn disabled={data.page === 1} onClick={() => onPageChange(data.page - 1)}>
              <ChevronLeft size={15} />
            </PageBtn>
            {Array.from({ length: data.totalPages }, (_, i) => i + 1)
              .filter(p => Math.abs(p - data.page) <= 2)
              .map(p => (
                <PageBtn key={p} active={p === data.page} onClick={() => onPageChange(p)}>
                  {p}
                </PageBtn>
              ))}
            <PageBtn disabled={data.page === data.totalPages} onClick={() => onPageChange(data.page + 1)}>
              <ChevronRight size={15} />
            </PageBtn>
          </div>
        </div>
      )}
    </div>
  );
}

// ── FlightRow ────────────────────────────────────────────────
function FlightRow({ flight: f }: { flight: Flight }) {
  const [copied, setCopied] = useState("");

  const copy = (v: string, k: string) => {
    navigator.clipboard.writeText(v);
    setCopied(k);
    setTimeout(() => setCopied(""), 1800);
  };

  const isUrgent = (f.daysUntilDeadline ?? 99) <= 3 && f.status === "uncredited";

  return (
    <tr className={`border-b border-border transition-colors hover:bg-[rgba(30,99,246,0.02)] group
      ${isUrgent ? "bg-[rgba(255,59,48,0.02)]" : ""}`}>
      {/* Date */}
      <td className="px-4 py-3 whitespace-nowrap">
        <span className="font-mono text-[12px] text-muted-foreground">
          {new Date(f.date).toLocaleDateString("pt-BR")}
        </span>
      </td>

      {/* Airline / Flight */}
      <td className="px-4 py-3 whitespace-nowrap">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[rgba(30,99,246,0.08)] flex items-center justify-center text-[10px] font-bold text-[#1E63F6]">
            {f.airlineCode}
          </div>
          <div>
            <p className="font-semibold text-foreground">{f.flightNumber}</p>
            <p className="text-[11px] text-muted-foreground">{f.airline}</p>
          </div>
        </div>
      </td>

      {/* Route */}
      <td className="px-4 py-3 whitespace-nowrap">
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-[13px]">{f.origin}</span>
          <Plane size={12} className="text-[#1E63F6]" />
          <span className="font-bold text-[13px]">{f.destination}</span>
        </div>
        <p className="text-[11px] text-muted-foreground">{f.originCity} → {f.destinationCity}</p>
      </td>

      {/* Fare */}
      <td className="px-4 py-3">
        {f.fareClass
          ? <span className="inline-block w-7 h-7 rounded-lg bg-[rgba(30,99,246,0.08)] text-[#1E63F6] text-[12px] font-bold text-center leading-7">{f.fareClass}</span>
          : <span className="text-[12px] text-muted-foreground">—</span>
        }
      </td>

      {/* Miles */}
      <td className="px-4 py-3 whitespace-nowrap">
        {f.milesTotal > 0
          ? <span className="font-semibold text-[#1E63F6]">+{f.milesTotal.toLocaleString("pt-BR")}</span>
          : <span className="text-muted-foreground text-[12px]">—</span>
        }
      </td>

      {/* Status */}
      <td className="px-4 py-3">
        <FlightStatusBadge status={f.status} size="sm" />
      </td>

      {/* Deadline */}
      <td className="px-4 py-3 whitespace-nowrap">
        <DeadlineBadge days={f.daysUntilDeadline} />
      </td>

      {/* Actions */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => copy(f.pnr, "pnr")}
            title="Copiar PNR"
            className="w-7 h-7 rounded-lg hover:bg-[#F5F7FA] flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            {copied === "pnr" ? <Check size={13} className="text-[#34C759]" /> : <ClipboardCopy size={13} />}
          </button>
          <Link href={`/app/flights/${f.id}`}>
            <a className="w-7 h-7 rounded-lg hover:bg-[rgba(30,99,246,0.08)] flex items-center justify-center text-[#1E63F6] transition-colors">
              <ExternalLink size={13} />
            </a>
          </Link>
        </div>
      </td>
    </tr>
  );
}

// ── Sub-components ────────────────────────────────────────────
function Th({ col, label, sortKey, onSort }: { col: any; label: string; sortKey: string; onSort: (c: any) => void }) {
  return (
    <th
      className="px-4 py-3 text-left font-semibold text-muted-foreground cursor-pointer hover:text-foreground transition-colors select-none"
      onClick={() => onSort(col)}
    >
      <div className="flex items-center gap-1">
        {label}
        {sortKey === col ? <ChevronDown size={13} /> : <ChevronDown size={13} className="opacity-20" />}
      </div>
    </th>
  );
}

function PageBtn({ children, onClick, disabled, active }: { children: React.ReactNode; onClick: () => void; disabled?: boolean; active?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-7 h-7 rounded-lg text-[12px] font-semibold flex items-center justify-center transition-colors
        ${active ? "bg-[#1E63F6] text-white" : "hover:bg-[#F5F7FA] text-muted-foreground hover:text-foreground"}
        ${disabled ? "opacity-30 cursor-not-allowed" : ""}`}
    >
      {children}
    </button>
  );
}

function DeadlineBadge({ days }: { days?: number }) {
  if (days === undefined || days === null) return <span className="text-[11px] text-muted-foreground">—</span>;
  if (days < 0) return <span className="text-[11px] font-semibold text-[#8C8C8C]">Expirado</span>;
  if (days === 0) return (
    <span className="inline-flex items-center gap-1 badge-danger text-[11px]">
      🚨 Hoje!
    </span>
  );
  if (days <= 3) return (
    <span className="inline-flex items-center gap-1 badge-danger text-[11px]">
      🚨 {days}d
    </span>
  );
  if (days <= 7) return (
    <span className="inline-flex items-center gap-1 badge-warn text-[11px]">
      ⚠️ {days}d
    </span>
  );
  if (days <= 15) return (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-yellow-600">
      📋 {days}d
    </span>
  );
  return <span className="text-[11px] text-muted-foreground">{days}d</span>;
}
