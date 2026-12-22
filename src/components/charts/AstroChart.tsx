import { useState } from 'react';
import { SAMPLE_PLANETS } from '../../data/demoData';
import type { ChartStyle, PlanetaryPosition } from '../../types/astrology';

interface AstroChartProps {
  title?: string;
  styleType?: ChartStyle;
  ascendantSign?: string;
  planets?: PlanetaryPosition[];
  highlightedHouses?: number[];
  onSelectHouse?: (house: number) => void;
}

const NORTH_HOUSE_POSITIONS: Record<number, { x: number; y: number }> = {
  1: { x: 150, y: 74 },
  2: { x: 84, y: 40 },
  3: { x: 40, y: 84 },
  4: { x: 76, y: 150 },
  5: { x: 40, y: 216 },
  6: { x: 84, y: 260 },
  7: { x: 150, y: 226 },
  8: { x: 216, y: 260 },
  9: { x: 260, y: 216 },
  10: { x: 224, y: 150 },
  11: { x: 260, y: 84 },
  12: { x: 216, y: 40 },
};

const SOUTH_SIGN_CELLS: { signNum: number; label: string; col: number; row: number }[] = [
  { signNum: 12, label: 'Pi', col: 0, row: 0 },
  { signNum: 1, label: 'Ar', col: 1, row: 0 },
  { signNum: 2, label: 'Ta', col: 2, row: 0 },
  { signNum: 3, label: 'Ge', col: 3, row: 0 },
  { signNum: 4, label: 'Cn', col: 3, row: 1 },
  { signNum: 5, label: 'Le', col: 3, row: 2 },
  { signNum: 6, label: 'Vi', col: 3, row: 3 },
  { signNum: 7, label: 'Li', col: 2, row: 3 },
  { signNum: 8, label: 'Sc', col: 1, row: 3 },
  { signNum: 9, label: 'Sg', col: 0, row: 3 },
  { signNum: 10, label: 'Cp', col: 0, row: 2 },
  { signNum: 11, label: 'Aq', col: 0, row: 1 },
];

export function AstroChart({
  title = 'Rashi Chart (D-1)',
  styleType = 'North Indian',
  ascendantSign = 'Libra',
  planets = SAMPLE_PLANETS,
  highlightedHouses = [],
  onSelectHouse,
}: AstroChartProps) {
  const [activeHouse, setActiveHouse] = useState<number | null>(null);

  const planetsInHouse = (house: number) =>
    planets.filter((p) => p.house === house).map((p) => p.abbr);

  const planetsInSign = (signNum: number) =>
    planets.filter((p) => p.signNumber === signNum).map((p) => p.abbr);

  const handleHouseClick = (h: number) => {
    setActiveHouse((prev) => (prev === h ? null : h));
    onSelectHouse?.(h);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="w-full flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-[#edf2fb]">{title}</span>
        <span className="text-[10px] text-[#91a0b8] rounded-md border border-white/10 bg-[#0d1626] px-2 py-0.5">
          {styleType} · Asc: {ascendantSign}
        </span>
      </div>

      <div className="w-full aspect-square max-w-[300px] rounded-2xl border border-[#b1c2de]/15 bg-[radial-gradient(circle_at_center,#1e2c44_0%,#0d1524_72%)] p-3 flex items-center justify-center shadow-inner">
        {styleType === 'North Indian' ? (
          <svg viewBox="0 0 300 300" className="w-full h-full select-none">
            {/* Outer & Inner Diamond */}
            <rect
              x="12"
              y="12"
              width="276"
              height="276"
              rx="4"
              fill="none"
              stroke="rgba(216,173,104,0.55)"
              strokeWidth="1.3"
            />
            <line x1="12" y1="12" x2="288" y2="288" stroke="rgba(216,173,104,0.4)" strokeWidth="1.1" />
            <line x1="288" y1="12" x2="12" y2="288" stroke="rgba(216,173,104,0.4)" strokeWidth="1.1" />
            <polygon
              points="150,12 288,150 150,288 12,150"
              fill="none"
              stroke="rgba(216,173,104,0.55)"
              strokeWidth="1.2"
            />

            {Object.entries(NORTH_HOUSE_POSITIONS).map(([hStr, pos]) => {
              const h = Number(hStr);
              const isHighlighted = highlightedHouses.includes(h) || activeHouse === h;
              const pList = planetsInHouse(h);
              return (
                <g
                  key={h}
                  onClick={() => handleHouseClick(h)}
                  className="cursor-pointer group"
                >
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={isHighlighted ? 20 : 16}
                    fill={isHighlighted ? 'rgba(216,173,104,0.18)' : 'transparent'}
                    stroke={isHighlighted ? 'rgba(216,173,104,0.55)' : 'transparent'}
                    strokeWidth="1"
                  />
                  <text
                    x={pos.x}
                    y={pos.y - 6}
                    textAnchor="middle"
                    fill={isHighlighted ? '#f0d39b' : '#7f91ad'}
                    fontSize="9"
                    fontWeight="600"
                  >
                    {h === 1 ? 'As' : h}
                  </text>
                  {pList.length > 0 && (
                    <text
                      x={pos.x}
                      y={pos.y + 8}
                      textAnchor="middle"
                      fill="#edf2fb"
                      fontSize="10"
                      fontWeight="700"
                    >
                      {pList.join(' ')}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        ) : (
          <svg viewBox="0 0 300 300" className="w-full h-full select-none">
            <rect
              x="10"
              y="10"
              width="280"
              height="280"
              rx="4"
              fill="none"
              stroke="rgba(216,173,104,0.55)"
              strokeWidth="1.3"
            />
            {SOUTH_SIGN_CELLS.map((cell) => {
              const x = 10 + cell.col * 70;
              const y = 10 + cell.row * 70;
              const pList = planetsInSign(cell.signNum);
              const isHighlighted = highlightedHouses.includes(cell.signNum) || activeHouse === cell.signNum;
              return (
                <g
                  key={cell.signNum}
                  onClick={() => handleHouseClick(cell.signNum)}
                  className="cursor-pointer"
                >
                  <rect
                    x={x}
                    y={y}
                    width="70"
                    height="70"
                    fill={isHighlighted ? 'rgba(216,173,104,0.16)' : 'rgba(16,24,39,0.5)'}
                    stroke="rgba(216,173,104,0.38)"
                    strokeWidth="1"
                  />
                  <text x={x + 7} y={y + 15} fill="#8a9bb5" fontSize="9" fontWeight="600">
                    {cell.label}
                  </text>
                  {pList.length > 0 && (
                    <text
                      x={x + 35}
                      y={y + 42}
                      textAnchor="middle"
                      fill="#f0d39b"
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      {pList.join(' ')}
                    </text>
                  )}
                </g>
              );
            })}
            <text
              x="150"
              y="146"
              textAnchor="middle"
              fill="#d8ad68"
              fontSize="11"
              fontWeight="700"
            >
              {title}
            </text>
            <text x="150" y="164" textAnchor="middle" fill="#8293aa" fontSize="9">
              Asc: {ascendantSign}
            </text>
          </svg>
        )}
      </div>

      {activeHouse !== null && (
        <p className="mt-2 text-[11px] text-[#f0d39b]">
          Selected {styleType === 'North Indian' ? `House ${activeHouse}` : `Sign ${activeHouse}`} ·{' '}
          {(styleType === 'North Indian'
            ? planetsInHouse(activeHouse)
            : planetsInSign(activeHouse)
          ).join(', ') || 'No planets in sample chart'}
        </p>
      )}
    </div>
  );
}
