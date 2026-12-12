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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('fast-ams-theme')==='light')document.documentElement.classList.add('light-mode')}catch(e){}" }} />
      </head>
      <body className="bg-slate-950 text-white antialiased">
        <SuspensionGuard />
        {children}
      </body>
    </html>
  );
}
