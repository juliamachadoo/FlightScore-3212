import { useState, useRef } from "react";
import { Upload, Camera, FileText, Mail, Zap, Check, Brain, ArrowRight, X, Image, AlertCircle, RefreshCw } from "lucide-react";

type ImportMethod = "photo" | "pdf" | "screenshot" | "gmail" | null;
type Step = "select" | "upload" | "uploading" | "processing" | "review" | "done" | "error";

interface OcrBlock { text: string; confidence: number; }
interface OcrPossibleFields {
  airline?: string | null;
  flight_number?: string | null;
  flight_date?: string | null;
  departure_airport?: string | null;
  arrival_airport?: string | null;
  eticket?: string | null;
  pnr?: string | null;
  passenger_name?: string | null;
}
interface OcrResult {
  raw_text: string;
  blocks: OcrBlock[];
  possible_fields: OcrPossibleFields;
  provider: string;
  error?: string | null;
}
interface ReviewData {
  airline: string;
  flight_number: string;
  departure_airport: string;
  arrival_airport: string;
  flight_date: string;
  eticket: string;
  pnr: string;
  passenger_name: string;
  raw_text: string;
  provider: string;
  flight_id?: string | null;
}

const MOCK_OCR: OcrResult = {
  raw_text: "BOARDING PASS\nLATAM Airlines  LA 3040\nGRU → GIG\n15 JAN 2025  10:30\nPASSENGER: JOAO SILVA\nSEAT: 12A  CLASS: Y\nBOOKING REF: ABC123\nE-TICKET: 9574321098765",
  blocks: [
    { text: "LATAM Airlines  LA 3040", confidence: 0.99 },
    { text: "GRU → GIG", confidence: 0.98 },
    { text: "15 JAN 2025  10:30", confidence: 0.97 },
    { text: "BOOKING REF: ABC123", confidence: 0.95 },
    { text: "E-TICKET: 9574321098765", confidence: 0.94 },
  ],
  possible_fields: {
    airline: "LATAM Airlines",
    flight_number: "LA3040",
    flight_date: "2025-01-15",
    departure_airport: "GRU",
    arrival_airport: "GIG",
    eticket: "9574321098765",
    pnr: "ABC123",
    passenger_name: "JOAO SILVA",
  },
  provider: "mock",
};

const IMPORT_METHODS = [
  { id: "photo" as ImportMethod, icon: <Camera size={24} />, title: "Foto", desc: "Tire uma foto do bilhete impresso", accept: "image/*", color: "#1E63F6" },
  { id: "pdf" as ImportMethod, icon: <FileText size={24} />, title: "PDF", desc: "Envie o PDF da passagem", accept: ".pdf,application/pdf", color: "#FF9500" },
  { id: "screenshot" as ImportMethod, icon: <Image size={24} />, title: "Screenshot", desc: "Captura de tela do e-ticket", accept: "image/*", color: "#34C759" },
  { id: "gmail" as ImportMethod, icon: <Mail size={24} />, title: "Gmail", desc: "Conecte e importe automaticamente", accept: "", color: "#FF3B30" },
];

const PROCESS_STEPS = [
  { label: "Upload para S3", threshold: 15 },
  { label: "OCR — leitura do documento", threshold: 35 },
  { label: "Extração de campos", threshold: 55 },
  { label: "Identificação da companhia", threshold: 70 },
  { label: "Criando registro do voo", threshold: 90 },
  { label: "Concluído", threshold: 100 },
];

