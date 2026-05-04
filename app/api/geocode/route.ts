import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const zip = req.nextUrl.searchParams.get('zip');
  if (!zip) {
    return NextResponse.json({ error: 'missing zip' }, { status: 400 });
  }

  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(zip)}&country=US`,
    { next: { revalidate: 60 * 60 * 24 * 365 } } // a year
  );
  if (!res.ok) {
    return NextResponse.json({ error: 'geocode upstream error' }, { status: 502 });
  }
  const data = await res.json();
  const hit = data?.results?.[0];
  if (!hit) {
    return NextResponse.json({ error: 'not found' }, { status: 404 });
  }
  return NextResponse.json({
    lat: hit.latitude,
    lng: hit.longitude,
    city: hit.name,
    admin: hit.admin1,
  });
}
