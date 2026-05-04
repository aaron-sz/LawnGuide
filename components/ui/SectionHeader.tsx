import type { ReactNode } from 'react';

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
};

export function SectionHeader({ eyebrow, title, subtitle, action }: Props) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
      <div>
        {eyebrow ? <div className="alm-eyebrow mb-2">{eyebrow}</div> : null}
        <h2 className="font-display text-[30px] leading-[1.1] font-semibold tracking-[-0.022em] m-0">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-2 text-[14px] text-ink-muted max-w-[540px]">{subtitle}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
