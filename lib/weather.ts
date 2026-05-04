import 'server-only';
import { db } from './db';
import { weatherSnapshots } from './schema';
import { and, eq, gte, desc } from 'drizzle-orm';

const ONE_HOUR_MS = 60 * 60 * 1000;

export type WeatherSummary = {
  soilTempF: number;
  airTempF: number;
  precipIn: number;
  weather: string;
  capturedAt: string;
};

export function weatherCodeToLabel(code: number): string {
  if (code === 0) return 'sunny';
  if (code <= 3) return 'partly cloudy';
  if (code <= 48) return 'foggy';
  if (code <= 67) return 'rainy';
  if (code <= 77) return 'snowy';
  if (code <= 99) return 'stormy';
  return 'cool';
}

export async function getWeatherForZip(args: {
  zip: string;
  lat: number;
  lng: number;
}): Promise<WeatherSummary> {
  const { zip, lat, lng } = args;

  // Cache check — last hour, by zip
  const cutoff = new Date(Date.now() - ONE_HOUR_MS);
  const [cached] = await db
    .select()
    .from(weatherSnapshots)
    .where(and(eq(weatherSnapshots.zip, zip), gte(weatherSnapshots.capturedAt, cutoff)))
    .orderBy(desc(weatherSnapshots.capturedAt))
    .limit(1);

  if (cached) {
    const raw = cached.raw as { current?: { weather_code?: number } } | null;
    return {
      soilTempF: Number(cached.soilTempF ?? 0),
      airTempF: Number(cached.airTempF ?? 0),
      precipIn: Number(cached.precipIn ?? 0),
      weather: weatherCodeToLabel(raw?.current?.weather_code ?? 0),
      capturedAt: cached.capturedAt.toISOString(),
    };
  }

  // Fetch fresh
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lng),
    current: 'temperature_2m,precipitation,weather_code,soil_temperature_0cm',
    temperature_unit: 'fahrenheit',
    precipitation_unit: 'inch',
  });

  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`open-meteo ${res.status}`);
  const data = await res.json();

  const soilTempF = data.current?.soil_temperature_0cm ?? 0;
  const airTempF = data.current?.temperature_2m ?? 0;
  const precipIn = data.current?.precipitation ?? 0;
  const code = data.current?.weather_code ?? 0;

  await db.insert(weatherSnapshots).values({
    zip,
    soilTempF: String(soilTempF),
    airTempF: String(airTempF),
    precipIn: String(precipIn),
    raw: data,
  });

  return {
    soilTempF,
    airTempF,
    precipIn,
    weather: weatherCodeToLabel(code),
    capturedAt: new Date().toISOString(),
  };
}

export type SoilContext = {
  currentF: number;
  avg5dayF: number;
  avg24hrF: number;
  rootZoneF: number;
  trend: 'warming' | 'cooling';
};

export async function getSoilTempContext(lat: number, lng: number): Promise<SoilContext> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lng),
    hourly: 'soil_temperature_0cm,soil_temperature_18cm',
    past_days: '7',
    forecast_days: '3',
    temperature_unit: 'fahrenheit',
  });

  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, {
    next: { revalidate: 6 * 3600 },
  });
  if (!res.ok) throw new Error(`open-meteo ${res.status}`);
  const data = await res.json();

  const surface = (data.hourly?.soil_temperature_0cm ?? []) as number[];
  const root = (data.hourly?.soil_temperature_18cm ?? []) as number[];

  const trailing120 = surface.slice(-72 - 120, -72);
  const trailing24 = surface.slice(-72 - 24, -72);
  const current = surface.at(-72) ?? surface.at(-1) ?? 0;

  const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
  const round = (n: number) => Math.round(n * 10) / 10;

  return {
    currentF: round(current),
    avg5dayF: round(mean(trailing120)),
    avg24hrF: round(mean(trailing24)),
    rootZoneF: round(root.at(-72) ?? 0),
    trend: mean(trailing24) > mean(trailing120) ? 'warming' : 'cooling',
  };
}
