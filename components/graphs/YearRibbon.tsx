import { MONTHS, SOIL_TEMP, AIR_TEMP, NITROGEN } from '@/lib/types';
import { smoothPath } from './util';

type Props = {
  currentMonth?: number;
  height?: number;
  width?: number;
};

export function YearRibbon({ currentMonth = 6, height = 240, width = 880 }: Props) {
  const pad = { l: 48, r: 24, t: 28, b: 36 };
  const W = width;
  const H = height;
  const innerW = W - pad.l - pad.r;
  const innerH = H - pad.t - pad.b;
  const colW = innerW / 12;

  const tMin = 30;
  const tMax = 95;
  const ty = (t: number) => pad.t + innerH - ((t - tMin) / (tMax - tMin)) * innerH;
  const cx = (m: number) => pad.l + colW * m + colW / 2;

  const soilPts = SOIL_TEMP.map((t, i): [number, number] => [cx(i), ty(t)]);
  const airPts = AIR_TEMP.map((t, i): [number, number] => [cx(i), ty(t)]);

  const t55 = ty(55);
  const t90 = ty(90);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" className="block">
      <defs>
        <linearGradient id="soilGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="airGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--accent-deep)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--accent-deep)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Threshold lines */}
      <line
        x1={pad.l}
        x2={W - pad.r}
        y1={t55}
        y2={t55}
        stroke="#86868b"
        strokeWidth="0.75"
        strokeDasharray="2 4"
        opacity="0.7"
      />
      <text x={pad.l - 6} y={t55 + 3} fontSize="9" fill="#515154" textAnchor="end">
        55°
      </text>
      <line
        x1={pad.l}
        x2={W - pad.r}
        y1={t90}
        y2={t90}
        stroke="#86868b"
        strokeWidth="0.75"
        strokeDasharray="2 4"
        opacity="0.7"
      />
      <text x={pad.l - 6} y={t90 + 3} fontSize="9" fill="#515154" textAnchor="end">
        90°
      </text>

      <path
        d={`${smoothPath(airPts)} L ${airPts[airPts.length - 1][0]} ${pad.t + innerH} L ${airPts[0][0]} ${pad.t + innerH} Z`}
        fill="url(#airGrad)"
      />
      <path
        d={`${smoothPath(soilPts)} L ${soilPts[soilPts.length - 1][0]} ${pad.t + innerH} L ${soilPts[0][0]} ${pad.t + innerH} Z`}
        fill="url(#soilGrad)"
      />
      <path d={smoothPath(airPts)} fill="none" stroke="var(--accent-deep)" strokeWidth="1.25" opacity="0.6" />
      <path d={smoothPath(soilPts)} fill="none" stroke="var(--accent)" strokeWidth="2" />

      {/* Nitrogen dots */}
      {NITROGEN.map((n, i) => {
        if (n === 0) return null;
        const r = 3 + n * 4;
        return (
          <g key={i}>
            <circle cx={cx(i)} cy={pad.t + 14} r={r} fill="var(--accent)" opacity="0.18" />
            <circle cx={cx(i)} cy={pad.t + 14} r={r * 0.45} fill="var(--accent)" />
          </g>
        );
      })}

      {/* Current month */}
      <line
        x1={cx(currentMonth)}
        x2={cx(currentMonth)}
        y1={pad.t}
        y2={H - pad.b + 6}
        stroke="#1d1d1f"
        strokeWidth="1"
        opacity="0.35"
      />
      <circle
        cx={cx(currentMonth)}
        cy={ty(SOIL_TEMP[currentMonth])}
        r="5"
        fill="var(--accent)"
        stroke="#ffffff"
        strokeWidth="2"
      />

      {MONTHS.map((m, i) => (
        <text
          key={m}
          x={cx(i)}
          y={H - pad.b + 18}
          fontSize="11"
          fill={i === currentMonth ? '#1d1d1f' : '#515154'}
          fontWeight={i === currentMonth ? 600 : 400}
          textAnchor="middle"
        >
          {m}
        </text>
      ))}

      <g transform={`translate(${pad.l}, 14)`}>
        <circle cx="4" cy="0" r="3" fill="var(--accent)" />
        <text x="12" y="3" fontSize="10" fill="#515154">soil</text>
        <line x1="44" y1="0" x2="58" y2="0" stroke="var(--accent-deep)" strokeWidth="1.25" opacity="0.6" />
        <text x="62" y="3" fontSize="10" fill="#515154">air</text>
        <circle cx="92" cy="0" r="4" fill="var(--accent)" opacity="0.4" />
        <text x="100" y="3" fontSize="10" fill="#515154">nitrogen</text>
      </g>
    </svg>
  );
}
