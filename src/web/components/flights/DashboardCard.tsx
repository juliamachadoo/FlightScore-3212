import { type LucideIcon } from "lucide-react";

interface Props {
  label: string;
  value: string | number;
  sub?: string;
  icon: LucideIcon;
  color?: "blue" | "green" | "red" | "yellow" | "gray";
  trend?: { value: string; up: boolean };
  onClick?: () => void;
}

const COLOR_MAP = {
  blue:   { bg: "bg-[rgba(30,99,246,0.08)]",   icon: "text-[#1E63F6]",  border: "hover:border-[#1E63F6]/30" },
  green:  { bg: "bg-[rgba(52,199,89,0.08)]",   icon: "text-[#34C759]",  border: "hover:border-[#34C759]/30" },
  red:    { bg: "bg-[rgba(255,59,48,0.08)]",   icon: "text-[#FF3B30]",  border: "hover:border-[#FF3B30]/30" },
  yellow: { bg: "bg-[rgba(255,149,0,0.08)]",   icon: "text-[#FF9500]",  border: "hover:border-[#FF9500]/30" },
  gray:   { bg: "bg-[#F5F7FA]",               icon: "text-[#8C8C8C]",  border: "hover:border-[#8C8C8C]/30" },
};

export default function DashboardCard({ label, value, sub, icon: Icon, color = "blue", trend, onClick }: Props) {
  const c = COLOR_MAP[color];

  return (
    <div
      onClick={onClick}
      className={`fs-card p-5 flex flex-col gap-3 transition-all ${c.border} ${onClick ? "cursor-pointer hover:shadow-md" : ""}`}
    >
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.bg}`}>
          <Icon size={20} className={c.icon} />
        </div>
        {trend && (
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${trend.up ? "bg-[#E8F9EE] text-[#1B7A38]" : "bg-[#FFEBEA] text-[#CC1100]"}`}>
            {trend.up ? "↑" : "↓"} {trend.value}
          </span>
        )}
      </div>
      <div>
        <p className="text-[26px] font-bold text-foreground leading-none">{value}</p>
        <p className="text-[13px] text-muted-foreground mt-1">{label}</p>
        {sub && <p className="text-[11px] text-muted-foreground mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}
