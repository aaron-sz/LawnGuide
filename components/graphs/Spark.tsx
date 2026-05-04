import { smoothPath } from './util';

type Props = {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  fill?: boolean;
};

export function Spark({ data, width = 120, height = 36, color, fill = true }: Props) {
  const max = Math.max(...data, 0.01);
  const pts = data.map((v, i): [number, number] => [
    (i / (data.length - 1)) * (width - 2) + 1,
    height - 2 - (v / max) * (height - 4),
  ]);
  const path = smoothPath(pts);
  const c = color ?? 'var(--accent)';
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {fill ? (
        <path
          d={`${path} L ${pts[pts.length - 1][0]} ${height} L ${pts[0][0]} ${height} Z`}
          fill={c}
          opacity="0.15"
        />
      ) : null}
      <path d={path} fill="none" stroke={c} strokeWidth="1.5" />
    </svg>
  );
}
