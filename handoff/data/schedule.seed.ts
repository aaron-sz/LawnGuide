// ================================================================
// Almanac — Bermuda schedule seed data
// Lifts the structured plan from the prototype's schedule.jsx.
// Run from a one-off script: node --loader tsx scripts/seed.ts
// ================================================================

import type { TaskTemplate } from './types';

export const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] as const;

// Atlanta-ish climate — adjust per region in a future v2
export const SOIL_TEMP = [44, 48, 56, 64, 74, 82, 86, 84, 76, 66, 54, 46];
export const AIR_TEMP  = [48, 53, 62, 70, 78, 86, 90, 89, 82, 71, 60, 50];
export const NITROGEN  = [0, 0, 0, 0.5, 1.0, 1.0, 1.0, 1.0, 0.5, 0, 0, 0];
export const MOW_FREQ  = [0, 0.5, 1, 1, 2, 2, 2, 2, 1, 1, 0.5, 0];
export const WATER     = [0, 0.3, 0.5, 0.8, 1.0, 1.2, 1.4, 1.3, 1.0, 0.6, 0.3, 0];

// Full templates — copied verbatim from the prototype schedule.jsx.
// See the prototype file for the full list; this is an abridged sample
// to show the shape. Engineer should port all 12 months.
export const BERMUDA_SCHEDULE: TaskTemplate[] = [
  {
    id: 'bermuda-mar-1',
    grassType: 'bermuda',
    month: 3,
    title: 'The Spring Scalp',
    category: 'mow',
    urgency: 'high',
    icon: 'scissors',
    blurb: 'Mow as low as your mower allows — without exposing dirt. Bag everything.',
    why: 'Removes dead winter material so sun heats the soil and accelerates green-up.',
    duration: '2 hr',
    productKey: null,
    soilTempMin: 50,
    soilTempMax: 65,
    greenUpPct: 0.30,
  },
  {
    id: 'bermuda-feb-2',
    grassType: 'bermuda',
    month: 2,
    title: 'Pre-emergent (early window)',
    category: 'weed',
    urgency: 'high',
    icon: 'leaf',
    blurb: 'Drop pre-emergent before soil hits 55°F to stop crabgrass.',
    why: 'Once seeds germinate, the window closes — prevention beats treatment.',
    duration: '1 hr',
    productKey: 'prodiamine',
    soilTempMin: null,
    soilTempMax: 55,
    greenUpPct: null,
  },
  // ... port the rest from the prototype's schedule.jsx
];

export const PRODUCTS = [
  { key: 'prodiamine', name: 'Prodiamine 65WDG', category: 'weed' as const,
    blurb: 'The pre-emergent. Cheap, effective, lasts 4-6 months.',
    amazonUrl: null, domyownUrl: null },
  { key: 'celsius', name: 'Celsius WG', category: 'weed' as const,
    blurb: 'Heat-safe broadleaf killer. Won\'t hurt Bermuda above 90°F.',
    amazonUrl: null, domyownUrl: null },
  { key: 'urea', name: 'Urea 46-0-0', category: 'feed' as const,
    blurb: 'Pure nitrogen. The cheapest way to drive growth.',
    amazonUrl: null, domyownUrl: null },
  { key: 'triple-10', name: 'Triple 10 (10-10-10)', category: 'feed' as const,
    blurb: 'Balanced starter fertilizer for the spring application.',
    amazonUrl: null, domyownUrl: null },
];

// Aphorisms used on the dashboard. Plain content data.
export const APHORISMS = [
  { num: 1, body: 'Mow tall, mow often. Never remove more than one third.' },
  { num: 2, body: 'Water deep and infrequent — train the roots downward.' },
  { num: 3, body: 'Feed with the season. Bermuda is hungry in summer, asleep in winter.' },
];
