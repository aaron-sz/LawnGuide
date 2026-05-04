# Routes

App Router file structure for Next.js 15.

```
app/
├── layout.tsx                  ← root layout: Clerk provider, fonts, base CSS
├── page.tsx                    ← Landing page (public)
├── (auth)/
│   ├── sign-in/[[...rest]]/page.tsx
│   └── sign-up/[[...rest]]/page.tsx
├── (app)/                      ← layout group — gated by Clerk middleware
│   ├── layout.tsx              ← signed-in shell: header, mobile bottom nav
│   ├── onboarding/page.tsx     ← multi-step form (zip, lawn size, HOC, frost)
│   ├── today/page.tsx          ← Dashboard (primary screen, post-login)
│   ├── calendar/page.tsx       ← Annual calendar with graphs
│   ├── products/page.tsx       ← Recommended products by category
│   ├── journal/page.tsx        ← Past tasks, notes, photos
│   ├── settings/page.tsx       ← Notifications, profile, billing
│   └── tasks/[id]/page.tsx     ← Task detail
└── api/
    ├── weather/route.ts        ← GET ?lat=&lng= → forecast + soil temp (cached)
    ├── geocode/route.ts        ← GET ?zip= → { lat, lng, city }
    └── tasks/
        ├── route.ts            ← GET (list for user), POST (mark complete)
        └── [id]/route.ts       ← GET, PATCH (note/photo)
```

## Public vs gated

| Route                | Public | Auth required |
|----------------------|--------|---------------|
| `/`                  | ✅      |               |
| `/sign-in`, `/sign-up` | ✅    |               |
| `/api/geocode`       | ✅      |               |
| `/api/weather`       | ✅      |               |
| `/onboarding`        |        | ✅             |
| `/today` (Dashboard) |        | ✅             |
| `/calendar`          |        | ✅             |
| `/products`          |        | ✅             |
| `/journal`           |        | ✅             |
| `/settings`          |        | ✅             |
| `/tasks/[id]`        |        | ✅             |
| `/api/tasks/*`       |        | ✅             |

`middleware.ts` uses Clerk's `clerkMiddleware()` and gates everything under `(app)` and `/api/tasks`.

## Onboarding gate

After sign-up, users land on `/onboarding`. Until they complete it, redirect any `(app)` request back to `/onboarding`. Implement in `app/(app)/layout.tsx`:

```ts
const user = await currentUser();
const lawn = await db.query.lawns.findFirst({ where: eq(lawns.userId, user.id) });
if (!lawn) redirect('/onboarding');
```
