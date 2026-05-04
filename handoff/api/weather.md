# API: weather + soil temperature (Open-Meteo)

Open-Meteo is free, no API key, and returns soil temperature directly. We proxy through `app/api/weather/route.ts` so:
1. Vercel's IP gets rate-limited, not the user's
2. We can cache responses in Postgres (1-hour TTL)
3. We can normalize the shape

## Endpoint contract

`GET /api/weather?lat={n}&lng={n}`

Response:
```json
{
  "soilTempF": 58.3,
  "airTempF": 68.1,
  "precipIn": 0.5,
  "weather": "partly cloudy",
  "capturedAt": "2026-03-12T15:00:00Z"
}
```

## Implementation sketch

```ts
// app/api/weather/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { weatherSnapshots } from '@/lib/schema';
import { and, eq, gte } from 'drizzle-orm';

const ONE_HOUR = 60 * 60 * 1000;

export async function GET(req: NextRequest) {
  const lat = req.nextUrl.searchParams.get('lat');
  const lng = req.nextUrl.searchParams.get('lng');
  const zip = req.nextUrl.searchParams.get('zip');
  if (!lat || !lng || !zip) return NextResponse.json({ error: 'missing params' }, { status: 400 });

  // 1) check cache
  const cutoff = new Date(Date.now() - ONE_HOUR);
  const cached = await db.query.weatherSnapshots.findFirst({
    where: and(eq(weatherSnapshots.zip, zip), gte(weatherSnapshots.capturedAt, cutoff)),
    orderBy: (t, { desc }) => desc(t.capturedAt),
  });
  if (cached) return NextResponse.json(serializeWeather(cached));

  // 2) fetch from Open-Meteo
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lng,
    current: 'temperature_2m,precipitation,weather_code,soil_temperature_0cm',
    temperature_unit: 'fahrenheit',
    precipitation_unit: 'inch',
  });
  const data = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`).then(r => r.json());

  const snap = {
    zip,
    soilTempF: data.current.soil_temperature_0cm,
    airTempF: data.current.temperature_2m,
    precipIn: data.current.precipitation,
    raw: data,
  };
  await db.insert(weatherSnapshots).values(snap);

  return NextResponse.json({
    ...snap,
    weather: weatherCodeToLabel(data.current.weather_code),
    capturedAt: new Date().toISOString(),
  });
}

function weatherCodeToLabel(code: number): string {
  if (code === 0) return 'sunny';
  if (code <= 3) return 'partly cloudy';
  if (code <= 48) return 'foggy';
  if (code <= 67) return 'rainy';
  if (code <= 77) return 'snowy';
  if (code <= 99) return 'stormy';
  return 'cool';
}
```

## Open-Meteo notes

- Endpoint: `https://api.open-meteo.com/v1/forecast`
- Soil temp parameter: `soil_temperature_0cm` returns surface temperature. For root-zone, request `soil_temperature_18cm` and average with `0cm`.
- Free tier: ~10,000 requests/day per IP.
- No auth header. No key.

## Geocoding (zip → lat/lng)

```ts
// app/api/geocode/route.ts
export async function GET(req: NextRequest) {
  const zip = req.nextUrl.searchParams.get('zip');
  if (!zip) return NextResponse.json({ error: 'missing zip' }, { status: 400 });
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${zip}&country=US`;
  const data = await fetch(url).then(r => r.json());
  const hit = data.results?.[0];
  if (!hit) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json({ lat: hit.latitude, lng: hit.longitude, city: hit.name });
}
```

Cache geocoding results in `lawns` once on onboarding — don't refetch.