export default function Import() {
  const [method, setMethod] = useState<ImportMethod>(null);
  const [step, setStep] = useState<Step>("select");
  const [dragOver, setDragOver] = useState(false);
  const [progress, setProgress] = useState(0);
  const [review, setReview] = useState<ReviewData | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ── Simulate full pipeline (demo mode) ──────────────────────
  const simulatePipeline = () => {
    setStep("uploading");
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(p => {
        const next = p + Math.random() * 12 + 6;
        if (next >= 100) {
          clearInterval(interval);
          const pf = MOCK_OCR.possible_fields;
          setReview({
            airline: pf.airline ?? "",
            flight_number: pf.flight_number ?? "",
            departure_airport: pf.departure_airport ?? "",
            arrival_airport: pf.arrival_airport ?? "",
            flight_date: pf.flight_date ?? "",
            eticket: pf.eticket ?? "",
            pnr: pf.pnr ?? "",
            passenger_name: pf.passenger_name ?? "",
            raw_text: MOCK_OCR.raw_text,
            provider: MOCK_OCR.provider,
            flight_id: "demo-flight-id",
          });
          setStep("review");
          return 100;
        }
        if (next > 20) setStep("processing");
        return next;
      });
    }, 180);
  };

  // ── Real upload pipeline ─────────────────────────────────────
  const handleFile = async (file: File) => {
    setStep("uploading");
    setProgress(5);
    try {
      // Step 1: Upload
      const formData = new FormData();
      formData.append("file", file);
      const token = localStorage.getItem("fs_access_token");
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const uploadRes = await fetch("/api/v1/import/upload", {
        method: "POST",
        headers,
        body: formData,
      });
      setProgress(30);
      setStep("processing");

      if (!uploadRes.ok) {
        const err = await uploadRes.json();
        throw new Error(err.detail || "Upload falhou");
      }
      const { file_id } = await uploadRes.json();
      setProgress(50);

      // Step 2: Process
      const processRes = await fetch("/api/v1/import/process", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...headers },
        body: JSON.stringify({ file_id }),
      });
      setProgress(90);

      if (!processRes.ok) {
        const err = await processRes.json();
        throw new Error(err.detail || "Processamento OCR falhou");
      }
      const data = await processRes.json();
      setProgress(100);

      const pf = data.ocr?.possible_fields ?? {};
      setReview({
        airline: pf.airline ?? "",
        flight_number: pf.flight_number ?? "",
        departure_airport: pf.departure_airport ?? "",
        arrival_airport: pf.arrival_airport ?? "",
        flight_date: pf.flight_date ?? "",
        eticket: pf.eticket ?? "",
        pnr: pf.pnr ?? "",
        passenger_name: pf.passenger_name ?? "",
        raw_text: data.ocr?.raw_text ?? "",
        provider: data.ocr?.provider ?? "",
        flight_id: data.flight_id,
      });
      setStep("review");
    } catch (e: any) {
      setErrorMsg(e.message ?? "Erro desconhecido");
      setStep("error");
    }
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const confirm = () => setStep("done");

  const reset = () => {
    setMethod(null);
    setStep("select");
    setReview(null);
    setErrorMsg(null);
    setProgress(0);
  };

  const currentStepIdx = PROCESS_STEPS.findIndex(s => progress <= s.threshold);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-[24px] font-bold text-foreground">Importar passagem</h1>
        <p className="text-[14px] text-muted-foreground mt-0.5">
          IA extrai dados automaticamente — companhia, voo, ETKT, PNR e aeroportos.
        </p>
      </div>

      {/* ── Step: Select method ─────────────────────────────── */}
      {step === "select" && (
        <div className="space-y-4">
          <h2 className="text-[15px] font-semibold text-foreground">Como deseja importar?</h2>
          <div className="grid grid-cols-2 gap-3">
            {IMPORT_METHODS.map(m => (
              <button key={m.id}
                onClick={() => {
                  setMethod(m.id);
                  if (m.id === "gmail") { alert("Conectar Gmail — Sprint 5"); return; }
                  setStep("upload");
                }}
                className="fs-card text-left group hover:border-[#1E63F6]/40 hover:shadow-[0_4px_20px_rgba(30,99,246,0.08)] transition-all cursor-pointer p-5">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: `${m.color}14`, color: m.color }}>
                  {m.icon}
                </div>
                <p className="text-[14px] font-bold text-foreground mb-1">{m.title}</p>
                <p className="text-[12px] text-muted-foreground">{m.desc}</p>
              </button>
            ))}
          </div>

          {/* AI info card */}
          <div className="bg-[rgba(30,99,246,0.05)] border border-[rgba(30,99,246,0.15)] rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Brain size={16} className="text-[#1E63F6]" />
              <span className="text-[13px] font-semibold text-[#1E63F6]">Pipeline de ingestão</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                ["1. Upload", "Arquivo enviado para S3/MinIO"],
                ["2. OCR Agent", "Vision API extrai texto bruto"],
                ["3. Parsing", "Campos identificados por heurística + LLM"],
                ["4. Voo criado", "Registro com status pending para revisão"],
              ].map(([title, desc]) => (
                <div key={title} className="flex items-start gap-2 text-[12px]">
                  <Check size={12} className="text-[#34C759] mt-0.5 flex-shrink-0" />
                  <span><strong className="text-foreground">{title}</strong> — <span className="text-muted-foreground">{desc}</span></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Step: Upload ─────────────────────────────────────── */}
      {step === "upload" && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setStep("select")} className="text-muted-foreground hover:text-foreground transition-colors">
              <X size={20} />
            </button>
            <h2 className="text-[15px] font-semibold">
              {method === "pdf" ? "Enviar PDF" : method === "photo" ? "Enviar foto" : "Enviar screenshot"}
            </h2>
          </div>

          <input ref={fileInputRef} type="file"
            accept={IMPORT_METHODS.find(m => m.id === method)?.accept || "image/*,application/pdf"}
            className="hidden"
            onChange={handleFileInputChange} />

          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleFileDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer
              ${dragOver ? "border-[#1E63F6] bg-[rgba(30,99,246,0.04)]" : "border-[#E1E6ED] hover:border-[#1E63F6]/50 hover:bg-[rgba(30,99,246,0.02)]"}`}
          >
            <div className="w-16 h-16 rounded-2xl bg-[rgba(30,99,246,0.08)] flex items-center justify-center mx-auto mb-4">
              <Upload size={28} className="text-[#1E63F6]" />
            </div>
            <p className="text-[15px] font-semibold text-foreground mb-2">
              {dragOver ? "Solte aqui" : "Arraste ou clique para enviar"}
            </p>
            <p className="text-[12px] text-muted-foreground mb-4">
              {method === "pdf" ? "PDF até 20 MB" : "PNG, JPG, WEBP, HEIC até 20 MB"}
            </p>
            <span className="fs-btn-primary text-[13px] px-5 py-2.5 rounded-xl inline-block pointer-events-none">
              Selecionar arquivo
            </span>
          </div>

          <div className="text-center">
            <p className="text-[12px] text-muted-foreground mb-2">Sem arquivo? Teste com dados demo:</p>
            <button onClick={simulatePipeline}
              className="text-[13px] font-semibold text-[#1E63F6] border border-[#1E63F6] px-4 py-2 rounded-xl hover:bg-[rgba(30,99,246,0.05)] transition-colors">
              Simular importação demo
            </button>
          </div>
        </div>
      )}

      {/* ── Step: Uploading / Processing ─────────────────────── */}
      {(step === "uploading" || step === "processing") && (
        <div className="fs-card text-center py-12">
          <div className="w-16 h-16 rounded-2xl bg-[rgba(30,99,246,0.1)] flex items-center justify-center mx-auto mb-6">
            <Brain size={28} className="text-[#1E63F6] animate-pulse" />
          </div>
          <h2 className="text-[18px] font-bold text-foreground mb-2">
            {step === "uploading" ? "Enviando arquivo..." : "Processando com IA..."}
          </h2>
          <p className="text-[13px] text-muted-foreground mb-8">
            {step === "uploading" ? "Upload para armazenamento seguro (S3)" : "OCR Agent extraindo dados do documento"}
          </p>

          {/* Progress bar */}
          <div className="w-full bg-[#E1E6ED] rounded-full h-2 mb-6">
            <div className="bg-[#1E63F6] h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(progress, 100)}%` }} />
          </div>

          {/* Step checklist */}
          <div className="space-y-2 text-left max-w-xs mx-auto">
            {PROCESS_STEPS.map((s, i) => {
              const done = progress >= s.threshold;
              const active = !done && progress >= (PROCESS_STEPS[i - 1]?.threshold ?? 0);
              return (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all
                    ${done ? "bg-[#34C759]" : active ? "bg-[#1E63F6]" : "bg-[#E1E6ED]"}`}>
                    {done && <Check size={12} className="text-white" />}
                    {active && <div className="w-2 h-2 bg-white rounded-full animate-pulse" />}
                  </div>
                  <span className={`text-[13px] ${done ? "text-foreground font-medium" : active ? "text-[#1E63F6] font-medium" : "text-muted-foreground"}`}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Step: Review ─────────────────────────────────────── */}
      {step === "review" && review && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[rgba(52,199,89,0.12)] flex items-center justify-center">
              <Check size={16} className="text-[#34C759]" />
            </div>
            <div>
              <h2 className="text-[15px] font-bold text-foreground">Dados extraídos</h2>
              <p className="text-[12px] text-muted-foreground">
                Provider: <span className="font-mono font-semibold text-[#1E63F6]">{review.provider}</span>
                {review.flight_id && <> · flight_id: <span className="font-mono">{review.flight_id.slice(0, 8)}…</span></>}
              </p>
            </div>
          </div>

          {/* Editable fields */}
          <div className="fs-card space-y-4">
            <h3 className="text-[12px] font-bold text-muted-foreground uppercase tracking-wider">Voo</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Companhia", key: "airline" },
                { label: "Nº do voo", key: "flight_number" },
                { label: "Origem", key: "departure_airport" },
                { label: "Destino", key: "arrival_airport" },
                { label: "Data", key: "flight_date" },
                { label: "Passageiro", key: "passenger_name" },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-[11px] font-semibold text-muted-foreground mb-1">{f.label}</label>
                  <input
                    value={(review as any)[f.key] ?? ""}
                    onChange={e => setReview({ ...review, [f.key]: e.target.value })}
                    placeholder="—"
                    className="w-full px-3 py-2 border border-border rounded-xl text-[13px] bg-background focus:outline-none focus:border-[#1E63F6] font-mono"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="fs-card space-y-3">
            <h3 className="text-[12px] font-bold text-muted-foreground uppercase tracking-wider">Identificadores</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "PNR / Localizador", key: "pnr" },
                { label: "E-Ticket", key: "eticket" },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-[11px] font-semibold text-muted-foreground mb-1">{f.label}</label>
                  <input
                    value={(review as any)[f.key] ?? ""}
                    onChange={e => setReview({ ...review, [f.key]: e.target.value })}
                    placeholder="—"
                    className="w-full px-3 py-2 border border-border rounded-xl text-[13px] bg-background focus:outline-none focus:border-[#1E63F6] font-mono"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Raw OCR */}
          <details className="fs-card cursor-pointer">
            <summary className="text-[12px] font-semibold text-muted-foreground select-none">
              Ver texto bruto do OCR
            </summary>
            <pre className="mt-3 text-[11px] font-mono text-muted-foreground whitespace-pre-wrap bg-[#F5F7FA] rounded-lg p-3 overflow-auto max-h-40">
              {review.raw_text || "—"}
            </pre>
          </details>

          {/* Status note */}
          <div className="flex items-start gap-2 text-[12px] text-[#8C8C8C] bg-[#FFF8E1] border border-[#FFE082] rounded-xl p-3">
            <AlertCircle size={14} className="text-[#FF9500] flex-shrink-0 mt-0.5" />
            <span>
              Voo salvo com status <strong className="text-foreground">pending</strong>. Fare class será calculada na Sprint 5.
            </span>
          </div>

          <div className="flex gap-3">
            <button onClick={confirm}
              className="flex-1 fs-btn-primary py-3 rounded-xl flex items-center justify-center gap-2 text-[14px]">
              <Check size={16} /> Confirmar e salvar
            </button>
            <button onClick={reset}
              className="px-4 py-3 border border-border rounded-xl text-muted-foreground hover:text-foreground transition-colors text-[14px] font-semibold">
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* ── Step: Error ───────────────────────────────────────── */}
      {step === "error" && (
        <div className="fs-card text-center py-12">
          <div className="w-16 h-16 rounded-full bg-[rgba(255,59,48,0.1)] flex items-center justify-center mx-auto mb-4">
            <AlertCircle size={28} className="text-[#FF3B30]" />
          </div>
          <h2 className="text-[18px] font-bold text-foreground mb-2">Erro no processamento</h2>
          <p className="text-[13px] text-muted-foreground mb-6 font-mono">{errorMsg}</p>
          <button onClick={reset}
            className="fs-btn-primary px-6 py-2.5 rounded-xl flex items-center gap-2 justify-center mx-auto text-[14px]">
            <RefreshCw size={15} /> Tentar novamente
          </button>
        </div>
      )}

      {/* ── Step: Done ───────────────────────────────────────── */}
      {step === "done" && review && (
        <div className="fs-card text-center py-12">
          <div className="w-16 h-16 rounded-full bg-[rgba(52,199,89,0.12)] flex items-center justify-center mx-auto mb-4">
            <Check size={28} className="text-[#34C759]" />
          </div>
          <h2 className="text-[20px] font-bold text-foreground mb-2">Passagem importada!</h2>
          <p className="text-[14px] text-muted-foreground mb-1">
            {review.flight_number} · {review.departure_airport} → {review.arrival_airport}
          </p>
          <p className="text-[13px] text-[#FF9500] font-semibold mb-1">
            Status: pending — aguardando fare class (Sprint 5)
          </p>
          {review.flight_id && (
            <p className="text-[12px] text-muted-foreground font-mono mb-6">
              flight_id: {review.flight_id}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={reset}
              className="fs-btn-primary px-6 py-2.5 rounded-xl flex items-center gap-2 justify-center text-[14px]">
              <Upload size={15} /> Importar outra
            </button>
            <a href="/app/flights"
              className="px-6 py-2.5 border border-border rounded-xl text-[14px] font-semibold text-foreground hover:border-[#1E63F6] hover:text-[#1E63F6] transition-colors flex items-center gap-2 justify-center">
              Ver voos <ArrowRight size={15} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
