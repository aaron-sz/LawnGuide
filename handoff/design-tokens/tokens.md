# Design Tokens

The prototype encodes its design language as a `theme` object passed via React props. For Next.js, we hoist these into Tailwind config + CSS variables so they work at the framework level.

## Colors

### Accent (switchable)
Three accents are defined; default is **grass**. Switch by setting `data-accent="fairway"` (or `emerald`) on `<html>`.

| name     | accent  | soft    | deep    |
|----------|---------|---------|---------|
| grass    | #22a44a | #bfe9c9 | #157a36 |
| fairway  | #3eb655 | #cdeed1 | #1f7d36 |
| emerald  | #0a9956 | #b5e6cd | #06703f |

In Tailwind: `bg-accent`, `text-accent`, `bg-accent-soft`, `text-accent-deep`.

### Ink (text)
Apple-leaning grays. Use `text-ink` for body, `text-ink-muted` for secondary, `text-ink-faint` for labels.

| token         | value   |
|---------------|---------|
| ink           | #1d1d1f |
| ink-muted     | #515154 |
| ink-faint     | #86868b |

### Paper (surfaces)
| token         | value   | use                              |
|---------------|---------|----------------------------------|
| paper         | #ffffff | primary surface                  |
| paper-warm    | #f5f5f7 | alt tile, input field            |
| paper-dark    | #1d1d1f | dark tile (Apple-style rhythm)   |
| paper-dark2   | #272729 | dark tile alt                    |

### Lines
- `border-line` — 8% black, default hairline
- `border-line-strong` — 14% black, only when emphasized

### Category colors
Each task has a category. Used in `Chip` and the dot on `TaskCard`.

| category | color   |
|----------|---------|
| mow      | #22a44a |
| feed     | #a17c2c |
| weed     | #c4633a |
| water    | #3a7ca5 |
| observe  | #7a6f9b |
| plan     | #515154 |
| rest     | #86868b |

Use as `bg-cat-mow`, `text-cat-feed`, etc.

## Typography

Two font families:
- **Inter** — body always, and display by default
- **Cormorant Garamond** — display when `[data-display="serif"]`

Switch with `data-display="sans"` (default) or `data-display="serif"` on `<html>`.

### Scale
| class          | size | weight | tracking | use                          |
|----------------|------|--------|----------|------------------------------|
| `text-eyebrow` | 11px | 500    | +0.08em  | `RIGHT NOW`, `CONDITIONS`    |
| `text-micro`   | 12px | 400    | normal   | meta                         |
| `text-body`    | 15px | 400    | -0.01em  | body                         |
| `text-lead`    | 18px | 400    | -0.015em | intro paragraphs             |
| `text-h3`      | 24px | 600    | -0.02em  | card titles                  |
| `text-h2`      | 36px | 600    | -0.025em | section heads                |
| `text-h1`      | 64px | 700    | -0.03em  | page heros                   |
| `text-display` | 96px | 700    | -0.035em | landing hero                 |

## Radii
- `rounded-card` — 18px (cards, panels)
- `rounded-tile` — 24px (large dark tiles, hero blocks)
- `rounded-pill` — 9999px (buttons, chips, inputs)

## Shadows (used sparingly — Apple-style means few shadows)
- `shadow-card` — 1px subtle
- `shadow-pop`  — 8px 24px, only for floating menus

## Seasonal backgrounds
Apply on the body or top-level wrapper based on current month. The CSS class names match Tailwind's `bg-season-{spring|summer|fall|winter}`. You can also drive this from server code by setting `style={{ backgroundImage: themeGradient(season) }}`.

## Motion
- All transitions: 140ms ease (default Tailwind `transition`)
- Press-down: `active:scale-[0.96]` on buttons
- Hover-bright: `hover:brightness-110` on primary buttons
- `animate-fade-in` for entry animations on dashboard load
