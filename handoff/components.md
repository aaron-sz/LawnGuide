# Components

A 1:1 map from prototype components to Next.js components. Filenames assume `components/` at repo root.

## Atoms — port these first
From prototype `theme.jsx`:

| Prototype          | Next.js path                          | Notes                                    |
|--------------------|---------------------------------------|------------------------------------------|
| `<AlmanacMark>`    | `components/brand/AlmanacMark.tsx`    | SVG logo + wordmark                      |
| `<Icon name>`      | `components/ui/Icon.tsx`              | 24x24 line icons; copy `paths` map verbatim |
| `<FrostCard>`      | `components/ui/Card.tsx`              | `bg-paper border border-line rounded-card` |
| `<Button>`         | `components/ui/Button.tsx`            | use `.alm-btn-primary` / `-secondary`    |
| `<Chip>`           | `components/ui/Chip.tsx`              | use `.alm-chip` / `.alm-chip-accent`     |

## Layout

| Component               | Path                                       | Where used               |
|-------------------------|--------------------------------------------|--------------------------|
| `<AppHeader>`           | `components/layout/AppHeader.tsx`          | (app) layout             |
| `<MobileBottomNav>`     | `components/layout/MobileBottomNav.tsx`    | (app) layout, sm breakpoint |
| `<SimpleHeader>`        | `components/layout/SimpleHeader.tsx`       | landing, sign-in pages   |

## Dashboard
From prototype `dashboard.jsx`:

| Component           | Path                                       | Server/Client             |
|---------------------|--------------------------------------------|---------------------------|
| `<Dashboard>`       | `app/(app)/today/page.tsx`                 | Server — fetches data     |
| `<HeroGreeting>`    | `components/dashboard/HeroGreeting.tsx`    | Server — wraps user name  |
| `<ConditionsCard>`  | `components/dashboard/ConditionsCard.tsx`  | Server — soil/air/water   |
| `<MonthPlan>`       | `components/dashboard/MonthPlan.tsx`       | Client — task interactions|
| `<TaskCard>`        | `components/dashboard/TaskCard.tsx`        | Client — onClick to detail|
| `<YearStrip>`       | `components/dashboard/YearStrip.tsx`       | Client — pan/scroll       |
| `<Aphorism>`        | `components/dashboard/Aphorism.tsx`        | Server                    |
| `<SectionHeader>`   | `components/ui/SectionHeader.tsx`          | Server                    |
| `<Stat>`            | `components/ui/Stat.tsx`                   | Server                    |

## Calendar
From prototype `screens.jsx` + `graphs.jsx`:

| Component               | Path                                          |
|-------------------------|-----------------------------------------------|
| `<CalendarScreen>`      | `app/(app)/calendar/page.tsx`                 |
| `<MonthAccordion>`      | `components/calendar/MonthAccordion.tsx`      |
| `<SoilTempGraph>`       | `components/calendar/SoilTempGraph.tsx`       |
| `<NitrogenGraph>`       | `components/calendar/NitrogenGraph.tsx`       |
| `<MowFreqGraph>`        | `components/calendar/MowFreqGraph.tsx`        |

The graphs in the prototype are inline SVG. Port them as-is — no chart library needed.

## Other screens

| Prototype           | Page                                  |
|---------------------|---------------------------------------|
| `<Onboarding>`      | `app/(app)/onboarding/page.tsx`       |
| `<TaskDetail>`      | `app/(app)/tasks/[id]/page.tsx`       |
| `<Landing>`         | `app/page.tsx`                        |
| `<Products>`        | `app/(app)/products/page.tsx`         |
| `<Notifications>`   | `app/(app)/settings/page.tsx`         |
| `<MobileDashboard>` | merged into `<Dashboard>` via responsive Tailwind |

Don't make a separate Mobile component — use Tailwind breakpoints. Keep one Dashboard and switch grid → stack at `md:`.

## Style migration cheatsheet

Inline style → Tailwind/CSS:

| Prototype inline                     | Tailwind                            |
|--------------------------------------|-------------------------------------|
| `background: theme.bg`               | `bg-paper`                          |
| `background: theme.surfaceWarm`      | `bg-paper-warm`                     |
| `background: theme.tileDark`         | `bg-paper-dark`                     |
| `color: theme.text`                  | `text-ink`                          |
| `color: theme.textMuted`             | `text-ink-muted`                    |
| `color: theme.textFaint`             | `text-ink-faint`                    |
| `color: theme.accent`                | `text-accent`                       |
| `background: theme.accent`           | `bg-accent`                         |
| `border: 1px solid theme.border`     | `border border-line`                |
| `borderRadius: 18`                   | `rounded-card`                      |
| `borderRadius: 24`                   | `rounded-tile`                      |
| `borderRadius: 9999`                 | `rounded-pill`                      |
| `fontFamily: theme.fontDisplay`      | `font-display`                      |
| `fontFamily: theme.fontBody`         | `font-body` (or default)            |

## Theme switching (Tweaks → real product)

The prototype's Tweaks panel (`accent`, `display`, `season`, `density`) becomes user-level preferences:
- Save to `users.preferences` JSONB column (add it to the schema if you want this).
- Apply on `<html>` via `<html data-accent={user.accent} data-display={user.display}>` in the root layout.
- Or, hardcode `data-accent="grass"` for v1 and skip the user-level switching until later.

For v1, **drop the season switcher** — the season is computed from the current date, not chosen.
