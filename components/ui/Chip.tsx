import type { CSSProperties, ReactNode } from 'react';

type Props = {
  children: ReactNode;
  accent?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function Chip({ children, accent, className, style }: Props) {
  return (
    <span
      className={`alm-chip ${accent ? 'alm-chip-accent' : ''} ${className ?? ''}`}
      style={style}
    >
      {children}
    </span>
  );
}
