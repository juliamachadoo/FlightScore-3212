import { Link } from "wouter";
import { Plane, TrendingUp, Clock, CheckCircle, Upload } from "lucide-react";
import { useDashboardStats } from "@/hooks/use-flights";
import DashboardCard from "@/components/flights/DashboardCard";
import MilesChart from "@/components/flights/MilesChart";
import FlightStatusBadge from "@/components/flights/FlightStatusBadge";
import { CardSkeleton, ChartSkeleton } from "@/components/flights/LoadingSkeleton";
import DeadlineAlertBanner, { CriticalFlight } from "@/components/flights/DeadlineAlertBanner";

export default function Dashboard() {
  const { stats, recentFlights, milesOverTime, loading } = useDashboardStats();

  const CREDITING_WINDOW = 30;
  const criticalFlights: CriticalFlight[] = (recentFlights ?? [])
    .filter((f) => f.status !== "credited" && f.flight_date)
    .map((f) => {
      const flightMs  = new Date(f.flight_date!).getTime();
      const daysSince = Math.floor((Date.now() - flightMs) / 86_400_000);
      const remaining = CREDITING_WINDOW - daysSince;
      return { ...f, daysRemaining: remaining };
    })
    .filter((f) => f.daysRemaining >= 0 && f.daysRemaining <= 15)
    .sort((a, b) => a.daysRemaining - b.daysRemaining);

  return (
    <div className="space-y-6">
      <DeadlineAlertBanner flights={criticalFlights} />

      {/* Stat Cards */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardCard
            label="Total de Voos"
            value={stats?.totalFlights ?? 0}
            sub="cadastrados"
            color="blue"
            icon={Plane}
          />
          <DashboardCard
            label="Milhas Estimadas"
            value={(stats?.totalMiles ?? 0).toLocaleString("pt-BR")}
            sub="pontos totais"
            color="green"
            icon={TrendingUp}
          />
          <DashboardCard
            label="Pendentes"
            value={stats?.pendingFlights ?? 0}
            sub="a creditar"
            color="yellow"
            icon={Clock}
          />
          <DashboardCard
            label="Creditados"
            value={stats?.creditedFlights ?? 0}
            sub={`de ${stats?.totalFlights ?? 0} voos`}
            color="green"
            icon={CheckCircle}
          />
        </div>
      )}

      {/* Chart + Recent Flights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 fs-card p-5">
          <h2 className="text-[15px] font-semibold text-foreground mb-4">Milhas ao longo do tempo</h2>
          {loading ? <ChartSkeleton /> : <MilesChart data={milesOverTime} />}
        </div>

        <div className="fs-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold text-foreground">Voos Recentes</h2>
            <Link href="/app/flights" className="text-[13px] text-[#1E63F6] hover:underline">
              Ver todos
            </Link>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => <CardSkeleton key={i} />)}
            </div>
          ) : (recentFlights ?? []).length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground text-[13px]">Nenhum voo cadastrado ainda.</p>
              <Link href="/app/import" className="mt-2 inline-block text-[13px] text-[#1E63F6] hover:underline">
                Importar primeiro voo
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {(recentFlights ?? []).slice(0, 6).map((flight) => (
                <li key={flight.id} className="py-3">
                  <Link href={`/app/flights/${flight.id}`} className="flex items-center justify-between group">
                    <div>
                      <p className="text-[13px] font-medium text-foreground group-hover:text-[#1E63F6] transition-colors">
                        {flight.airline} · {(flight as any).flight_number || flight.flightNumber || "—"}
                      </p>
                      <p className="text-[12px] text-muted-foreground mt-0.5">
                        {flight.origin} → {flight.destination}
                      </p>
                      {(flight as any).flight_date && (
                        <p className="text-[11px] text-muted-foreground">
                          {new Date((flight as any).flight_date).toLocaleDateString("pt-BR")}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <FlightStatusBadge status={flight.status} size="sm" />
                      {(flight as any).estimated_miles && (
                        <span className="text-[11px] font-medium text-[#34C759]">
                          {(flight as any).estimated_miles.toLocaleString("pt-BR")} mi
                        </span>
                      )}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="fs-card p-5">
        <h2 className="text-[15px] font-semibold text-foreground mb-3">Ações Rápidas</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/app/import"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E63F6] text-white text-[13px] font-semibold rounded-xl hover:bg-[#1550D4] transition-colors"
          >
            <Upload size={14} />
            Importar Passagem
          </Link>
          <Link
            href="/app/flights"
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-foreground text-[13px] font-semibold rounded-xl hover:bg-accent/80 transition-colors"
          >
            <Plane size={14} />
            Meus Voos
          </Link>
        </div>
      </div>
    </div>
  );
}
