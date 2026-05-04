import 'server-only';

export type GeoHit = { lat: number; lng: number; city: string; admin?: string };

export async function geocodeZip(zip: string): Promise<GeoHit | null> {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(zip)}&country=US`,
    { next: { revalidate: 60 * 60 * 24 * 365 } }
  );
  if (!res.ok) return null;
  const data = await res.json();
  const hit = data?.results?.[0];
  if (!hit) return null;
  return { lat: hit.latitude, lng: hit.longitude, city: hit.name, admin: hit.admin1 };
}
