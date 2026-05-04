import { MONTHS } from '@/lib/types';

type Props = {
  data: number[];
  scale?: 'temp' | 'water';
  height?: number;
  currentMonth?: number;
};

export function HeatStrip({ data, scale = 'temp', height = 28, currentMonth }: Props) {
  const max = Math.max(...data, 0.01);
  return (
    <div className="grid grid-cols-12 gap-[2px]">
      {data.map((v, i) => {
        const intensity = max > 0 ? v / max : 0;
        const isCur = i === currentMonth;
        const bg =
          scale === 'temp'
            ? `rgba(180, 88, 55, ${0.08 + intensity * 0.5})`
            : `rgba(58, 124, 165, ${0.08 + intensity * 0.6})`;
        return (
          <div
            key={i}
            className={`flex items-center justify-center rounded text-[9px] text-ink-muted tracking-wide ${
              isCur ? 'border-[1.5px] border-accent' : 'border border-transparent'
            }`}
            style={{ height, background: bg }}
          >
            {MONTHS[i][0]}
          </div>
        );
      })}
    </div>
  );
}
