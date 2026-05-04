import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

type Variant = 'primary' | 'secondary';
type Size = 'sm' | 'md' | 'lg';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  children: ReactNode;
};

const SIZE_CLASS: Record<Size, string> = {
  sm: 'px-4 py-2 text-[14px]',
  md: 'px-5 py-2.5 text-[15px]',
  lg: 'px-7 py-3.5 text-[17px]',
};

export function Button({
  variant = 'secondary',
  size = 'md',
  icon,
  className,
  children,
  ...rest
}: Props) {
  const base = variant === 'primary' ? 'alm-btn-primary' : 'alm-btn-secondary';
  return (
    <button {...rest} className={`${base} ${SIZE_CLASS[size]} ${className ?? ''}`}>
      {icon ? <Icon name={icon} size={size === 'sm' ? 14 : size === 'lg' ? 18 : 16} /> : null}
      {children}
    </button>
  );
}
