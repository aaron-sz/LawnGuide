import type { CSSProperties, ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  padding?: number;
};

export function Card({ children, className, style, padding = 24 }: Props) {
  return (
    <div
      className={`bg-paper border border-line rounded-card ${className ?? ''}`}
      style={{ padding, ...style }}
    >
      {children}
    </div>
  );
}
