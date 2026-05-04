import Link from 'next/link';
import { Icon, type IconName } from '@/components/ui/Icon';

type Props = { active: 'today' | 'calendar' | 'products' | 'settings' };

const ITEMS: { key: Props['active']; label: string; icon: IconName; href: string }[] = [
  { key: 'today', label: 'Today', icon: 'house', href: '/today' },
  { key: 'calendar', label: 'Calendar', icon: 'calendar', href: '/calendar' },
  { key: 'products', label: 'Shelf', icon: 'bag', href: '/products' },
  { key: 'settings', label: 'You', icon: 'user', href: '/settings' },
];

export function MobileBottomNav({ active }: Props) {
  return (
    <nav className="md:hidden sticky bottom-0 z-10 bg-paper/85 backdrop-blur-lg border-t border-line grid grid-cols-4 pt-2.5 pb-5">
      {ITEMS.map((item) => {
        const isActive = active === item.key;
        return (
          <Link
            key={item.key}
            href={item.href}
            className={`flex flex-col items-center gap-1 text-[10px] tracking-[0.04em] no-underline ${
              isActive ? 'text-accent' : 'text-ink-muted'
            }`}
          >
            <Icon name={item.icon} size={20} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
