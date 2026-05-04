# API: soil temperature

Open-Meteo's `soil_temperature_0cm` and `soil_temperature_18cm` are good but **point-in-time**. For lawn care, what matters is:
1. **Current soil temp** — gates pre-emergent timing (drop before 55°F)
2. **Trailing 5-day average** — smooths daily noise
3. **Trend** — is it warming or cooling?

## Strategy

Compute all three from Open-Meteo's `hourly.soil_temperature_0cm` over the past 7 days:

```ts
// lib/soil-temp.ts
export async function getSoilTempContext(lat: number, lng: number) {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lng),
    hourly: 'soil_temperature_0cm,soil_temperature_18cm',
    past_days: '7',
    forecast_days: '3',
    temperature_unit: 'fahrenheit',
  });
  const data = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`).then(r => r.json());

  const surface = data.hourly.soil_temperature_0cm as number[];
  const root    = data.hourly.soil_temperature_18cm as number[];

  // Past 5 days = 120 hours
  const trailing120 = surface.slice(-72 - 120, -72);
  const trailing24  = surface.slice(-72 - 24, -72);
  const current     = surface.at(-72) ?? surface.at(-1);

  return {
    currentF: round(current),
    avg5dayF: round(mean(trailing120)),
    avg24hrF: round(mean(trailing24)),
    rootZoneF: round(root.at(-72) ?? 0),
    trend: mean(trailing24) > mean(trailing120) ? 'warming' : 'cooling',
  };
}
```

## Pre-emergent gate

The Bermuda schedule has a critical task — pre-emergent must go down before soil hits 55°F. Use this logic on the dashboard:

```ts
const ctx = await getSoilTempContext(lat, lng);
const preEmergentDue = ctx.avg5dayF < 55 && ctx.trend === 'warming';
```

When `preEmergentDue`, mark that task `urgency: 'high'` regardless of the template default.

## Caching

Soil temp moves slowly. Cache the full context for 6 hours per lat/lng pair (rounded to 0.01°). Add a `soil_context_cache` table or a Vercel KV entry — KV is simpler.
