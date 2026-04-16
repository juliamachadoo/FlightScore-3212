import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { User, Mail, Bell, Shield, Plane, Plus, Edit2, Check, Trash2, Link as LinkIcon } from "lucide-react";

const PROGRAMS_AVAILABLE = [
  { airline: "LATAM", programName: "LATAM Pass", color: "#E31837" },
  { airline: "Gol", programName: "Smiles", color: "#FF6600" },
  { airline: "Azul", programName: "TudoAzul", color: "#003DA5" },
  { airline: "American Airlines", programName: "AAdvantage", color: "#005A91" },
  { airline: "United", programName: "MileagePlus", color: "#003087" },
  { airline: "Delta", programName: "SkyMiles", color: "#C8102E" },
  { airline: "Avianca", programName: "LifeMiles", color: "#E51B24" },
  { airline: "Copa Airlines", programName: "ConnectMiles", color: "#006494" },
];

const NOTIFICATION_OPTS = [
  { key: "email", label: "Email", desc: "Receber alertas por email" },
  { key: "push", label: "Push (app)", desc: "Notificações no celular" },
  { key: "sms", label: "SMS", desc: "Mensagens de texto" },
];

const DEADLINE_OPTS = [
  { key: "7d", label: "7 dias antes" },
  { key: "3d", label: "3 dias antes" },
  { key: "1d", label: "1 dia antes" },
  { key: "day0", label: "No dia" },
];

