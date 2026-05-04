# Almanac — Next.js Handoff

This folder contains everything an engineer (or Claude Code) needs to turn the Almanac design prototype into a real Next.js 15 web app on Vercel, with Clerk auth, Postgres, and free weather APIs.

## What's here

```
handoff/
├── README.md                  ← you are here
├── CLAUDE.md                  ← drop this into your Next.js repo root
├── PROMPT-FOR-CLAUDE-CODE.md  ← paste this into Claude Code to start the build
├── stack.md                   ← chosen stack + why, with links
├── routes.md                  ← page routes, layouts, API routes
├── components.md              ← component inventory mapped from the prototype
├── design-tokens/
│   ├── tailwind.config.ts     ← Tailwind theme matching the prototype
│   ├── globals.css            ← base CSS, fonts, root vars, utility classes
│   └── tokens.md              ← human-readable explanation of every token
├── data/
│   ├── schema.sql             ← Postgres schema (users, lawns, tasks, journal, products)
│   ├── types.ts               ← TypeScript types matching the schema
│   └── schedule.seed.ts       ← Bermuda schedule seed data (the 12-month plan)
├── api/
│   ├── weather.md             ← Open-Meteo adapter spec (free, no key)
│   ├── soil-temp.md           ← soil temp source + caching strategy
│   └── routes.md              ← REST/server-action contracts
└── env.example                ← required env vars
```

## How to use this

### Option A — give it to Claude Code
1. Create a new empty folder for your repo.
2. Copy `CLAUDE.md` into the repo root.
3. Open Claude Code, paste the contents of `PROMPT-FOR-CLAUDE-CODE.md`.
4. Attach this whole `handoff/` folder to the conversation.
5. Tell Claude Code to scaffold from it.

### Option B — build it yourself
1. `npx create-next-app@latest almanac --typescript --tailwind --app --eslint`
2. Copy `design-tokens/tailwind.config.ts` over the generated one.
3. Copy `design-tokens/globals.css` into `app/globals.css`.
4. Run `schema.sql` against your Postgres (Neon or Supabase).
5. Drop `data/types.ts` into `lib/types.ts` and `data/schedule.seed.ts` into `lib/schedule.ts`.
6. Follow `routes.md` to scaffold pages.
7. Follow `components.md` to port components from the prototype.

## What to copy from the prototype

The prototype is `Almanac.html` in this project's root. The React components live in:
- `theme.jsx` — colors, atoms (FrostCard, Button, Chip, Icon, AlmanacMark)
- `dashboard.jsx` — Dashboard, TaskCard, SectionHeader, Stat, Aphorism
- `screens.jsx` — Calendar, TaskDetail, Onboarding, Landing, Products, Notifications, MobileDashboard
- `graphs.jsx` — soil-temp graph, nitrogen graph, mow-frequency graph
- `schedule.jsx` — the 12-month Bermuda schedule data (lift this almost as-is)

The components use inline styles + a `theme` prop. In Next.js you'll convert these to Tailwind classes — `components.md` maps every prop to its Tailwind equivalent.
