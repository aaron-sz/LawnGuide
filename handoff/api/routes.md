# API contracts

All `/api/*` routes are server-side. Mutations should prefer **server actions** over REST routes when called from your own UI.

## Public routes (no auth)

### GET /api/weather
Query: `lat`, `lng`, `zip`
Returns: `{ soilTempF, airTempF, precipIn, weather, capturedAt }` — see `weather.md`.

### GET /api/geocode
Query: `zip`
Returns: `{ lat, lng, city }`

## Authed routes (Clerk middleware-gated)

### GET /api/tasks?month=&year=
Returns the current user's tasks for the given month, hydrated with the template:
```ts
type Resp = (UserTask & { template: TaskTemplate })[];
```

### POST /api/tasks/:id/complete
Marks a user task done. Body: `{ note?: string, photoUrl?: string }`
Returns: updated `UserTask`.

### POST /api/tasks/:id/skip
Marks a user task skipped. Body: `{ reason?: string }`

### PATCH /api/tasks/:id
Body: `{ note?, photoUrl? }` — partial update.

## Server actions (preferred for forms)

```ts
// app/(app)/onboarding/actions.ts
'use server';

export async function completeOnboarding(input: {
  zip: string;
  sizeSqft: number;
  hocInches: number;
  mowerType: 'rotary' | 'reel';
  grassType: GrassType;
}) {
  const { userId } = auth();
  if (!userId) throw new Error('unauthed');

  // Geocode the zip
  const geo = await geocode(input.zip);

  await db.insert(lawns).values({
    userId,
    zip: input.zip,
    city: geo.city,
    lat: geo.lat,
    lng: geo.lng,
    sizeSqft: input.sizeSqft,
    grassType: input.grassType,
    hocInches: input.hocInches,
    mowerType: input.mowerType,
  });

  // Materialize this month's tasks
  await materializeTasksForMonth(userId, currentMonth(), currentYear());

  redirect('/today');
}
```

## The "materialize" pattern

Tasks live in two tables: `task_templates` (the static schedule) and `user_tasks` (per-user instances). When a user opens the dashboard for a month they haven't seen yet, materialize:

```ts
async function materializeTasksForMonth(userId: string, month: number, year: number) {
  const lawn = await getLawn(userId);
  const templates = await db.query.taskTemplates.findMany({
    where: and(eq(t.grassType, lawn.grassType), eq(t.month, month)),
  });
  const rows = templates.map(t => ({
    userId, templateId: t.id, month, year, status: 'pending' as const,
  }));
  await db.insert(userTasks).values(rows).onConflictDoNothing();
}
```

This way: changing the template (improve a blurb, adjust a date) doesn't rewrite history; users keep their completion records.
