'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { and, eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { userTasks } from '@/lib/schema';

async function ownTaskOrThrow(taskId: string) {
  const { userId } = await auth();
  if (!userId) throw new Error('unauthed');
  const row = await db.query.userTasks.findFirst({
    where: and(eq(userTasks.id, taskId), eq(userTasks.userId, userId)),
  });
  if (!row) throw new Error('not found');
  return { userId, row };
}

export async function markTaskDone(taskId: string) {
  await ownTaskOrThrow(taskId);
  await db
    .update(userTasks)
    .set({ status: 'done', completedAt: new Date() })
    .where(eq(userTasks.id, taskId));
  revalidatePath('/today');
  revalidatePath(`/tasks/${taskId}`);
}

export async function markTaskSkipped(taskId: string) {
  await ownTaskOrThrow(taskId);
  await db
    .update(userTasks)
    .set({ status: 'skipped', completedAt: new Date() })
    .where(eq(userTasks.id, taskId));
  revalidatePath('/today');
  revalidatePath(`/tasks/${taskId}`);
}

export async function reopenTask(taskId: string) {
  await ownTaskOrThrow(taskId);
  await db
    .update(userTasks)
    .set({ status: 'pending', completedAt: null })
    .where(eq(userTasks.id, taskId));
  revalidatePath('/today');
  revalidatePath(`/tasks/${taskId}`);
}

export async function saveNote(taskId: string, formData: FormData) {
  await ownTaskOrThrow(taskId);
  const note = String(formData.get('note') ?? '').trim();
  await db
    .update(userTasks)
    .set({ note: note || null })
    .where(eq(userTasks.id, taskId));
  revalidatePath(`/tasks/${taskId}`);
}

export async function navBack() {
  redirect('/today');
}
