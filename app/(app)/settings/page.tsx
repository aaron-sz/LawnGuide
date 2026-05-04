import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { AppHeader } from '@/components/layout/AppHeader';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { Card } from '@/components/ui/Card';
import { getCurrentUserLawn } from '@/lib/queries';

export const dynamic = 'force-dynamic';

const ROWS = [
  {
    title: 'Time-sensitive tasks',
    sub: 'Pre-emergent windows, frost warnings, last-call fertilizer.',
    defaultOn: true,
  },
  {
    title: 'Weekly digest',
    sub: 'Sunday morning email with the week’s plan.',
    defaultOn: true,
  },
  {
    title: 'Mow reminders',
    sub: 'Tuesday & Friday during peak season.',
    defaultOn: true,
  },
  {
    title: 'Weather-based shifts',
    sub: 'Postpone applications when rain is forecast within 24 hours.',
    defaultOn: false,
  },
  {
    title: 'Soil temp milestones',
    sub: 'Tell me when soil crosses 55°F, 65°F, 70°F, 90°F.',
    defaultOn: false,
  },
];

export default async function SettingsPage() {
  const { userId } = await auth();
  if (!userId) redirect('/sign-in');
  const lawn = await getCurrentUserLawn();
  if (!lawn) redirect('/onboarding');

  return (
    <div className="min-h-screen bg-season-summer">
      <AppHeader active="settings" city={lawn.city} zip={lawn.zip} />

      <main className="max-w-[720px] mx-auto px-7 py-9 pb-20 md:pb-9">
        <div className="mb-8">
          <div className="alm-eyebrow mb-2.5">Settings</div>
          <h1 className="font-display text-[40px] md:text-[44px] font-semibold tracking-[-0.025em] m-0">
            How should we
            <br />
            <span className="text-ink-muted">tap you on the shoulder?</span>
          </h1>
        </div>

        <Card padding={28} className="mb-5">
          {ROWS.map((row, i) => (
            <div
              key={row.title}
              className={`flex justify-between items-center py-4 gap-6 ${
                i === ROWS.length - 1 ? '' : 'border-b border-line'
              }`}
            >
              <div className="flex-1">
                <div className="text-[15px] font-medium mb-1">{row.title}</div>
                <div className="text-[13px] text-ink-muted leading-[1.5]">{row.sub}</div>
              </div>
              <Toggle defaultOn={row.defaultOn} />
            </div>
          ))}
        </Card>

        <Card padding={28}>
          <div className="alm-eyebrow mb-3.5">Your lawn</div>
          <dl className="grid grid-cols-2 gap-y-3 text-[14px]">
            <dt className="text-ink-muted">Location</dt>
            <dd className="text-ink">{lawn.city ?? '—'} · {lawn.zip}</dd>
            <dt className="text-ink-muted">Size</dt>
            <dd className="text-ink">{lawn.sizeSqft?.toLocaleString() ?? '—'} sq ft</dd>
            <dt className="text-ink-muted">Mowing height</dt>
            <dd className="text-ink">{lawn.hocInches ?? '—'}"</dd>
            <dt className="text-ink-muted">Mower</dt>
            <dd className="text-ink capitalize">{lawn.mowerType ?? '—'}</dd>
            <dt className="text-ink-muted">First frost</dt>
            <dd className="text-ink">{lawn.firstFrost ?? '—'}</dd>
          </dl>
        </Card>
      </main>

      <MobileBottomNav active="settings" />
    </div>
  );
}

function Toggle({ defaultOn }: { defaultOn?: boolean }) {
  return (
    <label className="relative inline-block w-11 h-6 cursor-pointer">
      <input type="checkbox" defaultChecked={defaultOn} className="peer sr-only" />
      <span className="absolute inset-0 rounded-full bg-ink/20 peer-checked:bg-accent transition" />
      <span className="absolute top-0.5 left-0.5 w-5 h-5 bg-paper rounded-full shadow-card transition peer-checked:translate-x-5" />
    </label>
  );
}
