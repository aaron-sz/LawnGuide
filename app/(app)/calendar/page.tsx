import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { eq, and } from 'drizzle-orm';
import { db } from '@/lib/db';
import { taskTemplates } from '@/lib/schema';
import { AppHeader } from '@/components/layout/AppHeader';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { Card } from '@/components/ui/Card';
import { YearRibbon } from '@/components/graphs/YearRibbon';
import {
  MONTHS,
  MONTHS_LONG,
  MONTH_SEASON,
  SOIL_TEMP,
  CAT_META,
  type TaskCategory,
} from '@/lib/types';
import { getCurrentUserLawn } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export default async function CalendarPage() {
  const { userId } = await auth();
  if (!userId) redirect('/sign-in');
  const lawn = await getCurrentUserLawn();
  if (!lawn) redirect('/onboarding');

  const allTemplates = await db
    .select()
    .from(taskTemplates)
    .where(eq(taskTemplates.grassType, 'bermuda'));

  const byMonth = new Map<number, typeof allTemplates>();
  for (const t of allTemplates) {
    const arr = byMonth.get(t.month) ?? [];
    arr.push(t);
    byMonth.set(t.month, arr);
  }

  const currentMonthIdx = new Date().getMonth();

  return (
    <div className="min-h-screen bg-season-summer">
      <AppHeader active="calendar" city={lawn.city} zip={lawn.zip} />

      <main className="max-w-[1280px] mx-auto px-7 py-9 pb-20 md:pb-9">
        <div className="mb-8">
          <div className="alm-eyebrow mb-2.5">The full year</div>
          <h1 className="font-display text-[44px] md:text-[56px] font-semibold tracking-[-0.025em] leading-[1.05] m-0">
            One lawn, twelve months,
            <br />
            <span className="text-ink-muted">a hundred small kindnesses.</span>
          </h1>
        </div>

        <Card padding={24} className="mb-8">
          <div className="alm-eyebrow mb-3.5">Year at a glance</div>
          <YearRibbon currentMonth={currentMonthIdx} width={1100} height={240} />
        </Card>

        <div className="flex flex-col gap-3.5">
          {MONTHS.map((m, i) => {
            const tasks = byMonth.get(i + 1) ?? [];
            const isCur = i === currentMonthIdx;
            const monthLong = MONTHS_LONG[i];
            return (
              <div
                key={m}
                className="alm-fade-in rounded-card p-5 grid grid-cols-1 md:grid-cols-[160px_1fr_auto] gap-5 items-start md:items-center border"
                style={{
                  background: isCur ? 'color-mix(in srgb, var(--accent) 8%, white)' : '#ffffff',
                  borderColor: isCur ? 'color-mix(in srgb, var(--accent) 35%, white)' : 'rgba(0,0,0,0.08)',
                }}
              >
                <div>
                  <div
                    className={`font-display text-[34px] font-normal leading-none ${
                      isCur ? 'text-accent' : 'text-ink'
                    }`}
                  >
                    {monthLong}
                  </div>
                  <div className="text-[12px] text-ink-muted mt-1.5 capitalize">
                    {MONTH_SEASON[m]} · {SOIL_TEMP[i]}° soil
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tasks.length === 0 ? (
                    <span className="text-[14px] text-ink-faint font-display">
                      Rest. Nothing to do.
                    </span>
                  ) : (
                    tasks.map((t) => {
                      const meta = CAT_META[t.category as TaskCategory];
                      return (
                        <Link
                          key={t.id}
                          href={`/today`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line bg-paper text-[13px] text-ink no-underline hover:border-line-strong"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: meta.color }}
                          />
                          {t.title}
                        </Link>
                      );
                    })
                  )}
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="font-display text-[22px] text-ink-muted">{tasks.length}</div>
                  <div className="text-[10px] text-ink-faint tracking-[0.12em] uppercase">
                    {tasks.length === 1 ? 'task' : 'tasks'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <MobileBottomNav active="calendar" />
    </div>
  );
}
