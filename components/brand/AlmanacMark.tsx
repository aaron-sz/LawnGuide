type Props = { size?: number; className?: string };

export function AlmanacMark({ size = 28, className }: Props) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className ?? ''}`}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <rect x="1" y="1" width="30" height="30" rx="8" fill="var(--accent)" />
        <path d="M16 24 L16 14" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M16 14 C 16 10, 19 8, 23 8 C 23 12, 19 14, 16 14 Z"
          fill="#ffffff"
        />
        <path
          d="M16 17 C 16 14, 13 12, 9 12 C 9 16, 13 17, 16 17 Z"
          fill="#ffffff"
          opacity="0.75"
        />
      </svg>
      <span
        className="text-ink font-semibold tracking-tight"
        style={{ fontSize: size * 0.62 }}
      >
        Almanac
      </span>
    </div>
  );
}