export default function Profile() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("programs");
  const [notifications, setNotifications] = useState({ email: true, push: true, sms: false });
  const [deadlines, setDeadlines] = useState({ "7d": true, "3d": true, "1d": true, "day0": false });
  const [mfa, setMfa] = useState(false);
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const initials = user?.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() || "U";

  const TABS = [
    { key: "programs", label: "Programas", icon: <Plane size={15} /> },
    { key: "notifications", label: "Notificações", icon: <Bell size={15} /> },
    { key: "security", label: "Segurança", icon: <Shield size={15} /> },
    { key: "account", label: "Conta", icon: <User size={15} /> },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-[24px] font-bold text-foreground">Perfil</h1>
        <p className="text-[14px] text-muted-foreground mt-0.5">Gerencie seus programas, notificações e segurança</p>
      </div>

      {/* User card */}
      <div className="fs-card flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-[#1E63F6] flex items-center justify-center text-white text-[20px] font-bold flex-shrink-0">
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-[18px] font-bold text-foreground">{user?.name}</h2>
          <p className="text-[14px] text-muted-foreground flex items-center gap-1.5">
            <Mail size={13} />{user?.email}
          </p>
        </div>
        <button className="flex items-center gap-2 text-[13px] font-semibold text-[#1E63F6] border border-[#1E63F6] px-3 py-2 rounded-xl hover:bg-[rgba(30,99,246,0.05)] transition-colors">
          <Edit2 size={13} /> Editar
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-[#F5F7FA] p-1 rounded-2xl">
        {TABS.map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-[13px] font-semibold transition-all
              ${activeTab === tab.key
                ? "bg-white text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
              }`}>
            {tab.icon}
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab: Programs */}
      {activeTab === "programs" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[16px] font-bold text-foreground">Programas de fidelidade</h3>
            <button className="flex items-center gap-2 fs-btn-primary text-[13px] px-3 py-2 rounded-xl">
              <Plus size={14} /> Adicionar
            </button>
          </div>

          {/* Existing programs */}
          <div className="space-y-3">
            {user?.programs.map(prog => (
              <div key={prog.id} className="fs-card flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[rgba(30,99,246,0.08)] flex items-center justify-center flex-shrink-0">
                  <Plane size={18} className="text-[#1E63F6]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-[14px] font-bold text-foreground">{prog.programName}</p>
                    <span className="badge-blue text-[11px]">{prog.tier}</span>
                  </div>
                  <p className="text-[12px] text-muted-foreground font-mono">{prog.memberId}</p>
                </div>
                <div className="text-right">
                  <p className="text-[16px] font-bold text-foreground">{prog.totalMiles.toLocaleString("pt-BR")}</p>
                  <p className="text-[11px] text-muted-foreground">milhas</p>
                </div>
                <button className="text-muted-foreground hover:text-[#FF3B30] transition-colors p-1">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          {/* Available programs */}
          <div>
            <h4 className="text-[13px] font-bold text-muted-foreground uppercase tracking-wide mb-3">Adicionar novo programa</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PROGRAMS_AVAILABLE.filter(p => !user?.programs.find(up => up.programName === p.programName)).map(prog => (
                <button key={prog.programName}
                  className="fs-card flex flex-col items-center gap-2 py-4 text-center hover:border-[#1E63F6]/30 transition-all cursor-pointer">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${prog.color}15` }}>
                    <Plane size={16} style={{ color: prog.color }} />
                  </div>
                  <span className="text-[12px] font-semibold text-foreground">{prog.airline}</span>
                  <span className="text-[11px] text-muted-foreground">{prog.programName}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Gmail integration */}
          <div className="fs-card bg-gradient-to-r from-[rgba(30,99,246,0.04)] to-transparent border-[rgba(30,99,246,0.15)]">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E1E6ED] flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                </div>
                <div>
                  <p className="text-[14px] font-bold text-foreground">Importar via Gmail</p>
                  <p className="text-[12px] text-muted-foreground">Detecta confirmações de voo automaticamente</p>
                </div>
              </div>
              <button className="flex items-center gap-2 text-[13px] font-semibold text-[#1E63F6] border border-[#1E63F6] px-3 py-2 rounded-xl hover:bg-[rgba(30,99,246,0.05)] transition-colors flex-shrink-0">
                <LinkIcon size={13} /> Conectar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Notifications */}
      {activeTab === "notifications" && (
        <div className="space-y-4">
          <div className="fs-card space-y-4">
            <h3 className="text-[16px] font-bold text-foreground">Canais de notificação</h3>
            {NOTIFICATION_OPTS.map(opt => (
              <div key={opt.key} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="text-[14px] font-semibold text-foreground">{opt.label}</p>
                  <p className="text-[12px] text-muted-foreground">{opt.desc}</p>
                </div>
                <button
                  onClick={() => setNotifications(prev => ({ ...prev, [opt.key]: !prev[opt.key as keyof typeof notifications] }))}
                  className={`w-11 h-6 rounded-full transition-all relative ${
                    notifications[opt.key as keyof typeof notifications] ? "bg-[#1E63F6]" : "bg-[#E1E6ED]"
                  }`}>
                  <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all
                    ${notifications[opt.key as keyof typeof notifications] ? "left-[22px]" : "left-0.5"}`} />
                </button>
              </div>
            ))}
          </div>

          <div className="fs-card space-y-4">
            <h3 className="text-[16px] font-bold text-foreground">Alertas de prazo</h3>
            {DEADLINE_OPTS.map(opt => (
              <div key={opt.key} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <p className="text-[14px] text-foreground">{opt.label}</p>
                <button
                  onClick={() => setDeadlines(prev => ({ ...prev, [opt.key]: !prev[opt.key as keyof typeof deadlines] }))}
                  className={`w-11 h-6 rounded-full transition-all relative ${
                    deadlines[opt.key as keyof typeof deadlines] ? "bg-[#1E63F6]" : "bg-[#E1E6ED]"
                  }`}>
                  <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all
                    ${deadlines[opt.key as keyof typeof deadlines] ? "left-[22px]" : "left-0.5"}`} />
                </button>
              </div>
            ))}
          </div>

          <button onClick={save}
            className={`w-full py-3 rounded-xl text-[14px] font-semibold transition-all flex items-center justify-center gap-2
              ${saved ? "bg-[#34C759] text-white" : "bg-[#1E63F6] text-white hover:bg-[#1550D4]"}`}>
            {saved ? <><Check size={16} /> Salvo!</> : "Salvar preferências"}
          </button>
        </div>
      )}

      {/* Tab: Security */}
      {activeTab === "security" && (
        <div className="space-y-4">
          <div className="fs-card space-y-4">
            <h3 className="text-[16px] font-bold text-foreground">Autenticação em dois fatores</h3>
            <p className="text-[14px] text-muted-foreground">
              Proteja sua conta com uma camada extra de segurança via app autenticador ou SMS.
            </p>
            <div className="flex items-center justify-between py-2 border-t border-border">
              <div>
                <p className="text-[14px] font-semibold text-foreground">MFA ativo</p>
                <p className="text-[12px] text-muted-foreground">{mfa ? "Via app autenticador" : "Desativado"}</p>
              </div>
              <button onClick={() => setMfa(!mfa)}
                className={`w-11 h-6 rounded-full transition-all relative ${mfa ? "bg-[#1E63F6]" : "bg-[#E1E6ED]"}`}>
                <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${mfa ? "left-[22px]" : "left-0.5"}`} />
              </button>
            </div>
          </div>

          <div className="fs-card space-y-4">
            <h3 className="text-[16px] font-bold text-foreground">Alterar senha</h3>
            {["Senha atual", "Nova senha", "Confirmar nova senha"].map(label => (
              <div key={label}>
                <label className="block text-[12px] font-semibold text-muted-foreground mb-1">{label}</label>
                <input type="password" placeholder="••••••••"
                  className="w-full px-4 py-2.5 border border-border rounded-xl text-[14px] bg-background focus:outline-none focus:border-[#1E63F6] focus:ring-2 focus:ring-[rgba(30,99,246,0.1)]" />
              </div>
            ))}
            <button className="bg-[#1E63F6] text-white font-semibold text-[14px] px-5 py-2.5 rounded-xl hover:bg-[#1550D4] transition-all">
              Atualizar senha
            </button>
          </div>

          <div className="fs-card">
            <h3 className="text-[16px] font-bold text-foreground mb-2">Privacidade dos dados</h3>
            <p className="text-[13px] text-muted-foreground leading-relaxed">
              Seus dados são criptografados com AES-256. Informações sensíveis (ETKT, PNR) são armazenadas de forma segura. Nunca compartilhamos seus dados com terceiros.
            </p>
          </div>
        </div>
      )}

      {/* Tab: Account */}
      {activeTab === "account" && (
        <div className="space-y-4">
          <div className="fs-card space-y-4">
            <h3 className="text-[16px] font-bold text-foreground">Informações da conta</h3>
            {[
              { label: "Nome", value: user?.name || "" },
              { label: "Email", value: user?.email || "" },
            ].map(f => (
              <div key={f.label}>
                <label className="block text-[12px] font-semibold text-muted-foreground mb-1">{f.label}</label>
                <input defaultValue={f.value}
                  className="w-full px-4 py-2.5 border border-border rounded-xl text-[14px] bg-background focus:outline-none focus:border-[#1E63F6] focus:ring-2 focus:ring-[rgba(30,99,246,0.1)]" />
              </div>
            ))}
            <button onClick={save}
              className={`px-5 py-2.5 rounded-xl text-[14px] font-semibold transition-all flex items-center gap-2
                ${saved ? "bg-[#34C759] text-white" : "bg-[#1E63F6] text-white hover:bg-[#1550D4]"}`}>
              {saved ? <><Check size={15} /> Salvo!</> : "Salvar"}
            </button>
          </div>

          <div className="fs-card border-[rgba(255,59,48,0.2)]">
            <h3 className="text-[16px] font-bold text-[#FF3B30] mb-2">Zona de perigo</h3>
            <p className="text-[13px] text-muted-foreground mb-4">
              Ao excluir sua conta, todos os seus dados, voos e histórico serão permanentemente removidos.
            </p>
            <div className="flex gap-3">
              <button onClick={logout}
                className="text-[13px] font-semibold text-muted-foreground border border-border px-4 py-2.5 rounded-xl hover:text-foreground transition-colors">
                Sair da conta
              </button>
              <button className="text-[13px] font-semibold text-[#FF3B30] border border-[rgba(255,59,48,0.3)] px-4 py-2.5 rounded-xl hover:bg-[rgba(255,59,48,0.05)] transition-colors">
                Excluir conta
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
