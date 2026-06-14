import { key, type Occupied } from "@/lib/seating-pdf";

interface Props {
  tables: number;
  chairs: number;
  batches: number;
  occupied: Occupied;
  onToggle: (k: string) => void;
}

export function SeatingLayout({ tables, chairs, batches, occupied, onToggle }: Props) {
  const tablesPerRow = Math.min(2, tables);
  const rows = Math.ceil(tables / tablesPerRow);

  // SVG viewBox sized per batch column
  const UNIT = 100;
  const cellW = UNIT;
  const cellH = UNIT;
  const tableR = UNIT * 0.28;
  const chairOffset = tableR + UNIT * 0.07;
  const chairSize = UNIT * 0.085;

  const colW = cellW * tablesPerRow;
  const colH = cellH * rows;

  return (
    <div
      className="grid gap-4"
      style={{ gridTemplateColumns: `repeat(${batches}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: batches }).map((_, b) => {
        const occCount = Array.from({ length: tables }).reduce<number>((acc, _t, ti) => {
          let n = 0;
          for (let c = 0; c < chairs; c++) if (occupied.has(key(b, ti, c))) n++;
          return acc + n;
        }, 0);
        const total = tables * chairs;
        return (
          <div key={b} className="flex flex-col items-center">
            <h2 className="text-sm font-bold tracking-widest mb-2">BATCH {b + 1}</h2>
            <svg
              viewBox={`0 0 ${colW} ${colH}`}
              className="w-full h-auto"
              preserveAspectRatio="xMidYMid meet"
            >
              {Array.from({ length: tables }).map((_, t) => {
                const r = Math.floor(t / tablesPerRow);
                const c = t % tablesPerRow;
                const cx = cellW * (c + 0.5);
                const cy = cellH * (r + 0.5);
                return (
                  <g key={t}>
                    <circle cx={cx} cy={cy} r={tableR} fill="none" stroke="#222" strokeWidth={0.5} />
                    <text
                      x={cx}
                      y={cy + 2}
                      textAnchor="middle"
                      fontSize={6}
                      fill="#555"
                    >
                      {t + 1}
                    </text>
                    {Array.from({ length: chairs }).map((_, i) => {
                      const a = (i / chairs) * Math.PI * 2 - Math.PI / 2;
                      const chx = cx + Math.cos(a) * chairOffset - chairSize / 2;
                      const chy = cy + Math.sin(a) * chairOffset - chairSize / 2;
                      const k = key(b, t, i);
                      const filled = occupied.has(k);
                      return (
                        <rect
                          key={i}
                          x={chx}
                          y={chy}
                          width={chairSize}
                          height={chairSize}
                          rx={chairSize / 3}
                          ry={chairSize / 3}
                          fill={filled ? "#222" : "white"}
                          stroke="#222"
                          strokeWidth={0.5}
                          className="cursor-pointer hover:stroke-primary"
                          onClick={() => onToggle(k)}
                        />
                      );
                    })}
                  </g>
                );
              })}
            </svg>
            <p className="text-xs text-muted-foreground mt-2 tabular-nums">
              {occCount} / {total} seated
            </p>
          </div>
        );
      })}
    </div>
  );
}
