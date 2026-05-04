# Prompt for Claude Code

Paste the block below into Claude Code as your opening message. Attach the entire `handoff/` folder to the conversation alongside it. Have your Postgres URL and Clerk keys ready — Claude Code will ask for them.

---

I'm building **Almanac**, a Bermuda-lawn-care app. I've already designed the product as a high-fidelity prototype — the design system, all screens, data shapes, and copy are decided. I need you to scaffold the Next.js app from the handoff folder I'm attaching.

## Your job

Build a production-grade Next.js 15 app that matches the design and the contracts in the handoff folder. Don't redesign anything. Don't add scope beyond what's listed in `CLAUDE.md` under "What's v1 done".

## Stack (non-negotiable, follow `handoff/stack.md`)

- Next.js 15 + TypeScript + App Router
- Tailwind CSS — config and globals provided in `handoff/design-tokens/`
- Clerk for auth
- Drizzle + Postgres (Neon)
- Open-Meteo for weather, no API key needed

## Step-by-step plan I want you to follow

1. **Scaffold**: `npx create-next-app@latest . --typescript --tailwind --app --eslint --src-dir=false`. Confirm with me before installing extras.
2. **Tokens**: Copy `handoff/design-tokens/tailwind.config.ts` over the generated config. Copy `handoff/design-tokens/globals.css` into `app/globals.css`.
3. **Auth**: Install `@clerk/nextjs`. Set up `middleware.ts` per `handoff/routes.md`. Add `<ClerkProvider>` to root layout. Build `/sign-in` and `/sign-up` pages.
4. **DB**: Install `drizzle-orm`, `drizzle-kit`, `pg`. Convert `handoff/data/schema.sql` into Drizzle schema files in `lib/schema/`. Generate the first migration. Seed Bermuda templates from `handoff/data/schedule.seed.ts` (and ask me to fill in the rest of the months from the prototype's `schedule.jsx`).
5. **APIs**: Implement `/api/weather` and `/api/geocode` per `handoff/api/weather.md`. Implement the soil-temp helper per `handoff/api/soil-temp.md`.
6. **Onboarding flow**: Build `/onboarding` per `handoff/components.md`. Server action geocodes the zip and writes the lawn record.
7. **Dashboard**: Build `/today` — fetch lawn + live weather + this-month tasks, render per the prototype. Use the component map in `handoff/components.md`.
8. **Calendar + Task detail + Settings**: build per the same map.
9. **Landing**: Public marketing page at `/` — port from the prototype's `Landing` component.
10. **Deploy**: Push to GitHub, connect to Vercel, set env vars from `handoff/env.example`.

## Reference materials

The prototype is the source of visual truth. The relevant files live in the parent project:

- `Almanac.html` — entry, harness, tweak panel
- `theme.jsx` — colors, atoms, icon set
- `dashboard.jsx` — Dashboard, TaskCard, Stat, Aphorism, SectionHeader
- `screens.jsx` — Calendar, TaskDetail, Onboarding, Landing, Products, Notifications, MobileDashboard
- `graphs.jsx` — soil/nitrogen/mow SVG charts
- `schedule.jsx` — full 12-month schedule data (port verbatim into the seed)

Look at these files when building each screen — match the visual treatment closely, but rewrite using Tailwind + server components instead of inline styles + theme prop.

## Working style

- After scaffolding each step, show me a working preview before moving on.
- Don't invent design decisions. If something's ambiguous, ask.
- Keep components small. Server-first; only `'use client'` when interaction demands it.
- Match the copy from the prototype exactly — don't paraphrase task descriptions or aphorisms.
