import { redirect } from 'next/navigation';
import { auth, currentUser } from '@clerk/nextjs/server';
import { AppHeader } from '@/components/layout/AppHeader';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { Card } from '@/components/ui/Card';
import { Stat } from '@/components/ui/Stat';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Aphorism } from '@/components/ui/Aphorism';
import { Icon } from '@/components/ui/Icon';
import { TaskCard } from '@/components/dashboard/TaskCard';
import { YearRibbon } from '@/components/graphs/YearRibbon';
import { Spark } from '@/components/graphs/Spark';
import { RingGauge } from '@/components/graphs/RingGauge';
import { HeatStrip } from '@/components/graphs/HeatStrip';
import {
  getCurrentUserLawn,
  getTasksForMonth,
  materializeTasksForMonth,
} from '@/lib/queries';
import { getWeatherForZip } from '@/lib/weather';
import {
  APHORISMS,
  MONTHS_LONG,
  MONTH_SEASON,
  MONTHS,
  NITROGEN,
  MOW_FREQ,
  WATER,
  SOIL_TEMP,
  AIR_TEMP,
} from '@/lib/types';
import type { IconName } from '@/components/ui/Icon';

export const dynamic = 'force-dynamic';

function greetingForHour(h: number) {
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

function lawnState(soilF: number, monthIdx: number) {
  if (soilF >= 80) return 'in full stride';
  if (soilF >= 65) return 'in full stride';
  if (soilF >= 55) return 'waking up';
  if (MOW_FREQ[monthIdx] > 0) return 'winding down';
  return 'asleep';
}

export default async function TodayPage() {
  const { userId } = await auth();
  if (!userId) redirect('/sign-in');

  const lawn = await getCurrentUserLawn();
  if (!lawn) redirect('/onboarding');

  const u = await currentUser();
  const firstName = u?.firstName ?? lawn.city ?? 'there';

  const now = new Date();
  const monthIdx = now.getMonth();
  const year = now.getFullYear();

  // Make sure tasks exist for this month
  await materializeTasksForMonth(userId, monthIdx, year);
  const tasks = await getTasksForMonth(userId, monthIdx, year);

  // Live weather
  let weather:
    | { soilTempF: number; airTempF: number; precipIn: number; weather: string }
    | null = null;
  try {
    if (lawn.lat && lawn.lng) {
      weather = await getWeatherForZip({
        zip: lawn.zip,
        lat: Number(lawn.lat),
        lng: Number(lawn.lng),
      });
    }
  } catch (e) {
    console.error('weather fetch failed', e);
  }

  const soilF = weather?.soilTempF ?? SOIL_TEMP[monthIdx];
  const airF = weather?.airTempF ?? AIR_TEMP[monthIdx];
  const seasonName =
    MONTH_SEASON[MONTHS[monthIdx]].charAt(0).toUpperCase() +
    MONTH_SEASON[MONTHS[monthIdx]].slice(1);

  const greeting = greetingForHour(now.getHours());
  const monthLong = MONTHS_LONG[monthIdx];

  const ytdN = NITROGEN.slice(0, monthIdx + 1).reduce((a, b) => a + b, 0);
  const totalN = NITROGEN.reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-season-summer">
      <AppHeader active="today" city={lawn.city} zip={lawn.zip} />

      <main className="max-w-[1280px] mx-auto px-7 py-9 md:py-9 pb-20 md:pb-9">
        {/* HERO + CONDITIONS */}
        <section className="grid md:grid-cols-[1.5fr_1fr] gap-5 md:gap-7 mb-10">
          <div className="alm-fade-in">
            <div className="alm-eyebrow mb-3">{seasonName} · today</div>
            <h1 className="font-display text-[44px] md:text-[64px] font-semibold leading-[1.04] tracking-[-0.025em] m-0 text-pretty">
              {greeting}, {firstName}.<br />
              <span className="text-accent">
                The lawn is {lawnState(soilF, monthIdx)}.
              </span>
            </h1>
            <p className="text-[17px] text-ink-muted leading-[1.5] max-w-[560px] mt-4.5 mt-[18px]">
              {tasks.length} thing{tasks.length === 1 ? '' : 's'} to do this month. Soil is at{' '}
              <strong className="text-ink font-medium">{Math.round(soilF)}°F</strong> —{' '}
              {soilF > 80
                ? 'peak Bermuda growing'
                : soilF > 65
                ? 'active growth'
                : soilF > 55
                ? 'green-up window'
                : 'dormant'}
              .
            </p>
          </div>

          <Card padding={24} className="flex flex-col gap-3.5">
            <div className="flex justify-between items-baseline">
              <div className="alm-eyebrow">Conditions</div>
              <div className="text-[12px] text-ink-faint">{monthLong}</div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Stat icon="thermo" value={`${Math.round(soilF)}°`} label="soil" />
              <Stat icon="sun" value={`${Math.round(airF)}°`} label="air" />
              <Stat icon="drop" value={`${WATER[monthIdx].toFixed(1)}"`} label="water" />
            </div>
            <hr className="border-line" />
            <div className="text-[13px] text-ink-muted leading-[1.5]">
              {weather?.weather === 'sunny' &&
                '☀ Clear skies. Mow early before the heat.'}
              {weather?.weather === 'partly cloudy' &&
                '⛅ Mild week. Good window for the spring scalp Saturday.'}
              {weather?.weather === 'rainy' &&
                '🌧 Rain incoming. Hold any granular applications until the soil drains.'}
              {weather?.weather === 'stormy' &&
                '⛈ Storms expected. Postpone fertilizer.'}
              {weather?.weather === 'cool' &&
                '❄ Frost expected. The lawn is dormant — let it rest.'}
              {!weather && 'Live weather is loading…'}
            </div>
          </Card>
        </section>

        {/* THIS MONTH'S PLAN */}
        <section className="mb-10">
          <SectionHeader eyebrow="Right now" title="This month's plan" />
          {tasks.length === 0 ? (
            <Card padding={28}>
              <div className="text-[16px] text-ink-muted">
                Nothing to do this month. Rest the lawn.
              </div>
            </Card>
          ) : (
            <div
              className={`grid gap-5 ${
                tasks.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {tasks.map(({ task, template }) => (
                <TaskCard
                  key={task.id}
                  href={`/tasks/${task.id}`}
                  title={template.title}
                  blurb={template.blurb}
                  duration={template.duration}
                  icon={(template.icon ?? 'leaf') as IconName}
                  category={template.category as never}
                  urgency={template.urgency as never}
                  done={task.status === 'done'}
                />
              ))}
            </div>
          )}
        </section>

        {/* YEAR */}
        <section className="mb-10">
          <SectionHeader
            eyebrow="The year"
            title="Your Bermuda almanac"
            subtitle="Soil temperature, air temperature, and nitrogen needs at a glance."
          />
          <Card padding={28}>
            <YearRibbon currentMonth={monthIdx} width={1000} height={240} />
          </Card>
        </section>

        {/* GAUGES */}
        <section className="mb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <Card padding={24}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="alm-eyebrow mb-1">Watering rhythm</div>
                <div className="font-display text-[22px]">
                  {WATER[monthIdx].toFixed(1)}"{' '}
                  <span className="text-ink-muted text-[16px]">this week</span>
                </div>
              </div>
              <Icon name="drop" size={20} className="text-accent" />
            </div>
            <HeatStrip data={WATER} scale="water" currentMonth={monthIdx} />
            <div className="flex justify-between mt-2.5 text-[11px] text-ink-faint">
              <span>Jan</span>
              <span>Dec</span>
            </div>
          </Card>

          <Card padding={24}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="alm-eyebrow mb-1">Mow cadence</div>
                <div className="font-display text-[22px]">
                  {MOW_FREQ[monthIdx]}×{' '}
                  <span className="text-ink-muted text-[16px]">per week</span>
                </div>
              </div>
              <Icon name="scissors" size={20} className="text-accent" />
            </div>
            <Spark data={MOW_FREQ} width={300} height={56} />
            <div className="mt-3 text-[13px] text-ink-muted leading-[1.5]">
              At <strong className="text-ink font-medium">{lawn.hocInches ?? '1.5'}"</strong>{' '}
              HOC, never remove more than ½" per pass.
            </div>
          </Card>

          <Card padding={24} className="flex items-center gap-4">
            <RingGauge
              value={ytdN}
              max={totalN}
              label={ytdN.toFixed(1)}
              sublabel="LB N"
              size={104}
            />
            <div className="flex-1 min-w-0">
              <div className="alm-eyebrow mb-1">Nitrogen, year to date</div>
              <div className="font-display text-[22px] mb-1">
                of {totalN.toFixed(1)} lb planned
              </div>
              <div className="text-[13px] text-ink-muted leading-[1.5]">
                On track. Stay on the rhythm.
              </div>
            </div>
          </Card>
        </section>

        {/* APHORISMS */}
        <section className="mb-12">
          <SectionHeader eyebrow="From the Bermuda Bible" title="A few rules worth remembering" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {APHORISMS.map((a) => (
              <Aphorism key={a.num} num={a.num} body={a.body} />
            ))}
          </div>
        </section>

        <footer className="pt-7 pb-3 border-t border-line flex justify-between items-center text-[12px] text-ink-faint tracking-[0.05em]">
          <span>Almanac · a quiet companion for your lawn</span>
          <span className="font-display">Bermuda · est. 2024</span>
        </footer>
      </main>

      <MobileBottomNav active="today" />
    </div>
  );
}
