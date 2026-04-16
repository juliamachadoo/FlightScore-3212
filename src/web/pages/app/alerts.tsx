import { useState } from "react";
import { ALERTS, FLIGHTS } from "@/lib/mock-data";
import { Bell, AlertTriangle, Clock, CheckCircle, ExternalLink, X } from "lucide-react";

export default function Alerts() {
  const [alerts, setAlerts] = useState(ALERTS);
  const [filter, setFilter] = useState("all");

  const markRead = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
  };

  const markAllRead = () => {
    setAlerts(prev => prev.map(a => ({ ...a, read: true })));
  };

  const filtered = alerts.filter(a => {
    if (filter === "unread") return !a.read;
    if (filter === "deadline") return a.type.startsWith("deadline");
    if (filter === "uncredited") return a.type === "uncredited";
    return true;
  });

  const unreadCount = alerts.filter(a => !a.read).length;

  const getIcon = (type: string) => {
    if (type === "success") return <CheckCircle size={18} className="text-[#34C759]" />;
    if (type.startsWith("deadline_1")) return <AlertTriangle size={18} className="text-[#FF3B30]" />;
    if (type.startsWith("deadline")) return <Clock size={18} className="text-[#FF9500]" />;
    return <AlertTriangle size={18} className="text-[#FF3B30]" />;
  };

  const getBg = (type: string, read: boolean) => {
    if (read) return "bg-card";
    if (type === "success") return "bg-[rgba(52,199,89,0.04)] border-l-2 border-l-[#34C759]";
    if (type === "deadline_1d") return "bg-[rgba(255,59,48,0.04)] border-l-2 border-l-[#FF3B30]";
    if (type.startsWith("deadline")) return "bg-[rgba(255,149,0,0.04)] border-l-2 border-l-[#FF9500]";
    return "bg-[rgba(255,59,48,0.04)] border-l-2 border-l-[#FF3B30]";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[24px] font-bold text-foreground flex items-center gap-3">
            Alertas
            {unreadCount > 0 && (
              <span className="bg-[#FF3B30] text-white text-[12px] font-bold rounded-full px-2 py-0.5">
                {unreadCount}
              </span>
            )}
          </h1>
          <p className="text-[14px] text-muted-foreground mt-0.5">
            {unreadCount} não lidos de {alerts.length} alertas
          </p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead}
            className="text-[13px] font-semibold text-[#1E63F6] hover:underline">
            Marcar todos como lidos
          </button>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {[
          { key: "all", label: "Todos" },
          { key: "unread", label: "Não lidos" },
          { key: "deadline", label: "Prazos" },
          { key: "uncredited", label: "Não creditados" },
        ].map(tab => (
          <button key={tab.key} onClick={() => setFilter(tab.key)}
            className={`px-4 py-2 rounded-xl text-[13px] font-semibold transition-all
              ${filter === tab.key
                ? "bg-[#1E63F6] text-white"
                : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Alerts list */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="fs-card text-center py-12">
            <Bell size={32} className="text-muted-foreground mx-auto mb-3 opacity-40" />
            <p className="text-[15px] font-semibold text-foreground">Nenhum alerta</p>
            <p className="text-[13px] text-muted-foreground mt-1">Tudo em dia por aqui.</p>
          </div>
        ) : (
          filtered.map(alert => {
            const flight = FLIGHTS.find(f => f.id === alert.flightId);
            return (
              <div key={alert.id}
                className={`fs-card flex gap-4 transition-all ${getBg(alert.type, alert.read)} ${alert.read ? "opacity-60" : ""}`}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background: alert.type === "success" ? "rgba(52,199,89,0.1)"
                      : alert.type === "deadline_1d" ? "rgba(255,59,48,0.1)"
                        : "rgba(255,149,0,0.1)"
                  }}>
                  {getIcon(alert.type)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className={`text-[14px] font-semibold ${alert.read ? "text-muted-foreground" : "text-foreground"}`}>
                        {alert.title}
                        {!alert.read && (
                          <span className="ml-2 w-2 h-2 rounded-full bg-[#1E63F6] inline-block align-middle" />
                        )}
                      </p>
                      <p className="text-[13px] text-muted-foreground mt-0.5 leading-relaxed">{alert.message}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-[11px] text-muted-foreground whitespace-nowrap">
                        {new Date(alert.date + "T12:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })}
                      </span>
                      {!alert.read && (
                        <button onClick={() => markRead(alert.id)}
                          className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-lg hover:bg-[#F5F7FA]">
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Flight data summary */}
                  {flight && !alert.read && (
                    <div className="mt-3 flex items-center gap-3 flex-wrap">
                      <div className="flex items-center gap-2 text-[12px] bg-[#F5F7FA] px-3 py-1.5 rounded-lg text-foreground">
                        <span className="font-bold text-[#1E63F6]">{flight.airlineCode}</span>
                        <span>{flight.flightNumber}</span>
                        <span className="text-muted-foreground">{flight.origin}→{flight.destination}</span>
                      </div>
                      {(alert.type.startsWith("deadline") || alert.type === "uncredited") && (
                        <a href="/app/flights"
                          className="flex items-center gap-1.5 text-[12px] font-semibold text-white bg-[#1E63F6] px-3 py-1.5 rounded-lg hover:bg-[#1550D4] transition-colors">
                          <ExternalLink size={12} />
                          Solicitar crédito retroativo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Notification settings promo */}
      <div className="fs-card bg-gradient-to-r from-[rgba(30,99,246,0.06)] to-[rgba(122,184,255,0.06)] border-[rgba(30,99,246,0.2)]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[14px] font-bold text-foreground">Configure suas notificações</p>
            <p className="text-[13px] text-muted-foreground mt-0.5">
              Receba alertas por email, push e SMS nos momentos certos.
            </p>
          </div>
          <a href="/app/profile"
            className="flex-shrink-0 fs-btn-primary text-[13px] px-4 py-2.5 rounded-xl">
            Configurar
          </a>
        </div>
      </div>
    </div>
  );
}
