import { redirect } from 'next/navigation';
import { AlmanacMark } from '@/components/brand/AlmanacMark';
import { getCurrentUserLawn } from '@/lib/queries';
import { OnboardingForm } from './onboarding-form';

export default async function OnboardingPage() {
  const lawn = await getCurrentUserLawn();
  if (lawn) redirect('/today');

  return (
    <div className="min-h-screen bg-season-summer flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-[540px]">
        <AlmanacMark size={32} />

        <div className="flex gap-1.5 mt-9 mb-7">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`flex-1 h-[3px] rounded-[2px] ${
                i <= 1 ? 'bg-accent' : 'bg-line'
              }`}
            />
          ))}
        </div>

        <div className="alm-eyebrow mb-2.5">About your lawn</div>
        <h1 className="font-display text-[44px] font-semibold tracking-[-0.025em] leading-[1.1] m-0">
          What does your
          <br />
          <span className="text-ink-muted">Bermuda look like?</span>
        </h1>
        <p className="text-[16px] text-ink-muted leading-[1.5] mt-4 mb-9">
          We tune your schedule to match. You can change any of this later.
        </p>

        <OnboardingForm />
      </div>
    </div>
  );
}
