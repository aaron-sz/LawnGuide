# Stack

| Layer       | Choice                  | Why                                                                  |
|-------------|-------------------------|----------------------------------------------------------------------|
| Framework   | **Next.js 15 (App Router)** | RSC, server actions, file-based routing, Vercel-native               |
| Language    | TypeScript              | Type-safety across schema → API → UI                                |
| Styling     | **Tailwind CSS 3.4+**   | Maps cleanly to the prototype's design tokens                       |
| UI primitives | Radix UI (headless)   | Accessible Dialog/Popover/Switch — no styling baggage               |
| Auth        | **Clerk**               | Drop-in `<SignIn />`/`<UserButton />`, social + email magic         |
| DB          | Postgres (Neon)         | Vercel-native, generous free tier, branchable                       |
| ORM         | Drizzle                 | Lightweight, TS-first, plays well with edge runtime                 |
| Weather API | **Open-Meteo**          | Free, no API key, includes soil temperature                         |
| Hosting     | Vercel                  | Cron jobs, edge functions, preview branches                         |
| Email (later) | Resend                | Cheap, dev-friendly                                                 |

## Versions to pin

```json
{
  "next": "15.0.0",
  "react": "18.3.1",
  "tailwindcss": "3.4.13",
  "@clerk/nextjs": "6.0.0",
  "drizzle-orm": "0.36.0",
  "drizzle-kit": "0.28.0",
  "pg": "8.13.0"
}
```

## Free APIs

### Open-Meteo — weather + soil temperature
- Docs: https://open-meteo.com/en/docs
- No API key. Pass `latitude`, `longitude`, request `soil_temperature_0_to_7cm` and `temperature_2m`.
- Rate-limited per IP; **always proxy through your own API route** so Vercel's IP is the one being limited, not the user's.
- Cache responses for 1 hour minimum.

### Geocoding zip → lat/lng
- Open-Meteo's geocoding API: `https://geocoding-api.open-meteo.com/v1/search?name=30309&country=US`
- Free, no key.

## Out of scope for v1
- Push notifications (use email digests instead — Resend cron job)
- Native mobile apps (the mobile dashboard in the prototype is a responsive web view)
- Product purchasing (the Products page is informational; link out to Amazon/DoMyOwn)
- Multi-grass-type support (build for Bermuda first; add Fescue/Zoysia later via a `grass_type` column)
