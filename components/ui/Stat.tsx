import { Icon, type IconName } from './Icon';

type Props = { icon: IconName; value: string; label: string };

export function Stat({ icon, value, label }: Props) {
  return (
    <div className="flex flex-col gap-1">
      <Icon name={icon} size={14} className="text-ink-muted" />
      <div className="font-display text-[26px] leading-none font-normal">{value}</div>
      <div className="text-[11px] uppercase tracking-[0.1em] text-ink-muted">{label}</div>
    </div>
  );
}
