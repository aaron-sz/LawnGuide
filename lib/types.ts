export type GrassType = 'bermuda' | 'fescue' | 'zoysia' | 'st_augustine';

export type TaskCategory =
  | 'mow' | 'feed' | 'weed' | 'water' | 'observe' | 'plan' | 'rest';

export type Urgency = 'low' | 'med' | 'high';
export type TaskStatus = 'pending' | 'done' | 'skipped';
export type Season = 'spring' | 'summer' | 'fall' | 'winter';

export const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

export const MONTHS_LONG = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const;

export const MONTH_SEASON: Record<(typeof MONTHS)[number], Season> = {
  Jan: 'winter', Feb: 'spring', Mar: 'spring', Apr: 'spring',
  May: 'summer', Jun: 'summer', Jul: 'summer', Aug: 'summer',
  Sep: 'fall', Oct: 'fall', Nov: 'fall', Dec: 'winter',
};

export const SOIL_TEMP = [44, 48, 56, 64, 74, 82, 86, 84, 76, 66, 54, 46];
export const AIR_TEMP = [48, 53, 62, 70, 78, 86, 90, 89, 82, 71, 60, 50];
export const NITROGEN = [0, 0, 0, 0.5, 1.0, 1.0, 1.0, 1.0, 0.5, 0, 0, 0];
export const MOW_FREQ = [0, 0.5, 1, 1, 2, 2, 2, 2, 1, 1, 0.5, 0];
export const WATER = [0, 0.3, 0.5, 0.8, 1.0, 1.2, 1.4, 1.3, 1.0, 0.6, 0.3, 0];

export const CAT_META: Record<TaskCategory, { label: string; color: string }> = {
  feed:    { label: 'Feed',    color: '#a17c2c' },
  mow:     { label: 'Mow',     color: '#22a44a' },
  water:   { label: 'Water',   color: '#3a7ca5' },
  weed:    { label: 'Weed',    color: '#c4633a' },
  observe: { label: 'Observe', color: '#7a6f9b' },
  rest:    { label: 'Rest',    color: '#86868b' },
  plan:    { label: 'Plan',    color: '#515154' },
};

export const APHORISMS = [
  { num: '01', body: 'Never remove more than one third of the blade in a single mow.' },
  { num: '02', body: 'Stop nitrogen exactly sixty days before your first hard frost.' },
  { num: '03', body: 'Pre-emergent before fifty-five degrees. After is too late.' },
];

export function seasonForMonthIdx(monthIdx: number): Season {
  return MONTH_SEASON[MONTHS[monthIdx]];
}

export function currentMonthIdx(): number {
  return new Date().getMonth();
}
