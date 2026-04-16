import { FLIGHTS, STATS } from "@/lib/mock-data";
import { TrendingUp, Download, Plane, Award } from "lucide-react";

const MONTHS = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
const MONTHLY_DATA = [4200, 0, 8300, 12400, 0, 0, 0, 0, 0, 0, 0, 0];
const MAX_MILES = Math.max(...MONTHLY_DATA);

const BY_PROGRAM = [
  { program: "LATAM Pass", miles: 84320, flights: 12, color: "#1E63F6" },
  { program: "Smiles", miles: 22150, flights: 5, color: "#FF9500" },
  { program: "TudoAzul", miles: 41800, flights: 8, color: "#34C759" },
];

const BY_AIRLINE = [
  { airline: "LATAM", code: "LA", miles: 91400, flights: 15 },
  { airline: "Gol", code: "G3", miles: 22150, flights: 5 },
  { airline: "Azul", code: "AD", miles: 41800, flights: 8 },
];

export default function Reports() {
  const totalByProgram = BY_PROGRAM.reduce((a, b) => a + b.miles, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[24px] font-bold text-foreground">Relatórios</h1>
          <p className="text-[14px] text-muted-foreground mt-0.5">Análise de milhas — 2026</p>
        </div>
        <button className="flex items-center gap-2 border border-border text-[13px] font-semibold px-4 py-2.5 rounded-xl text-foreground hover:border-[#1E63F6] hover:text-[#1E63F6] transition-colors">
          <Download size={15}/> Exportar CSV
        </button>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total de milhas", value: STATS.totalMiles.toLocaleString("pt-BR"), sub: "todos os programas", icon: <Award size={18}/>, color: "#1E63F6" },
          { label: "Este ano", value: STATS.milesThisYear.toLocaleString("pt-BR"), sub: "milhas ganhas em 2026", icon: <TrendingUp size={18}/>, color: "#34C759" },
          { label: "Milhas perdidas", value: "2.103", sub: "prazo expirado", icon: <Plane size={18}/>, color: "#FF3B30" },
          { label: "Recuperadas", value: "5.200", sub: "via crédito retroativo", icon: <Award size={18}/>, color: "#FF9500" },
        ].map((s, i) => (
          <div key={i} className="fs-card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wide">{s.label}</span>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${s.color}14`, color: s.color }}>
                {s.icon}
              </div>
            </div>
            <p className="text-[22px] font-bold text-foreground leading-none mb-1">{s.value}</p>
            <p className="text-[11px] text-muted-foreground">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Monthly chart */}
      <div className="fs-card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[16px] font-bold text-foreground">Milhas por mês</h2>
          <span className="text-[12px] text-muted-foreground">2026</span>
        </div>
        <div className="flex items-end gap-1.5 h-40">
          {MONTHS.map((m, i) => {
            const val = MONTHLY_DATA[i];
            const pct = MAX_MILES > 0 ? (val / MAX_MILES) * 100 : 0;
            return (
              <div key={m} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex flex-col justify-end" style={{ height: "128px" }}>
                  <div
                    className="w-full rounded-t-md transition-all duration-300"
                    style={{
                      height: `${pct}%`,
                      minHeight: val > 0 ? "4px" : "0",
                      background: val > 0 ? "#1E63F6" : "#E1E6ED",
                    }}
                  />
                </div>
                <span className="text-[9px] text-muted-foreground">{m}</span>
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex items-center gap-4 text-[12px] text-muted-foreground">
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-[#1E63F6]"/><span>Milhas ganhas</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-[#E1E6ED]"/><span>Sem voos</span></div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* By program */}
        <div className="fs-card">
          <h2 className="text-[16px] font-bold text-foreground mb-5">Por programa</h2>
          <div className="space-y-4">
            {BY_PROGRAM.map(p => {
              const pct = Math.round((p.miles / totalByProgram) * 100);
              return (
                <div key={p.program}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[13px] font-semibold text-foreground">{p.program}</span>
                    <div className="text-right">
                      <span className="text-[14px] font-bold text-foreground">{p.miles.toLocaleString("pt-BR")}</span>
                      <span className="text-[11px] text-muted-foreground ml-1">· {p.flights} voos</span>
                    </div>
                  </div>
                  <div className="w-full bg-[#F5F7FA] rounded-full h-2">
                    <div className="h-2 rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, background: p.color }}/>
                  </div>
                  <span className="text-[11px] text-muted-foreground">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* By airline */}
        <div className="fs-card">
          <h2 className="text-[16px] font-bold text-foreground mb-5">Por companhia</h2>
          <div className="space-y-3">
            {BY_AIRLINE.map(a => (
              <div key={a.airline} className="flex items-center gap-3 p-3 rounded-xl bg-[#F5F7FA]">
                <div className="w-10 h-10 rounded-xl bg-[rgba(30,99,246,0.1)] flex items-center justify-center">
                  <span className="text-[11px] font-bold text-[#1E63F6]">{a.code}</span>
                </div>
                <div className="flex-1">
                  <p className="text-[13px] font-semibold text-foreground">{a.airline}</p>
                  <p className="text-[11px] text-muted-foreground">{a.flights} voos</p>
                </div>
                <p className="text-[15px] font-bold text-foreground">{a.miles.toLocaleString("pt-BR")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Status breakdown */}
      <div className="fs-card">
        <h2 className="text-[16px] font-bold text-foreground mb-5">Status dos voos</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Creditados", count: STATS.creditedFlights, total: STATS.totalFlights, color: "#34C759" },
            { label: "Não creditados", count: STATS.uncreditedFlights, total: STATS.totalFlights, color: "#FF3B30" },
            { label: "Pendentes", count: STATS.pendingFlights, total: STATS.totalFlights, color: "#FF9500" },
            { label: "Expirados", count: STATS.expiredFlights, total: STATS.totalFlights, color: "#8C8C8C" },
          ].map(s => (
            <div key={s.label} className="text-center p-4 bg-[#F5F7FA] rounded-xl">
              <div className="text-[28px] font-bold" style={{ color: s.color }}>{s.count}</div>
              <div className="text-[11px] text-muted-foreground mt-1">{s.label}</div>
              <div className="text-[11px] font-semibold text-foreground mt-0.5">
                {Math.round((s.count / s.total) * 100)}% dos voos
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fare class breakdown */}
      <div className="fs-card">
        <h2 className="text-[16px] font-bold text-foreground mb-5">Distribuição de Fare Classes</h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {Object.entries(
            FLIGHTS.reduce((acc, f) => {
              if (f.fareClass) acc[f.fareClass] = (acc[f.fareClass] || 0) + 1;
              return acc;
            }, {} as Record<string, number>)
          ).map(([cls, count]) => (
            <div key={cls} className="text-center p-3 border border-border rounded-xl">
              <div className="text-[20px] font-bold text-[#1E63F6] font-mono">{cls}</div>
              <div className="text-[12px] text-muted-foreground mt-0.5">{count} voo{count > 1 ? "s" : ""}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
