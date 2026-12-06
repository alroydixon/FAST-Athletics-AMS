import type { Metadata } from 'next';
import './globals.css';
import SuspensionGuard from '@/components/SuspensionGuard';

export const metadata: Metadata = {
  title: 'FAST Athletics AMS',
  description: 'Track & Field Performance, Wellness & Medical Athlete Management System',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white antialiased">
        <SuspensionGuard />
        {children}
      </body>
    </html>
  );
}
