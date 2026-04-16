/**
 * MilesChart — lightweight SVG bar chart, no library needed.
 * Renders monthly miles accumulated over the last 6 months.
 */
interface DataPoint { month: string; miles: number; }

interface Props {
  data: DataPoint[];
  height?: number;
}

export default function MilesChart({ data, height = 120 }: Props) {
  if (!data.length) return null;

  const max = Math.max(...data.map(d => d.miles), 1);
  const barW = 32;
  const gap = 12;
  const padX = 8;
  const padY = 16;
  const totalW = data.length * (barW + gap) - gap + padX * 2;
  const chartH = height;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${totalW} ${chartH + padY + 20}`}
        className="w-full max-w-full"
        style={{ minWidth: totalW }}
      >
        {/* Grid lines */}
        {[0.25, 0.5, 0.75, 1].map(pct => {
          const y = padY + chartH - chartH * pct;
          return (
            <line key={pct}
              x1={padX} y1={y} x2={totalW - padX} y2={y}
              stroke="#E1E6ED" strokeWidth="1" strokeDasharray="4 4"
            />
          );
        })}

        {/* Bars */}
        {data.map((d, i) => {
          const barH = Math.max(4, (d.miles / max) * chartH);
          const x = padX + i * (barW + gap);
          const y = padY + chartH - barH;
          const isMax = d.miles === max;

          return (
            <g key={i}>
              {/* Bar */}
              <rect
                x={x} y={y} width={barW} height={barH}
                rx={6} ry={6}
                fill={isMax ? "#1E63F6" : "rgba(30,99,246,0.18)"}
                className="transition-all duration-300"
              />
              {/* Value on hover — show for max bar always */}
              {isMax && (
                <text
                  x={x + barW / 2} y={y - 5}
                  textAnchor="middle"
                  fontSize="9"
                  fill="#1E63F6"
                  fontWeight="700"
                >
                  {d.miles >= 1000 ? `${(d.miles / 1000).toFixed(0)}k` : d.miles}
                </text>
              )}
              {/* Month label */}
              <text
                x={x + barW / 2} y={padY + chartH + 14}
                textAnchor="middle"
                fontSize="10"
                fill="#8C8C8C"
                fontWeight="600"
              >
                {d.month}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
