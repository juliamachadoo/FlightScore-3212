import { useState } from "react";
import { Shield, Bell, Key, Globe, Check, Mail, RefreshCw, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { useGmail } from "@/hooks/use-gmail";

const SECTIONS = [
  { id: "notifications", icon: <Bell size={18}/>, label: "Notificações", desc: "Alertas, prazos e push" },
  { id: "security", icon: <Shield size={18}/>, label: "Segurança", desc: "Senha, MFA, sessões" },
  { id: "api", icon: <Key size={18}/>, label: "API & Integrações", desc: "Tokens, webhooks, Gmail" },
  { id: "general", icon: <Globe size={18}/>, label: "Geral", desc: "Idioma, fuso horário, moeda" },
];

export default function Settings() {
  const [activeSection, setActiveSection] = useState("notifications");
  const gmail = useGmail();
  const [saved, setSaved] = useState(false);
  const [notifs, setNotifs] = useState({ email: true, push: true, sms: false, digest: true });
  const [deadlines, setDeadlines] = useState({ d7: true, d3: true, d1: true, d0: false });
  const [mfa, setMfa] = useState(false);
  const [lang, setLang] = useState("pt-BR");
  const [currency, setCurrency] = useState("BRL");
  const [tz, setTz] = useState("America/Sao_Paulo");

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button onClick={onChange}
      className={`w-11 h-6 rounded-full transition-all relative flex-shrink-0 ${checked ? "bg-[#1E63F6]" : "bg-[#E1E6ED]"}`}>
      <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${checked ? "left-[22px]" : "left-0.5"}`}/>
    </button>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-bold text-foreground">Configurações</h1>
        <p className="text-[14px] text-muted-foreground mt-0.5">Preferências e segurança da conta</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-5">
        {/* Sidebar nav */}
        <div className="lg:col-span-1 space-y-1">
          {SECTIONS.map(s => (
            <button key={s.id} onClick={() => setActiveSection(s.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all
                ${activeSection === s.id
                  ? "bg-[rgba(30,99,246,0.1)] text-[#1E63F6]"
                  : "text-foreground hover:bg-[rgba(0,0,0,0.03)]"
                }`}>
              <span className={activeSection === s.id ? "text-[#1E63F6]" : "text-muted-foreground"}>{s.icon}</span>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold">{s.label}</p>
                <p className="text-[11px] text-muted-foreground">{s.desc}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-4">
          {activeSection === "notifications" && (
            <>
              <div className="fs-card space-y-4">
                <h3 className="text-[16px] font-bold text-foreground">Canais de notificação</h3>
                {[
                  { key: "email", label: "Email", desc: "Alertas enviados por email" },
                  { key: "push", label: "Push (app mobile)", desc: "Notificações no celular" },
                  { key: "sms", label: "SMS", desc: "Mensagens de texto" },
                  { key: "digest", label: "Digest semanal", desc: "Resumo de milhas toda segunda" },
                ].map(opt => (
                  <div key={opt.key} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div>
                      <p className="text-[14px] font-semibold text-foreground">{opt.label}</p>
                      <p className="text-[12px] text-muted-foreground">{opt.desc}</p>
                    </div>
                    <Toggle checked={notifs[opt.key as keyof typeof notifs]} onChange={() => setNotifs(p => ({ ...p, [opt.key]: !p[opt.key as keyof typeof notifs] }))} />
                  </div>
                ))}
              </div>
              <div className="fs-card space-y-4">
                <h3 className="text-[16px] font-bold text-foreground">Alertas de prazo</h3>
                <p className="text-[13px] text-muted-foreground">Quando avisar antes do prazo de crédito expirar?</p>
                {[
                  { key: "d7", label: "7 dias antes" },
                  { key: "d3", label: "3 dias antes" },
                  { key: "d1", label: "1 dia antes" },
                  { key: "d0", label: "No dia do vencimento" },
                ].map(opt => (
                  <div key={opt.key} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <p className="text-[14px] text-foreground">{opt.label}</p>
                    <Toggle checked={deadlines[opt.key as keyof typeof deadlines]} onChange={() => setDeadlines(p => ({ ...p, [opt.key]: !p[opt.key as keyof typeof deadlines] }))} />
                  </div>
                ))}
              </div>
            </>
          )}

          {activeSection === "security" && (
            <>
              <div className="fs-card space-y-4">
                <h3 className="text-[16px] font-bold text-foreground">Autenticação em dois fatores</h3>
                <p className="text-[13px] text-muted-foreground">Adicione uma camada extra de segurança com um app autenticador.</p>
                <div className="flex items-center justify-between py-2 border-t border-border">
                  <div>
                    <p className="text-[14px] font-semibold text-foreground">MFA ativo</p>
                    <p className="text-[12px] text-muted-foreground">{mfa ? "Configurado via TOTP" : "Desativado"}</p>
                  </div>
                  <Toggle checked={mfa} onChange={() => setMfa(!mfa)} />
                </div>
              </div>
              <div className="fs-card space-y-4">
                <h3 className="text-[16px] font-bold text-foreground">Alterar senha</h3>
                {["Senha atual", "Nova senha", "Confirmar nova senha"].map(l => (
                  <div key={l}>
                    <label className="block text-[12px] font-semibold text-muted-foreground mb-1.5">{l}</label>
                    <input type="password" placeholder="••••••••"
                      className="w-full px-4 py-2.5 border border-border rounded-xl text-[14px] bg-background focus:outline-none focus:border-[#1E63F6] focus:ring-2 focus:ring-[rgba(30,99,246,0.1)]"/>
                  </div>
                ))}
                <button className="bg-[#1E63F6] text-white font-semibold text-[14px] px-5 py-2.5 rounded-xl hover:bg-[#1550D4] transition-all">
                  Atualizar senha
                </button>
              </div>
              <div className="fs-card space-y-3">
                <h3 className="text-[16px] font-bold text-foreground">Sessões ativas</h3>
                {[
                  { device: "Chrome · macOS", location: "São Paulo, BR", current: true },
                  { device: "iPhone · iOS 18", location: "São Paulo, BR", current: false },
                ].map((s, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div>
                      <p className="text-[13px] font-semibold text-foreground">{s.device}</p>
                      <p className="text-[11px] text-muted-foreground">{s.location} {s.current && <span className="badge-success text-[10px] ml-1">atual</span>}</p>
                    </div>
                    {!s.current && <button className="text-[12px] font-semibold text-[#FF3B30] hover:underline">Encerrar</button>}
                  </div>
                ))}
              </div>
            </>
          )}

          {activeSection === "api" && (
            <>
              <div className="fs-card space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-[16px] font-bold text-foreground">Chave de API</h3>
                  <button className="text-[13px] font-semibold text-[#1E63F6] hover:underline">Gerar nova</button>
                </div>
                <div className="flex items-center gap-2 bg-[#F5F7FA] px-4 py-3 rounded-xl">
                  <code className="font-mono text-[13px] text-foreground flex-1">fs_live_••••••••••••••••••••••••••••••••</code>
                  <button className="text-muted-foreground hover:text-[#1E63F6] transition-colors p-1">
                    <Key size={14}/>
                  </button>
                </div>
                <p className="text-[12px] text-muted-foreground">Use para integrar o FlightScore com seus sistemas via REST API.</p>
              </div>
              {/* Gmail integration card */}
              <div className="fs-card space-y-4">
                <div className="flex items-center gap-2">
                  <Mail size={18} className="text-[#EA4335]"/>
                  <h3 className="text-[16px] font-bold text-foreground">Gmail</h3>
                  {gmail.gmailConnection && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[rgba(52,199,89,0.1)] text-[#34C759]">
                      Conectado
                    </span>
                  )}
                </div>

                {gmail.error && (
                  <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 text-[12px] rounded-xl px-4 py-3">
                    <AlertCircle size={14} className="mt-0.5 flex-shrink-0"/>
                    {gmail.error}
                  </div>
                )}

                {gmail.fetchResult && (
                  <div className="flex items-start gap-2 bg-green-50 border border-green-200 text-green-700 text-[12px] rounded-xl px-4 py-3">
                    <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0"/>
                    {gmail.fetchResult.message}
                  </div>
                )}

                {!gmail.gmailConnection ? (
                  <div>
                    <p className="text-[13px] text-muted-foreground mb-3">
                      Conecte sua conta Gmail para importar e-tickets automaticamente.
                      O FlightScore busca e-mails com padrões como "e-ticket", "ETKT", "itinerary" e "reserva".
                    </p>
                    <button
                      onClick={gmail.connect}
                      disabled={gmail.loading}
                      className="inline-flex items-center gap-2 text-[13px] font-semibold px-4 py-2 rounded-xl bg-white border-2 border-[#EA4335] text-[#EA4335] hover:bg-[rgba(234,67,53,0.04)] transition-colors disabled:opacity-50"
                    >
                      {gmail.loading ? <Loader2 size={14} className="animate-spin"/> : <Mail size={14}/>}
                      Conectar Gmail
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-border">
                      <div>
                        <p className="text-[13px] font-semibold text-foreground">{gmail.gmailConnection.email_address}</p>
                        <p className="text-[11px] text-muted-foreground">
                          {gmail.gmailConnection.last_synced_at
                            ? `Última sync: ${new Date(gmail.gmailConnection.last_synced_at).toLocaleString("pt-BR")}`
                            : "Nunca sincronizado"}
                        </p>
                      </div>
                      <button
                        onClick={() => gmail.disconnect(gmail.gmailConnection!.id)}
                        className="text-[12px] text-red-500 hover:text-red-700 font-medium hover:underline"
                      >
                        Desconectar
                      </button>
                    </div>

                    <button
                      onClick={gmail.fetchEmails}
                      disabled={gmail.fetching}
                      className="inline-flex items-center gap-2 text-[13px] font-semibold px-4 py-2 rounded-xl bg-[#1E63F6] text-white hover:bg-[#1550D4] transition-colors disabled:opacity-60"
                    >
                      {gmail.fetching
                        ? <><Loader2 size={14} className="animate-spin"/> Buscando...</>
                        : <><RefreshCw size={14}/> Buscar e-tickets agora</>
                      }
                    </button>
                  </div>
                )}
              </div>

              <div className="fs-card space-y-3">
                <h3 className="text-[16px] font-bold text-foreground">Webhook</h3>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-[13px] text-muted-foreground">Receber eventos FlightScore via HTTP POST</p>
                  </div>
                  <button className="text-[13px] font-semibold px-3 py-1.5 rounded-xl text-[#1E63F6] border border-[#1E63F6] hover:bg-[rgba(30,99,246,0.05)] transition-colors">
                    Configurar
                  </button>
                </div>
              </div>
            </>
          )}

          {activeSection === "general" && (
            <div className="fs-card space-y-5">
              <h3 className="text-[16px] font-bold text-foreground">Preferências gerais</h3>
              {[
                { label: "Idioma", value: lang, onChange: setLang, options: [["pt-BR","Português (Brasil)"], ["en-US","English"]] },
                { label: "Moeda", value: currency, onChange: setCurrency, options: [["BRL","R$ (Real)"], ["USD","US$ (Dólar)"], ["EUR","€ (Euro)"]] },
                { label: "Fuso horário", value: tz, onChange: setTz, options: [["America/Sao_Paulo","Brasília (GMT-3)"], ["America/New_York","New York (GMT-5)"], ["Europe/London","London (GMT+0)"]] },
              ].map(f => (
                <div key={f.label}>
                  <label className="block text-[13px] font-semibold text-foreground mb-1.5">{f.label}</label>
                  <select value={f.value} onChange={e => f.onChange(e.target.value)}
                    className="w-full border border-border rounded-xl text-[14px] py-2.5 px-4 bg-background focus:outline-none focus:border-[#1E63F6] text-foreground">
                    {f.options.map(([val, lbl]) => <option key={val} value={val}>{lbl}</option>)}
                  </select>
                </div>
              ))}
            </div>
          )}

          <button onClick={save}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-[14px] font-semibold transition-all
              ${saved ? "bg-[#34C759] text-white" : "bg-[#1E63F6] text-white hover:bg-[#1550D4]"}`}>
            {saved ? <><Check size={16}/> Salvo!</> : "Salvar alterações"}
          </button>
        </div>
      </div>
    </div>
  );
}
