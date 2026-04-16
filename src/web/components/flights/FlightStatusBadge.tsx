interface Props {
  status: string;
  size?: "sm" | "md";
}

const MAP: Record<string, { label: string; bg: string; text: string; dot: string }> = {
  credited:    { label: "Creditado",       bg: "bg-[#E8F9EE]", text: "text-[#1B7A38]", dot: "bg-[#34C759]" },
  uncredited:  { label: "Não creditado",   bg: "bg-[#FFEBEA]", text: "text-[#CC1100]", dot: "bg-[#FF3B30]" },
  not_credited:{ label: "Não creditado",   bg: "bg-[#FFEBEA]", text: "text-[#CC1100]", dot: "bg-[#FF3B30]" },
  pending:     { label: "Pendente",        bg: "bg-[#FFF8E1]", text: "text-[#8A6000]", dot: "bg-[#FF9500]" },
  expired:     { label: "Expirado",        bg: "bg-[#F5F7FA]", text: "text-[#8C8C8C]", dot: "bg-[#8C8C8C]" },
  manual:      { label: "Manual",          bg: "bg-[#E8F0FE]", text: "text-[#1249C4]", dot: "bg-[#1E63F6]" },
};

export default function FlightStatusBadge({ status, size = "md" }: Props) {
  const s = MAP[status] ?? MAP["pending"];
  const px = size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-[12px]";

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-semibold ${px} ${s.bg} ${s.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${s.dot}`} />
      {s.label}
    </span>
  );
}
