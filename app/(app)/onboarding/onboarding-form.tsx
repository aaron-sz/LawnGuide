'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/Button';
import { completeOnboarding, type OnboardingState } from './actions';

const HOC_OPTIONS = [
  { id: 'reel', name: 'Reel low', sub: '≤ 1"', value: 0.75 },
  { id: 'std', name: 'Standard', sub: '1.5–2.5"', value: 2.0 },
  { id: 'tall', name: 'Tall', sub: '3"+', value: 3.5 },
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="primary" size="lg" icon="arrow" disabled={pending} className="flex-1">
      {pending ? 'Saving…' : 'Continue'}
    </Button>
  );
}

export function OnboardingForm() {
  const [state, formAction] = useActionState<OnboardingState, FormData>(
    completeOnboarding,
    {}
  );

  return (
    <form action={formAction} className="space-y-6">
      {/* Hidden HOC default */}
      <Field label="Where is the lawn?">
        <input
          name="zip"
          required
          inputMode="numeric"
          pattern="\d{5}"
          maxLength={5}
          placeholder="30309"
          className="alm-input font-display text-[20px]"
        />
      </Field>

      <Field label="How big is the lawn?">
        <div className="flex gap-2.5">
          <input
            name="sizeSqft"
            required
            inputMode="numeric"
            placeholder="4,200"
            defaultValue="4,200"
            className="alm-input font-display text-[20px]"
          />
          <span className="alm-input flex items-center justify-center w-[110px] !py-3 text-ink-muted">
            sq ft
          </span>
        </div>
      </Field>

      <Field label="Mowing height of cut">
        <div className="grid grid-cols-3 gap-2.5">
          {HOC_OPTIONS.map((o, i) => (
            <label
              key={o.id}
              className="cursor-pointer"
              data-value={o.value}
            >
              <input
                type="radio"
                name="hocInches"
                value={o.value}
                defaultChecked={i === 1}
                className="peer sr-only"
              />
              <div className="rounded-[10px] px-3 py-3.5 border border-transparent bg-paper-warm peer-checked:bg-accent/10 peer-checked:border-accent transition flex flex-col gap-1 items-start">
                <div className="font-display text-[17px]">{o.name}</div>
                <div className="text-[12px] text-ink-muted">{o.sub}</div>
              </div>
            </label>
          ))}
        </div>
      </Field>

      <Field label="Mower type">
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { id: 'rotary', name: 'Rotary' },
            { id: 'reel', name: 'Reel' },
          ].map((o, i) => (
            <label key={o.id} className="cursor-pointer">
              <input
                type="radio"
                name="mowerType"
                value={o.id}
                defaultChecked={i === 0}
                className="peer sr-only"
              />
              <div className="rounded-[10px] px-3 py-3.5 border border-transparent bg-paper-warm peer-checked:bg-accent/10 peer-checked:border-accent transition font-display text-[17px]">
                {o.name}
              </div>
            </label>
          ))}
        </div>
      </Field>

      <Field
        label="First frost date"
        sub="Optional. We'll work backward 60 days for your last fertilizer."
      >
        <input
          name="firstFrost"
          type="date"
          className="alm-input font-display text-[18px]"
        />
      </Field>

      {state.error ? (
        <div className="text-[14px] text-cat-weed">{state.error}</div>
      ) : null}

      <div className="flex gap-3 pt-2">
        <SubmitButton />
      </div>
    </form>
  );
}

function Field({
  label,
  sub,
  children,
}: {
  label: string;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-[13px] font-medium mb-2 text-ink">{label}</label>
      {sub ? <div className="text-[12px] text-ink-muted mb-2.5">{sub}</div> : null}
      {children}
    </div>
  );
}
