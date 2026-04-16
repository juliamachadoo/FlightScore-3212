export function CardSkeleton() {
  return (
    <div className="fs-card p-5 animate-pulse space-y-3">
      <div className="w-10 h-10 rounded-xl bg-[#E1E6ED]" />
      <div className="h-7 w-16 bg-[#E1E6ED] rounded-lg" />
      <div className="h-3 w-24 bg-[#E1E6ED] rounded" />
    </div>
  );
}

export function TableRowSkeleton({ cols = 7 }: { cols?: number }) {
  return (
    <tr className="border-b border-border">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-4 bg-[#E1E6ED] rounded animate-pulse" style={{ width: `${50 + Math.random() * 40}%` }} />
        </td>
      ))}
    </tr>
  );
}

export function ChartSkeleton() {
  return (
    <div className="animate-pulse space-y-2">
      <div className="h-4 w-32 bg-[#E1E6ED] rounded" />
      <div className="flex items-end gap-2 h-32">
        {[60, 85, 45, 95, 70, 100].map((h, i) => (
          <div key={i} className="flex-1 bg-[#E1E6ED] rounded-t" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}
