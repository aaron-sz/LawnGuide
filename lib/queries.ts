import 'server-only';
import { auth, currentUser } from '@clerk/nextjs/server';
import { db } from './db';
import { users, lawns, taskTemplates, userTasks } from './schema';
import { and, eq } from 'drizzle-orm';

export async function ensureDbUser() {
  const { userId } = await auth();
  if (!userId) return null;

  const existing = await db.query.users.findFirst({ where: eq(users.id, userId) });
  if (existing) return existing;

  const u = await currentUser();
  const email =
    u?.emailAddresses?.[0]?.emailAddress ??
    `${userId}@unknown.invalid`;
  const displayName =
    u?.firstName ??
    u?.username ??
    (email ? email.split('@')[0] : null);

  await db.insert(users).values({ id: userId, email, displayName }).onConflictDoNothing();
  return (await db.query.users.findFirst({ where: eq(users.id, userId) })) ?? null;
}

export async function getCurrentUserLawn() {
  const { userId } = await auth();
  if (!userId) return null;
  return db.query.lawns.findFirst({ where: eq(lawns.userId, userId) });
}

export async function materializeTasksForMonth(
  userId: string,
  monthIdx: number,
  year: number
) {
  const month = monthIdx + 1; // DB stores 1-12
  const templates = await db
    .select()
    .from(taskTemplates)
    .where(and(eq(taskTemplates.grassType, 'bermuda'), eq(taskTemplates.month, month)));

  if (templates.length === 0) return;

  await db
    .insert(userTasks)
    .values(
      templates.map((t) => ({
        userId,
        templateId: t.id,
        month,
        year,
        status: 'pending' as const,
      }))
    )
    .onConflictDoNothing();
}

export async function getTasksForMonth(userId: string, monthIdx: number, year: number) {
  const month = monthIdx + 1;
  const rows = await db
    .select({
      task: userTasks,
      template: taskTemplates,
    })
    .from(userTasks)
    .innerJoin(taskTemplates, eq(userTasks.templateId, taskTemplates.id))
    .where(
      and(
        eq(userTasks.userId, userId),
        eq(userTasks.month, month),
        eq(userTasks.year, year)
      )
    );
  return rows;
}
