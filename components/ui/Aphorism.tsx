import { Card } from './Card';

type Props = { num: string; body: string };

export function Aphorism({ num, body }: Props) {
  return (
    <Card padding={28} className="relative">
      <div className="font-display text-[14px] text-accent mb-3 tracking-[0.08em]">
        № {num}
      </div>
      <div className="font-display text-[22px] leading-[1.3] text-ink font-normal text-pretty">
        &ldquo;{body}&rdquo;
      </div>
    </Card>
  );
}
