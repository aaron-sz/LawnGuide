import { NextRequest, NextResponse } from 'next/server';
import { getWeatherForZip } from '@/lib/weather';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const zip = searchParams.get('zip');
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');

  if (!zip || !lat || !lng) {
    return NextResponse.json({ error: 'missing params: zip, lat, lng' }, { status: 400 });
  }

  try {
    const summary = await getWeatherForZip({
      zip,
      lat: Number(lat),
      lng: Number(lng),
    });
    return NextResponse.json(summary);
  } catch (err) {
    console.error('weather error', err);
    return NextResponse.json({ error: 'weather fetch failed' }, { status: 502 });
  }
}
