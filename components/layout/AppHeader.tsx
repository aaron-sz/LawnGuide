import Link from 'next/link';
import { UserButton } from '@clerk/nextjs';
import { AlmanacMark } from '@/components/brand/AlmanacMark';
import { Chip } from '@/components/ui/Chip';
import { Icon } from '@/components/ui/Icon';

type Props = {
  active: 'today' | 'calendar' | 'products' | 'journal' | 'settings';
  city?: string | null;
  zip?: string | null;
};

const NAV = [
  { key: 'today', label: 'Today', href: '/today' },
  { key: 'calendar', label: 'Calendar', href: '/calendar' },
  { key: 'products', label: 'Products', href: '/products' },
  { key: 'journal', label: 'Journal', href: '/journal' },
] as const;

export function AppHeader({ active, city, zip }: Props) {
  const place = city && zip ? `${city} · ${zip}` : zip ?? city ?? null;
  return (
    <header className="sticky top-0 z-10 px-7 py-4 flex items-center justify-between bg-paper/65 backdrop-blur-lg border-b border-line">
      <Link href="/today" className="no-underline">
        <AlmanacMark size={28} />
      </Link>
      <nav className="hidden md:flex items-center gap-1">
        {NAV.map((n) => (
          <Link
            key={n.key}
            href={n.href}
            className={`px-3.5 py-2 rounded-lg text-[14px] no-underline transition ${
              active === n.key
                ? 'bg-paper border border-line text-ink font-medium'
                : 'text-ink-muted hover:text-ink border border-transparent'
            }`}
          >
            {n.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        {place ? (
          <Chip className="hidden sm:inline-flex">
            <Icon name="map" size={12} /> {place}
          </Chip>
        ) : null}
        <UserButton afterSignOutUrl="/" />
      </div>
    </header>
  );
}
