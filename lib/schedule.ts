import type { TaskCategory, Urgency } from './types';

export type ScheduleTask = {
  id: string;
  month: number; // 1-12
  title: string;
  cat: TaskCategory;
  urgency: Urgency;
  icon: string;
  blurb: string;
  duration: string;
  why: string;
  product?: string;
  soilTempMin?: number;
  soilTempMax?: number;
  greenUpPct?: number;
};

// Ported verbatim from prototype/schedule.jsx (TASKS_BY_MONTH).
// Month numbers are 1-indexed here (Jan=1) for DB consistency.
export const BERMUDA_SCHEDULE: ScheduleTask[] = [
  // Jan
  { id: 'bermuda-jan-1', month: 1, title: 'Rest the lawn', cat: 'rest', urgency: 'low', icon: 'leaf',
    blurb: 'Dormant Bermuda is brown and tough — stop mowing, no fertilizer.',
    duration: '—',
    why: 'Dormant turf cannot absorb nutrients; nitrogen now risks Spring Dead Spot.' },
  { id: 'bermuda-jan-2', month: 1, title: 'Soil test (optional)', cat: 'plan', urgency: 'low', icon: 'info',
    blurb: 'Mid-winter is the best time to apply lime or sulfur if pH needs adjusting.',
    duration: '30 min',
    why: 'Slow integration into soil before spring green-up.' },

  // Feb
  { id: 'bermuda-feb-1', month: 2, title: 'Watch for first green', cat: 'observe', urgency: 'med', icon: 'sprout',
    blurb: 'Look for green shoots peeking through the brown — green-up is starting.',
    duration: '5 min',
    why: 'Sets the timing for your spring scalp.' },
  { id: 'bermuda-feb-2', month: 2, title: 'Pre-emergent (early window)', cat: 'weed', urgency: 'high', icon: 'leaf',
    blurb: 'Drop pre-emergent before soil hits 55°F to stop crabgrass.',
    duration: '1 hr',
    why: 'Once seeds germinate, the window closes — prevention beats treatment.',
    product: 'prodiamine', soilTempMax: 55 },

  // Mar
  { id: 'bermuda-mar-1', month: 3, title: 'The Spring Scalp', cat: 'mow', urgency: 'high', icon: 'scissors',
    blurb: 'Mow as low as your mower allows — without exposing dirt. Bag everything.',
    duration: '2 hr',
    why: 'Removes dead winter material so sun heats the soil and accelerates green-up.',
    soilTempMin: 50, soilTempMax: 65, greenUpPct: 0.30 },
  { id: 'bermuda-mar-2', month: 3, title: 'Pre-emergent (last call)', cat: 'weed', urgency: 'med', icon: 'leaf',
    blurb: 'If you missed February — get it down now before it warms.',
    duration: '1 hr',
    why: 'Soil is approaching 55°F; weed seeds will start germinating.',
    product: 'prodiamine' },

  // Apr
  { id: 'bermuda-apr-1', month: 4, title: 'First fertilizer (50% green)', cat: 'feed', urgency: 'high', icon: 'sprout',
    blurb: 'Wait until lawn is half green — then apply balanced 10-10-10 at 0.5 lb N / 1000 sq ft.',
    duration: '1 hr',
    why: "Phosphorus from a single spring app lasts the year — it doesn't leach.",
    product: 'triple-10', greenUpPct: 0.50 },
  { id: 'bermuda-apr-2', month: 4, title: 'Begin irrigation', cat: 'water', urgency: 'med', icon: 'drop',
    blurb: 'Start watering when 50% green. Cool nights mean less than 1" / week is plenty.',
    duration: 'set timer',
    why: 'Spring evaporation is low; deep & infrequent beats shallow & often.' },
  { id: 'bermuda-apr-3', month: 4, title: 'Spot-treat weeds', cat: 'weed', urgency: 'low', icon: 'leaf',
    blurb: 'Use Celsius or Certainty for any breakthroughs — they work slowly in cool temps.',
    duration: '30 min',
    why: 'Both are exceptionally safe on Bermuda even in stress conditions.',
    product: 'celsius' },

  // May
  { id: 'bermuda-may-1', month: 5, title: 'Mow twice a week', cat: 'mow', urgency: 'high', icon: 'scissors',
    blurb: 'Lawn is fully green and growing fast. Never remove more than 1/3 of the blade.',
    duration: '45 min',
    why: 'Cutting too much shocks the grass into stemmy, brown growth.' },
  { id: 'bermuda-may-2', month: 5, title: 'Monthly nitrogen feed', cat: 'feed', urgency: 'high', icon: 'sprout',
    blurb: 'Apply 0.5–1.0 lb N / 1000 sq ft. Bermuda thrives on heavy nitrogen now.',
    duration: '1 hr',
    why: 'Growing-season grass is hungry; consistent N drives lateral spread.',
    product: 'urea' },
  { id: 'bermuda-may-3', month: 5, title: 'Water 1" per week', cat: 'water', urgency: 'med', icon: 'drop',
    blurb: 'Step up irrigation. Aim for 6" deep moisture in the soil.',
    duration: 'set timer',
    why: 'Deep watering trains roots downward — drought tolerance.' },

  // Jun
  { id: 'bermuda-jun-1', month: 6, title: 'Continue twice-weekly mows', cat: 'mow', urgency: 'high', icon: 'scissors',
    blurb: 'Keep the cadence. If above 3" the lawn turns leggy and sparse.',
    duration: '45 min',
    why: 'Frequent cuts at one-third rule = dense canopy.' },
  { id: 'bermuda-jun-2', month: 6, title: 'Monthly nitrogen feed', cat: 'feed', urgency: 'high', icon: 'sprout',
    blurb: 'Push 0.5–1.0 lb N / 1000 sq ft. For thin spots, up to 1.5 lb to force spread.',
    duration: '1 hr',
    why: 'Dense Bermuda outcompetes weeds and crowds out bare dirt.',
    product: 'urea' },

  // Jul
  { id: 'bermuda-jul-1', month: 7, title: 'Heat-safe weed control only', cat: 'weed', urgency: 'high', icon: 'leaf',
    blurb: 'Do NOT use big-box weed killers in heat. Stick with Celsius or Certainty.',
    duration: '30 min',
    why: 'Common herbicides will damage or kill Bermuda above 90°F.',
    product: 'celsius' },
  { id: 'bermuda-jul-2', month: 7, title: 'Mow 2× / week', cat: 'mow', urgency: 'high', icon: 'scissors',
    blurb: 'Peak growth. If reel-mowing low (≤0.5"), you may need to cut every other day.',
    duration: '45 min',
    why: 'Low HOC + fast growth requires high frequency or PGR.' },
  { id: 'bermuda-jul-3', month: 7, title: '1.4" water this week', cat: 'water', urgency: 'med', icon: 'drop',
    blurb: 'Heat wave incoming — increase frequency, keep depth.',
    duration: 'set timer',
    why: 'Bermuda goes dormant in drought to survive; watered Bermuda stays green.' },

  // Aug
  { id: 'bermuda-aug-1', month: 8, title: 'Final heavy-N feed', cat: 'feed', urgency: 'high', icon: 'sprout',
    blurb: 'Last big nitrogen push of the year. Plan your last app 60 days before first frost.',
    duration: '1 hr',
    why: 'Late nitrogen prevents winter prep and risks Spring Dead Spot.',
    product: 'urea' },
  { id: 'bermuda-aug-2', month: 8, title: 'Mow & water on rhythm', cat: 'mow', urgency: 'med', icon: 'scissors',
    blurb: 'Stay on the established cadence — twice weekly mow, 1.3" water.',
    duration: '45 min',
    why: 'Late-summer consistency prepares the lawn for the wind-down.' },

  // Sep
  { id: 'bermuda-sep-1', month: 9, title: 'Switch to potassium', cat: 'feed', urgency: 'high', icon: 'sprout',
    blurb: 'Apply ~1 lb K / 1000 sq ft. No more nitrogen — fortify roots for dormancy.',
    duration: '1 hr',
    why: 'Potassium strengthens cell walls and improves cold tolerance.',
    product: 'sop' },
  { id: 'bermuda-sep-2', month: 9, title: 'Mow weekly, low', cat: 'mow', urgency: 'med', icon: 'scissors',
    blurb: 'Growth slows with shorter days. Maintain low HOC to keep green longer.',
    duration: '45 min',
    why: 'Low HOC + slowing growth = clean appearance into fall.' },

  // Oct
  { id: 'bermuda-oct-1', month: 10, title: 'Fall pre-emergent', cat: 'weed', urgency: 'high', icon: 'leaf',
    blurb: 'Drop barrier for winter weeds (poa annua, henbit, chickweed).',
    duration: '1 hr',
    why: 'Soil is dropping below 70°F — winter weed seeds are germinating.',
    product: 'prodiamine', soilTempMax: 70 },
  { id: 'bermuda-oct-2', month: 10, title: 'Taper watering', cat: 'water', urgency: 'low', icon: 'drop',
    blurb: 'Cooler weather holds soil moisture longer. Cut irrigation frequency.',
    duration: 'set timer',
    why: 'Overwatering in fall encourages fungus.' },

  // Nov
  { id: 'bermuda-nov-1', month: 11, title: 'Last clean mow', cat: 'mow', urgency: 'med', icon: 'scissors',
    blurb: 'After first hard frost, do one final pass to vacuum debris and tidy.',
    duration: '45 min',
    why: 'Smooth dormant turf looks intentional, not abandoned.' },
  { id: 'bermuda-nov-2', month: 11, title: 'Cheap herbicides OK now', cat: 'weed', urgency: 'low', icon: 'leaf',
    blurb: 'Below 85°F, big-box store weed killers are safe again. NEVER glyphosate on dormant Bermuda.',
    duration: '30 min',
    why: 'Glyphosate is absorbed by green tissue and creates spring dead patches.' },

  // Dec
  { id: 'bermuda-dec-1', month: 12, title: 'Rest. Plan next year.', cat: 'rest', urgency: 'low', icon: 'leaf',
    blurb: 'No mow, no water, no feed. The lawn is asleep and that is correct.',
    duration: '—',
    why: 'Dormancy is protection, not failure.' },
  { id: 'bermuda-dec-2', month: 12, title: 'Lime or sulfur (if needed)', cat: 'plan', urgency: 'low', icon: 'info',
    blurb: 'If your soil test calls for pH adjustment — apply now.',
    duration: '1 hr',
    why: 'Months of moisture work it into the soil profile.' },
];

