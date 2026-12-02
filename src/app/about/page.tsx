import Link from 'next/link';
import PublicHeroIntro from '@/components/PublicHeroIntro';
import PublicLandingDetails from '@/components/PublicLandingDetails';
import { Activity, LogIn } from 'lucide-react';

export default function PublicLandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Top Navigation Bar */}
      <header className="border-b border-slate-800/80 bg-slate-950/90 sticky top-0 z-30 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
            <span className="font-bold text-sm sm:text-base tracking-tight">FAST Athletics AMS</span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <a href="#packages" className="hidden sm:inline text-slate-300 hover:text-white font-medium">
              School &amp; Club Packages
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition"
            >
              <LogIn className="w-3.5 h-3.5" /> Sign In / Create Account
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-8 pt-12 pb-10">
        <PublicHeroIntro />
      </section>

      {/* Value Strip, Founding Partner Packages & Demo CTA */}
      <PublicLandingDetails />
    </div>
  );
}
