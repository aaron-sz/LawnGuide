// ================================================================
// Almanac — TypeScript types
// Mirrors data/schema.sql. Use across server actions and components.
// If you wire Drizzle, you can derive these from the schema instead.
// ================================================================

export type GrassType = 'bermuda' | 'fescue' | 'zoysia' | 'st_augustine';

export type TaskCategory =
  | 'mow' | 'feed' | 'weed' | 'water' | 'observe' | 'plan' | 'rest';

export type Urgency = 'low' | 'med' | 'high';

export type TaskStatus = 'pending' | 'done' | 'skipped';

export type Season = 'spring' | 'summer' | 'fall' | 'winter';

// ---------- DB rows ----------
export interface User {
  id: string;
  email: string;
  displayName: string | null;
  createdAt: Date;
}

export interface Lawn {
  id: string;
  userId: string;
  zip: string;
  city: string | null;
  lat: number | null;
  lng: number | null;
  sizeSqft: number | null;
  grassType: GrassType;
  hocInches: number | null;
  mowerType: 'rotary' | 'reel' | null;
  firstFrost: Date | null;
  lastFrost: Date | null;
  createdAt: Date;
}

export interface TaskTemplate {
  id: string;
  grassType: GrassType;
  month: number;                  // 1–12
  title: string;
  category: TaskCategory;
  urgency: Urgency;
  icon: string | null;
  blurb: string;
  why: string | null;
  duration: string | null;
  productKey: string | null;
  soilTempMin: number | null;
  soilTempMax: number | null;
  greenUpPct: number | null;
}

export interface UserTask {
  id: string;
  userId: string;
  templateId: string;
  month: number;
  year: number;
  status: TaskStatus;
  completedAt: Date | null;
  note: string | null;
  photoUrl: string | null;
  createdAt: Date;
}

export interface JournalEntry {
  id: string;
  userId: string;
  body: string;
  photoUrl: string | null;
  createdAt: Date;
}

export interface Product {
  key: string;
  name: string;
  category: TaskCategory;
  blurb: string | null;
  amazonUrl: string | null;
  domyownUrl: string | null;
}

export interface WeatherSnapshot {
  zip: string;
  capturedAt: Date;
  soilTempF: number | null;
  airTempF: number | null;
  precipIn: number | null;
  raw: unknown;
}

export interface NotificationPrefs {
  userId: string;
  emailWeekly: boolean;
  emailAlerts: boolean;
  digestDay: number;              // 0=Sun
  updatedAt: Date;
}

// ---------- Composed view-models ----------
// What the Dashboard expects to receive from the server
export interface DashboardData {
  lawn: Lawn;
  monthIdx: number;               // 0-indexed
  season: Season;
  conditions: {
    soilTempF: number;
    airTempF: number;
    precipIn: number;
    weather: string;              // 'partly cloudy' | 'sunny' | 'breezy' | 'cool'
  };
  tasks: (UserTask & { template: TaskTemplate })[];
  yearGraphs: {
    soilTemp: number[];           // 12 entries
    airTemp:  number[];
    nitrogen: number[];
    mowFreq:  number[];
    water:    number[];
  };
}