export const PRODUCTS = [
  { key: 'celsius', name: 'Celsius WG', brand: 'Bayer', category: 'weed' as const,
    kind: 'Post-emergent herbicide', price: '$110 / 10 oz',
    blurb: 'Bermuda-safe even in summer heat. The professional standard for breakthrough weeds.',
    whenToUse: 'Spring–Summer · Spot apply',
    notes: 'Mix with MSO surfactant. Lightly mist to avoid collateral damage.' },
  { key: 'certainty', name: 'Certainty', brand: 'Bayer', category: 'weed' as const,
    kind: 'Post-emergent herbicide', price: '$140 / 1.25 oz',
    blurb: 'Targets nutsedge & sedges. Slow-acting but exceptionally safe on Bermuda.',
    whenToUse: 'Late spring · Sedge season',
    notes: 'Allow 2–3 weeks to see results. Pair with Celsius for full coverage.' },
  { key: 'prodiamine', name: 'Prodiamine 65 WDG', brand: 'Generic', category: 'weed' as const,
    kind: 'Pre-emergent herbicide', price: '$45 / 5 lb',
    blurb: 'The barrier. Stops crabgrass, poa annua, and most weed seeds before they sprout.',
    whenToUse: 'Late winter & early fall',
    notes: 'Apply before soil hits 55°F (spring) and 70°F (fall). Water in.' },
  { key: 'urea', name: 'Urea 46-0-0', brand: 'Generic', category: 'feed' as const,
    kind: 'Nitrogen fertilizer', price: '$30 / 50 lb',
    blurb: 'Pure nitrogen. The summer workhorse for pushing Bermuda to spread and thicken.',
    whenToUse: 'May – August · monthly',
    notes: 'Apply 1–2 lb / 1000 sq ft. Water in within 24 hours to avoid burn.' },
  { key: 'triple-10', name: '10-10-10 Balanced', brand: 'Generic', category: 'feed' as const,
    kind: 'Spring fertilizer', price: '$22 / 40 lb',
    blurb: "One-time spring application — meets the year's phosphorus needs.",
    whenToUse: 'April · 50% green-up',
    notes: 'Apply 5 lb / 1000 sq ft for 0.5 lb N. Skip if soil test says no P.' },
  { key: 'sop', name: 'Sulfate of Potash', brand: 'Generic', category: 'feed' as const,
    kind: 'Potassium fertilizer', price: '$48 / 50 lb',
    blurb: 'The fall winterizer. Builds cold-hardiness and root reserves.',
    whenToUse: 'September · pre-dormancy',
    notes: '~2 lb / 1000 sq ft for 1 lb K. Critical for spring dead spot prevention.' },
];

export function tasksForMonth(monthIdx: number): ScheduleTask[] {
  return BERMUDA_SCHEDULE.filter((t) => t.month === monthIdx + 1);
}
