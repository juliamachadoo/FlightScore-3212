import { Link } from "wouter";
import { Zap, Shield, Clock, Plane, ChevronRight, Check, Star, Upload, Brain, Bell, ArrowRight } from "lucide-react";

const AIRLINES = ["LATAM", "GOL", "AZUL", "TAM", "American", "United", "Delta", "Avianca"];

const FEATURES = [
  {
    icon: <Upload size={22} />,
    title: "Importação inteligente",
    desc: "Foto, PDF, screenshot ou Gmail. OCR extrai tudo automaticamente — companhia, voo, ETKT, PNR, fare class."
  },
  {
    icon: <Brain size={22} />,
    title: "Cálculo automático de milhas",
    desc: "Base, bônus, EQMs — calculados com tabelas internas por fare class e companhia aérea em tempo real."
  },
  {
    icon: <Zap size={22} />,
    title: "Detecção de voos não creditados",
    desc: "O sistema monitora automaticamente e alerta quando um voo não recebe crédito no prazo esperado."
  },
  {
    icon: <Bell size={22} />,
    title: "Alertas de prazo crítico",
    desc: "Notificações em 7d, 3d e 1d antes do prazo expirar. Nunca perca mais milhas por esquecimento."
  },
  {
    icon: <Shield size={22} />,
    title: "Crédito retroativo guiado",
    desc: "Formulário pré-preenchido com todos os dados do voo. Um clique para iniciar o processo junto à companhia."
  },
  {
    icon: <Clock size={22} />,
    title: "Histórico completo",
    desc: "Portal web com filtros, relatórios e histórico de todos os voos, milhas e créditos solicitados."
  }
];

const STEPS = [
  { num: "01", title: "Importe sua passagem", desc: "Tire foto, envie PDF ou conecte seu Gmail. O OCR extrai todos os dados em segundos." },
  { num: "02", title: "Milhas calculadas automaticamente", desc: "Base, bônus, EQMs — tudo calculado pela fare class e programa de fidelidade." },
  { num: "03", title: "Monitore e receba alertas", desc: "Sistema detecta voos sem crédito e avisa nos momentos certos antes do prazo." },
  { num: "04", title: "Crédito com 1 clique", desc: "Formulário retroativo pré-preenchido. Solicite direto para a companhia sem esforço." },
];

const PLANS = [
  {
    name: "Gratuito",
    price: "R$0",
    period: "/mês",
    desc: "Para começar a organizar",
    features: ["5 voos por mês", "Cálculo básico de milhas", "Alertas por email", "Importação por foto"],
    cta: "Começar grátis",
    highlight: false
  },
  {
    name: "Pro",
    price: "R$19",
    period: "/mês",
    desc: "Para viajantes frequentes",
    features: ["Voos ilimitados", "Cálculo completo + EQMs", "Alertas multicanal (push, email, SMS)", "Importação via Gmail", "Crédito retroativo guiado", "Portal web completo", "Relatórios e exportação"],
    cta: "Assinar Pro",
    highlight: true
  },
  {
    name: "Business",
    price: "R$79",
    period: "/mês",
    desc: "Para equipes e empresas",
    features: ["Tudo do Pro", "Múltiplos usuários (até 10)", "API de integração", "Relatórios corporativos", "Suporte prioritário", "SLA garantido"],
    cta: "Falar com vendas",
    highlight: false
  }
];

const TESTIMONIALS = [
  { name: "Ana Lima", role: "Executiva de Vendas", text: "Recuperei 34.000 milhas que teriam expirado. O FlightScore me avisou na hora certa.", stars: 5 },
  { name: "Rafael Torres", role: "Consultor de Viagens", text: "Ferramenta essencial. Importo qualquer passagem em 10 segundos e o cálculo é perfeito.", stars: 5 },
  { name: "Mariana Costa", role: "Gerente de Marketing", text: "O crédito retroativo guiado me salvou duas vezes. Interface impecável, muito fácil de usar.", stars: 5 },
];

