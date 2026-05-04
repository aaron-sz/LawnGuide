import Link from 'next/link';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Chip } from '@/components/ui/Chip';
import { CAT_META, type TaskCategory, type Urgency } from '@/lib/types';

type Props = {
  href: string;
  title: string;
  blurb: string;
  duration: string | null;
  icon: IconName | string | null;
  category: TaskCategory;
  urgency: Urgency;
  done?: boolean;
};

export function TaskCard({
  href,
  title,
  blurb,
  duration,
  icon,
  category,
  urgency,
  done,
}: Props) {
  const cat = CAT_META[category];
  return (
    <Link
      href={href}
      className="alm-fade-in relative block bg-paper border border-line rounded-card p-[22px] cursor-pointer transition no-underline text-ink hover:-translate-y-0.5 hover:shadow-card overflow-hidden"
      style={{ opacity: done ? 0.55 : 1 }}
    >
      {urgency === 'high' ? (
        <span
          className="absolute top-3.5 right-3.5 w-1.5 h-1.5 rounded-full bg-accent"
          style={{ boxShadow: `0 0 0 4px color-mix(in srgb, var(--accent) 14%, transparent)` }}
        />
      ) : null}
      <div className="flex items-center gap-2.5 mb-3.5">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: `${cat.color}18`, color: cat.color }}
        >
          <Icon name={(icon ?? 'leaf') as IconName} size={16} />
        </div>
        <Chip
          style={{
            color: cat.color,
            borderColor: `${cat.color}33`,
            background: `${cat.color}10`,
          }}
        >
          {cat.label}
        </Chip>
        {done ? <Chip>Done</Chip> : null}
      </div>
      <div className="font-display text-[22px] leading-[1.15] mb-2 tracking-[-0.005em]">
        {title}
      </div>
      <p className="text-[14px] text-ink-muted leading-[1.5] mb-3.5">{blurb}</p>
      <div className="flex justify-between items-center border-t border-line pt-3">
        <span className="text-[12px] text-ink-faint tracking-[0.04em]">~ {duration ?? '—'}</span>
        <span className="text-[12px] text-accent font-medium inline-flex items-center gap-1">
          Open <Icon name="arrow" size={12} />
        </span>
      </div>
    </Link>
  );
}
