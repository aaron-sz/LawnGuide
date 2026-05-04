import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { and, eq } from 'drizzle-orm';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { products, taskTemplates, userTasks } from '@/lib/schema';
import { AppHeader } from '@/components/layout/AppHeader';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Icon, type IconName } from '@/components/ui/Icon';
import { CAT_META, type TaskCategory } from '@/lib/types';
import { getCurrentUserLawn } from '@/lib/queries';
import { TaskActions, NoteForm } from './task-actions';

export const dynamic = 'force-dynamic';

const HOW_STEPS = [
  'Check the forecast — no rain for 24 hours after application.',
  'Calibrate your spreader to the rate on the bag.',
  'Walk in long, even rows. Cross-pattern at half rate.',
  'Water in within an hour to activate.',
  'Log it in your journal so you remember next year.',
];

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { userId } = await auth();
  if (!userId) redirect('/sign-in');

  const lawn = await getCurrentUserLawn();
  if (!lawn) redirect('/onboarding');

  const row = await db
    .select({
      task: userTasks,
      template: taskTemplates,
    })
    .from(userTasks)
    .innerJoin(taskTemplates, eq(userTasks.templateId, taskTemplates.id))
    .where(and(eq(userTasks.id, id), eq(userTasks.userId, userId)))
    .limit(1);

  if (row.length === 0) notFound();
  const { task, template } = row[0];

  const product = template.productKey
    ? await db.query.products.findFirst({ where: eq(products.key, template.productKey) })
    : null;

  const cat = CAT_META[template.category as TaskCategory];

  return (
    <div className="min-h-screen bg-season-summer">
      <AppHeader active="today" city={lawn.city} zip={lawn.zip} />

      <main className="max-w-[720px] mx-auto px-7 py-9 pb-20 md:pb-9">
        <Link
          href="/today"
          className="inline-flex items-center gap-1.5 text-[13px] text-ink-muted no-underline mb-6 hover:text-ink"
        >
          <Icon name="arrowLeft" size={14} /> Back to today
        </Link>

        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          <div
            className="w-9 h-9 rounded-[10px] flex items-center justify-center"
            style={{ background: `${cat.color}18`, color: cat.color }}
          >
            <Icon name={(template.icon ?? 'leaf') as IconName} size={18} />
          </div>
          <Chip
            style={{
              color: cat.color,
              borderColor: `${cat.color}33`,
              background: `${cat.color}10`,
            }}
          >
            {cat.label}
          </Chip>
          {template.urgency === 'high' ? <Chip accent>Time-sensitive</Chip> : null}
        </div>

        <h1 className="font-display text-[44px] md:text-[52px] font-semibold tracking-[-0.025em] leading-[1.05] m-0">
          {template.title}
        </h1>

        <p className="font-display text-[20px] md:text-[22px] text-ink-muted leading-[1.4] mt-4 mb-8 text-pretty">
          {template.blurb}
        </p>

        <TaskActions taskId={task.id} status={task.status as never} initialNote={task.note} />

        {template.why ? (
          <Card padding={24} className="mb-6">
            <div className="alm-eyebrow mb-2">Why this matters</div>
            <div className="text-[16px] leading-[1.6] text-ink">{template.why}</div>
          </Card>
        ) : null}

        <Card padding={24} className="mb-6">
          <div className="alm-eyebrow mb-4">How to do it</div>
          <ol className="m-0 p-0 list-none">
            {HOW_STEPS.map((step, i) => (
              <li
                key={i}
                className={`flex gap-3.5 py-3 ${i < HOW_STEPS.length - 1 ? 'border-b border-line' : ''}`}
              >
                <div className="w-6 h-6 rounded-full bg-accent text-white flex-shrink-0 flex items-center justify-center font-display text-[13px] font-medium">
                  {i + 1}
                </div>
                <div className="text-[15px] leading-[1.5] pt-0.5">{step}</div>
              </li>
            ))}
          </ol>
        </Card>

        {product ? (
          <Card padding={24} className="mb-6">
            <div className="alm-eyebrow mb-3.5">Recommended product</div>
            <div className="flex gap-4 items-center">
              <div
                className="w-20 h-[100px] rounded-lg flex items-end justify-center p-2 text-white font-display text-[11px] text-center"
                style={{
                  background: `linear-gradient(160deg, ${cat.color}, ${cat.color}aa)`,
                }}
              >
                {product.brand ?? ''}
              </div>
              <div className="flex-1">
                <div className="font-display text-[22px] font-normal">{product.name}</div>
                <div className="text-[13px] text-ink-muted mb-2">
                  {product.kind} · {product.price}
                </div>
                <div className="text-[14px] text-ink leading-[1.5]">{product.blurb}</div>
              </div>
            </div>
          </Card>
        ) : null}

        <Card padding={24}>
          <div className="alm-eyebrow mb-4">Your note</div>
          <NoteForm taskId={task.id} initialNote={task.note} />
        </Card>
      </main>

      <MobileBottomNav active="today" />
    </div>
  );
}
