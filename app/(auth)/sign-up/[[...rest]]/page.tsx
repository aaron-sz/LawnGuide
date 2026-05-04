import { SignUp } from '@clerk/nextjs';
import Link from 'next/link';
import { AlmanacMark } from '@/components/brand/AlmanacMark';

export default function Page() {
  return (
    <main className="min-h-screen bg-season-summer flex flex-col items-center justify-center px-6 py-10">
      <Link href="/" className="mb-10">
        <AlmanacMark size={32} />
      </Link>
      <SignUp appearance={{ elements: { card: 'bg-paper border border-line shadow-card' } }} />
    </main>
  );
}
