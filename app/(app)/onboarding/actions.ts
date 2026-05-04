'use server';

import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { lawns } from '@/lib/schema';
import { geocodeZip } from '@/lib/geocode';
import { materializeTasksForMonth } from '@/lib/queries';

export type OnboardingState = { error?: string };

export async function completeOnboarding(
  _prev: OnboardingState,
  formData: FormData
): Promise<OnboardingState> {
  const { userId } = await auth();
  if (!userId) return { error: 'Not signed in' };

  const zip = String(formData.get('zip') ?? '').trim();
  const sizeSqft = Number(String(formData.get('sizeSqft') ?? '').replace(/,/g, ''));
  const hocInches = Number(formData.get('hocInches') ?? 0);
  const mowerType = String(formData.get('mowerType') ?? 'rotary');
  const firstFrostStr = String(formData.get('firstFrost') ?? '').trim();

  if (!/^\d{5}$/.test(zip)) return { error: 'Enter a 5-digit ZIP.' };
  if (!Number.isFinite(sizeSqft) || sizeSqft <= 0)
    return { error: 'Enter a positive lawn size.' };
  if (!Number.isFinite(hocInches) || hocInches <= 0)
    return { error: 'Pick a mowing height.' };

  const geo = await geocodeZip(zip);
  if (!geo) return { error: `We couldn't find that ZIP.` };

  await db
    .insert(lawns)
    .values({
      userId,
      zip,
      city: geo.city,
      lat: String(geo.lat),
      lng: String(geo.lng),
      sizeSqft,
      grassType: 'bermuda',
      hocInches: String(hocInches),
      mowerType,
      firstFrost: firstFrostStr || null,
    })
    .onConflictDoUpdate({
      target: lawns.userId,
      set: {
        zip,
        city: geo.city,
        lat: String(geo.lat),
        lng: String(geo.lng),
        sizeSqft,
        hocInches: String(hocInches),
        mowerType,
        firstFrost: firstFrostStr || null,
      },
    });

  // Materialize this month's tasks
  const now = new Date();
  await materializeTasksForMonth(userId, now.getMonth(), now.getFullYear());

  redirect('/today');
}
