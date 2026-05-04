import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { ensureDbUser } from '@/lib/queries';

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();
  if (!userId) redirect('/sign-in');
  await ensureDbUser();
  return <>{children}</>;
}
