type Props = {
  value: number;
  max?: number;
  label: string;
  sublabel?: string;
  size?: number;
  color?: string;
};

export function RingGauge({
  value,
  max = 100,
  label,
  sublabel,
  size = 96,
  color,
}: Props) {
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(1, value / max));
  const stroke = color ?? 'var(--accent)';
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="6" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={stroke}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={`${c * pct} ${c}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x={size / 2}
        y={size / 2 - 2}
        fontSize={size * 0.26}
        fontFamily="var(--font-display)"
        fontWeight="400"
        fill="#1d1d1f"
        textAnchor="middle"
      >
        {label}
      </text>
      {sublabel ? (
        <text
          x={size / 2}
          y={size / 2 + 14}
          fontSize={size * 0.11}
          fill="#515154"
          textAnchor="middle"
          letterSpacing="0.05em"
        >
          {sublabel}
        </text>
      ) : null}
    </svg>
  );
}
