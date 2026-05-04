# CLAUDE.md

Drop this at the root of the Next.js repo to give Claude Code persistent project context.

## Project: Almanac

Almanac is a lawn-care app — specifically, it teaches Bermuda-grass owners exactly what to do each month, based on their location and conditions. Visual design is **Apple-clean**: white surfaces, near-black ink, big tight headlines, grass-green accent, hairline borders, generous spacing, no skeuomorphic textures.

## Stack

- **Next.js 15** (App Router, RSC, Server Actions)
- **TypeScript**, strict mode
- **Tailwind CSS** (config in `tailwind.config.ts`, tokens in `app/globals.css`)
- **Clerk** for auth — `@clerk/nextjs`
- **Drizzle ORM** + Postgres (Neon)
- **Open-Meteo** for weather + soil temperature (no key)
- **Vercel** for hosting + cron

## Design language

- **Palette**: white/`paper` surfaces, near-black `ink`, grass-green `accent` (var-driven, default `#22a44a`).
- **Type**: Inter for body and (default) display; Cormorant Garamond optional via `[data-display="serif"]`.
- **Shape**: pill buttons, 18px card radii, 24px tile radii, hairline borders.
- **Tone**: confident, specific, never preachy. "Mow as low as your mower allows" — not "consider mowing".
- **Density**: airy. Generous whitespace. Big numbers. Tight text-wrap.

See `handoff/design-tokens/tokens.md` for the full token list.

## Code conventions

- Server components by default. Mark `'use client'` only when the component needs `useState`, `useEffect`, or DOM events.
- Mutations via **server actions**, not REST routes (REST only for things called by external clients or cron).
- Every form: server action + `useFormStatus` for loading state.
- Database access only through `lib/db.ts`. Never call `pg` directly from a route.
- Styling: Tailwind classes; no inline styles except dynamic backgrounds.
- File naming: `kebab-case` for files, `PascalCase` for component exports.

## Testing

Skip unit tests for v1. Use Playwright for one happy-path E2E:
- sign up → onboarding → see dashboard with tasks → mark one done.

## What's "v1 done"

1. Public landing at `/`
2. Sign-up / sign-in via Clerk
3. Onboarding form captures: zip, lawn size, HOC, mower type
4. Dashboard at `/today` shows: greeting, conditions card with **live** soil/air temp from Open-Meteo, this-month tasks
5. Task detail page with Mark done / Skip / Add note
6. Calendar at `/calendar` showing the year + soil-temp graph
7. Deployed to Vercel with the production DB

Out of scope for v1: Products page (informational only OK), email digests, push, multi-grass-type, multi-lawn.
