import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import './globals.css';

export const metadata: Metadata = {
  title: 'Almanac · a quiet companion for your lawn',
  description:
    'A year-round Bermuda schedule, tuned to your zip code, your soil, your mower.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider>
      <html lang="en" data-accent="grass" data-display="sans">
        <body className="bg-paper text-ink antialiased">{children}</body>
      </html>
    </ClerkProvider>
  );
}
