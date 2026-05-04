'use client';

import { useTransition } from 'react';
import { Button } from '@/components/ui/Button';
import { markTaskDone, markTaskSkipped, reopenTask, saveNote } from './actions';

type Props = {
  taskId: string;
  status: 'pending' | 'done' | 'skipped';
  initialNote: string | null;
};

export function TaskActions({ taskId, status, initialNote }: Props) {
  const [pending, start] = useTransition();

  if (status === 'pending') {
    return (
      <div className="flex flex-wrap gap-3 mb-7">
        <Button
          variant="primary"
          size="lg"
          icon="check"
          onClick={() => start(() => markTaskDone(taskId))}
          disabled={pending}
        >
          Mark as done
        </Button>
        <Button
          size="lg"
          onClick={() => start(() => markTaskSkipped(taskId))}
          disabled={pending}
        >
          Skip this month
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3 mb-7">
      <span className="alm-chip alm-chip-accent">
        {status === 'done' ? '✓ Done' : 'Skipped'}
      </span>
      <Button size="md" onClick={() => start(() => reopenTask(taskId))} disabled={pending}>
        Reopen
      </Button>
    </div>
  );
}

export function NoteForm({ taskId, initialNote }: { taskId: string; initialNote: string | null }) {
  return (
    <form
      action={(fd) => saveNote(taskId, fd)}
      className="flex flex-col gap-3"
    >
      <textarea
        name="note"
        defaultValue={initialNote ?? ''}
        rows={4}
        placeholder="Add a note for next year — what worked, what didn't."
        className="w-full rounded-card bg-paper border border-line px-4 py-3 outline-none transition focus:border-transparent focus:ring-2 focus:ring-accent text-[14px] leading-[1.5]"
      />
      <div className="self-end">
        <Button type="submit" size="sm">
          Save note
        </Button>
      </div>
    </form>
  );
}
