import Link from 'next/link';
import { auth } from '@clerk/nextjs/server';
import { AlmanacMark } from '@/components/brand/AlmanacMark';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { YearRibbon } from '@/components/graphs/YearRibbon';

const PILLARS: { eyebrow: string; title: string; body: string; icon: IconName }[] = [
  {
    eyebrow: 'I',
    title: 'Know what to do',
    body: 'Five tasks max per month. Each one tells you why, when, and exactly how.',
    icon: 'leaf',
  },
  {
    eyebrow: 'II',
    title: 'Know when to do it',
    body: 'Tied to your soil temperature, frost dates, and the rhythm of the season — not a generic calendar.',
    icon: 'calendar',
  },
  {
    eyebrow: 'III',
    title: 'Know what to use',
    body: 'A small, honest catalog. Celsius, Certainty, the right urea — no upsells, no slop.',
    icon: 'bag',
  },
];

export default async function LandingPage() {
  const { userId } = await auth();

  return (
    <div className="min-h-screen bg-season-summer">
      <header className="px-6 md:px-10 py-6 flex justify-between items-center">
        <Link href="/" className="no-underline">
          <AlmanacMark size={28} />
        </Link>
        <nav className="hidden md:flex gap-7 text-[14px] text-ink-muted">
          <a className="no-underline text-inherit" href="#system">The system</a>
          <a className="no-underline text-inherit" href="#calendar">Calendar</a>
          <a className="no-underline text-inherit" href="#products">Products</a>
        </nav>
        <div className="flex gap-2.5">
          {userId ? (
            <Link href="/today">
              <Button variant="primary" size="sm" icon="arrow">
                Open Almanac
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/sign-in">
                <Button size="sm">Sign in</Button>
              </Link>
              <Link href="/sign-up">
                <Button variant="primary" size="sm">Get started</Button>
              </Link>
            </>
          )}
        </div>
      </header>

      <section className="max-w-[1080px] mx-auto mt-12 px-6 md:px-10">
        <Chip accent className="mb-6">
          ✦ Built on the Bermuda Bible · Texas A&amp;M research
        </Chip>
        <h1 className="font-display text-[56px] md:text-[88px] font-normal m-0 tracking-[-0.025em] leading-[0.98] text-balance max-w-[920px]">
          A quiet almanac
          <br />
          <span className="text-ink-muted">for your lawn.</span>
        </h1>
        <p className="text-[18px] md:text-[22px] text-ink-muted leading-[1.5] max-w-[620px] mt-7 font-light text-pretty">
          The right thing to do, the right week to do it. A year-round Bermuda
          schedule, tuned to your zip code, your soil, your mower.
        </p>
        <div className="flex flex-wrap gap-3.5 mt-9">
          <Link href={userId ? '/today' : '/sign-up'}>
            <Button variant="primary" size="lg" icon="arrow">
              Start your year
            </Button>
          </Link>
          <a href="#system">
            <Button size="lg">See a sample week</Button>
          </a>
        </div>

        <div className="mt-16">
          <Card padding={32}>
            <div className="alm-eyebrow mb-4.5 mb-[18px]">
              A year of Bermuda, tuned to your address
            </div>
            <YearRibbon currentMonth={6} width={1000} height={260} />
          </Card>
        </div>
      </section>

      <section id="system" className="max-w-[1080px] mx-auto mt-24 px-6 md:px-10">
        <div className="grid md:grid-cols-3 gap-7">
          {PILLARS.map((p) => (
            <div key={p.eyebrow}>
              <Icon name={p.icon} size={28} className="text-accent" />
              <div className="font-display text-[14px] text-accent mt-4 tracking-[0.08em]">
                № {p.eyebrow}
              </div>
              <h3 className="font-display text-[26px] md:text-[30px] font-normal mt-2 mb-3 tracking-[-0.01em]">
                {p.title}
              </h3>
              <p className="text-[16px] text-ink-muted leading-[1.6] m-0">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[720px] mx-auto mt-24 px-6 md:px-10 text-center">
        <div className="font-display text-[28px] md:text-[36px] font-normal leading-[1.3] text-ink text-balance">
          &ldquo;Bermuda thrives on consistency. Almanac is the part that remembers.&rdquo;
        </div>
        <div className="mt-5 text-[13px] text-ink-muted tracking-[0.1em]">
          — TAYLOR &amp; GRAY, TEXAS A&amp;M EXTENSION
        </div>
      </section>

      <footer className="border-t border-line mt-24 px-6 md:px-10 py-7 flex justify-between text-[12px] text-ink-faint">
        <span>Almanac © 2024</span>
        <span className="font-display">made with care, for the lawn-lovers</span>
      </footer>
    </div>
  );
}