const FAQ_ITEMS = [
  { q: "Quantas companhias aéreas são suportadas?", a: "Suportamos todas as principais companhias brasileiras (LATAM, Gol, Azul) e mais de 50 companhias internacionais com tabelas de multiplicadores atualizadas." },
  { q: "Como funciona a importação via Gmail?", a: "Você conecta sua conta Google com permissão de leitura. O sistema busca e-mails de confirmação de voo automaticamente, extraindo todos os dados sem intervenção manual." },
  { q: "O FlightScore acessa meu programa de fidelidade?", a: "Não — o FlightScore calcula e monitora, mas não acessa sua conta nos programas. Você mantém total controle de acesso." },
  { q: "Como é calculado o crédito retroativo?", a: "Ao detectar um voo não creditado, geramos um formulário pré-preenchido com os dados exatos que cada companhia requer para solicitação retroativa." },
  { q: "Meus dados são seguros?", a: "Sim. Usamos OAuth2, criptografia AES-256 para dados sensíveis e MFA opcional. Nunca compartilhamos seus dados com terceiros." },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#E1E6ED]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#1E63F6] flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <span className="text-[16px] font-bold text-[#1A1A1A] tracking-tight">FlightScore</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {["Funcionalidades", "Como funciona", "Preços", "FAQ"].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(/ /g,"-")}`}
                className="text-[14px] font-medium text-[#8C8C8C] hover:text-[#1A1A1A] transition-colors">
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-[14px] font-semibold text-[#1A1A1A] hover:text-[#1E63F6] transition-colors hidden md:block">
              Entrar
            </Link>
            <Link href="/signup" className="fs-btn-primary text-[14px] px-4 py-2 rounded-xl">
              Começar grátis
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-28 pb-20 px-4 sm:px-6 bg-gradient-to-b from-[#F5F7FA] to-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#1E63F6]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#7AB8FF]/8 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-[rgba(30,99,246,0.08)] text-[#1E63F6] text-[13px] font-semibold px-4 py-1.5 rounded-full mb-6 animate-fade-up">
            <Zap size={14} />
            Copiloto inteligente de milhas
          </div>
          <h1 className="text-[42px] sm:text-[56px] font-bold text-[#1A1A1A] leading-[1.1] tracking-tight mb-6 animate-fade-up stagger-1">
            Nunca mais perca<br />
            <span className="text-[#1E63F6]">milhas não creditadas</span>
          </h1>
          <p className="text-[18px] text-[#8C8C8C] leading-relaxed max-w-2xl mx-auto mb-8 animate-fade-up stagger-2">
            Importe passagens por foto, PDF ou Gmail. O FlightScore extrai os dados, calcula suas milhas, detecta voos sem crédito e avisa você antes do prazo expirar.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8 animate-fade-up stagger-3">
            <Link href="/signup" className="fs-btn-primary text-[15px] px-6 py-3 rounded-xl flex items-center gap-2 w-full sm:w-auto justify-center">
              Começar grátis <ArrowRight size={16} />
            </Link>
            <Link href="/app" className="text-[15px] font-semibold text-[#1E63F6] border border-[#1E63F6] px-6 py-3 rounded-xl hover:bg-[rgba(30,99,246,0.05)] transition-colors flex items-center gap-2 w-full sm:w-auto justify-center">
              Ver demo <ChevronRight size={16} />
            </Link>
          </div>
          <p className="text-[13px] text-[#8C8C8C] animate-fade-up stagger-4">
            Sem cartão de crédito · Cancelamento a qualquer momento
          </p>
        </div>

        {/* Stats strip */}
        <div className="max-w-3xl mx-auto mt-16 grid grid-cols-3 gap-4 sm:gap-8">
          {[
            { value: "148K+", label: "Milhas recuperadas" },
            { value: "2.400+", label: "Voos rastreados" },
            { value: "99,2%", label: "Precisão no cálculo" }
          ].map((s, i) => (
            <div key={i} className="text-center animate-fade-up" style={{ animationDelay: `${0.3 + i * 0.1}s` }}>
              <div className="text-[28px] sm:text-[36px] font-bold text-[#1A1A1A]">{s.value}</div>
              <div className="text-[13px] text-[#8C8C8C] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Airlines strip */}
      <div className="border-y border-[#E1E6ED] bg-[#F5F7FA] py-4 overflow-hidden">
        <div className="flex gap-12 items-center animate-[scroll_20s_linear_infinite] whitespace-nowrap">
          {[...AIRLINES, ...AIRLINES].map((a, i) => (
            <span key={i} className="text-[13px] font-semibold text-[#8C8C8C] tracking-wider uppercase flex-shrink-0">{a}</span>
          ))}
        </div>
        <style>{`@keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* Features */}
      <section id="funcionalidades" className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[32px] sm:text-[40px] font-bold text-[#1A1A1A] mb-4">Tudo que você precisa para<br />não perder mais milhas</h2>
            <p className="text-[16px] text-[#8C8C8C] max-w-xl mx-auto">De IA a alertas críticos — o FlightScore cobre todo o ciclo de vida das suas milhas.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <div key={i} className="fs-card group hover:border-[#1E63F6]/30 hover:shadow-[0_4px_24px_rgba(30,99,246,0.08)] transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-[rgba(30,99,246,0.1)] text-[#1E63F6] flex items-center justify-center mb-4 group-hover:bg-[#1E63F6] group-hover:text-white transition-colors">
                  {f.icon}
                </div>
                <h3 className="text-[16px] font-semibold text-[#1A1A1A] mb-2">{f.title}</h3>
                <p className="text-[14px] text-[#8C8C8C] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="como-funciona" className="py-20 px-4 sm:px-6 bg-[#F5F7FA]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[32px] sm:text-[40px] font-bold text-[#1A1A1A] mb-4">Como funciona</h2>
            <p className="text-[16px] text-[#8C8C8C]">De zero ao crédito retroativo em 4 passos simples.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step, i) => (
              <div key={i} className="relative">
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(100%-16px)] w-8 h-px bg-[#E1E6ED] z-10" />
                )}
                <div className="fs-card text-center">
                  <div className="w-12 h-12 rounded-full bg-[#1E63F6] text-white text-[18px] font-bold flex items-center justify-center mx-auto mb-4">
                    {step.num}
                  </div>
                  <h3 className="text-[15px] font-semibold text-[#1A1A1A] mb-2">{step.title}</h3>
                  <p className="text-[13px] text-[#8C8C8C] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="preços" className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[32px] sm:text-[40px] font-bold text-[#1A1A1A] mb-4">Preços simples e transparentes</h2>
            <p className="text-[16px] text-[#8C8C8C]">Comece grátis. Escale quando precisar.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {PLANS.map((plan, i) => (
              <div key={i} className={`fs-card relative flex flex-col
                ${plan.highlight ? "border-[#1E63F6] border-2 shadow-[0_8px_32px_rgba(30,99,246,0.16)]" : ""}`}>
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1E63F6] text-white text-[11px] font-bold px-3 py-1 rounded-full">
                    MAIS POPULAR
                  </div>
                )}
                <div className="mb-4">
                  <h3 className="text-[18px] font-bold text-[#1A1A1A]">{plan.name}</h3>
                  <p className="text-[13px] text-[#8C8C8C] mt-1">{plan.desc}</p>
                </div>
                <div className="mb-6">
                  <span className="text-[36px] font-bold text-[#1A1A1A]">{plan.price}</span>
                  <span className="text-[14px] text-[#8C8C8C]">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-6 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-[13px] text-[#1A1A1A]">
                      <Check size={14} className="text-[#34C759] mt-0.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className={`text-center text-[14px] font-semibold py-3 rounded-xl transition-all
                  ${plan.highlight
                    ? "bg-[#1E63F6] text-white hover:bg-[#1550D4] shadow-[0_4px_16px_rgba(30,99,246,0.3)]"
                    : "border border-[#E1E6ED] text-[#1A1A1A] hover:border-[#1E63F6] hover:text-[#1E63F6]"
                  }`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 bg-[#F5F7FA]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[32px] sm:text-[40px] font-bold text-[#1A1A1A] mb-4">O que nossos usuários dizem</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="fs-card">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} size={14} className="fill-[#FF9500] text-[#FF9500]" />
                  ))}
                </div>
                <p className="text-[14px] text-[#1A1A1A] leading-relaxed mb-4">"{t.text}"</p>
                <div>
                  <p className="text-[14px] font-semibold text-[#1A1A1A]">{t.name}</p>
                  <p className="text-[12px] text-[#8C8C8C]">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[32px] sm:text-[40px] font-bold text-[#1A1A1A] mb-4">Perguntas frequentes</h2>
          </div>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item, i) => (
              <details key={i} className="fs-card group cursor-pointer">
                <summary className="flex items-center justify-between text-[15px] font-semibold text-[#1A1A1A] list-none">
                  {item.q}
                  <ChevronRight size={16} className="text-[#8C8C8C] group-open:rotate-90 transition-transform flex-shrink-0 ml-4" />
                </summary>
                <p className="text-[14px] text-[#8C8C8C] leading-relaxed mt-3 pt-3 border-t border-[#E1E6ED]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 bg-[#1E63F6] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iNSIgY3k9IjUiIHI9IjIiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />
        <div className="max-w-2xl mx-auto text-center relative">
          <Plane size={32} className="text-white/70 mx-auto mb-4" />
          <h2 className="text-[32px] sm:text-[40px] font-bold text-white mb-4">Pronto para recuperar suas milhas?</h2>
          <p className="text-[16px] text-white/80 mb-8">Junte-se a milhares de viajantes que já pararam de perder milhas com o FlightScore.</p>
          <Link href="/signup" className="inline-flex items-center gap-2 bg-white text-[#1E63F6] text-[15px] font-bold px-8 py-4 rounded-xl hover:shadow-[0_8px_32px_rgba(0,0,0,0.2)] transition-all hover:-translate-y-0.5">
            Começar grátis agora <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 sm:px-6 border-t border-[#E1E6ED] bg-white">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#1E63F6] flex items-center justify-center">
              <Zap size={14} className="text-white" />
            </div>
            <span className="text-[14px] font-bold text-[#1A1A1A]">FlightScore</span>
          </div>
          <p className="text-[13px] text-[#8C8C8C]">© 2026 FlightScore. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            {["Privacidade", "Termos", "Contato"].map(l => (
              <a key={l} href="#" className="text-[13px] text-[#8C8C8C] hover:text-[#1A1A1A] transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
