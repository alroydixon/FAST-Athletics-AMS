'use client';

import Link from 'next/link';
import { Crown, Sparkles, Mail, MessageCircle } from 'lucide-react';

export default function PublicSoloAndDemoSection() {
  const demoMailto = `mailto:info@teamfast.co.za?subject=${encodeURIComponent(
    'FAST Athletics AMS — 15-Min Live Demo Request'
  )}&body=${encodeURIComponent(
    'Hi Team FAST,\n\nWe would like to book a 15-minute live walkthrough of FAST Athletics AMS for our school / club / academy.\n\nSchool / Club Name:\nContact Name & Role:\nApprox. Number of Athletes:\nPreferred Day / Time:\n\nThanks!'
  )}`;

  return (
    <>
      <div className="bg-slate-900 border border-sky-500/40 rounded-2xl p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/40 text-sky-300 font-bold text-[11px]">
              <Sparkles className="w-3 h-3" /> Independent Solo Athletes
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 font-extrabold text-[10px]">
              <Crown className="w-3 h-3" /> PRO OPTION • R99/MO (OR R990/YR)
            </span>
          </div>
          <h3 className="text-lg font-bold text-white">
            Coach Not on FAST Athletics AMS Yet? Train &amp; Track Solo.
          </h3>
          <p className="text-slate-300 leading-relaxed">
            Start with a <strong>14-day full-access free trial</strong> of Race &amp; APE/WA Scoring, Training Logs, Fitness Tests, and Meet Day Countdowns (plus permanent free Daily Wellness check-ins), or upgrade anytime to <strong>Pro Independent Athlete (R99/mo or R990/yr)</strong> for a 100% ad-free experience, <strong>Force Lab Biomechanics</strong>, and the <strong>Body-Mass &ldquo;What-If&rdquo; Sprint Simulator</strong>.
          </p>
        </div>

        <Link
          href="/"
          className="px-5 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs shrink-0 transition"
        >
          Start Free 14-Day Athlete Trial →
        </Link>
      </div>

      <div className="bg-gradient-to-r from-slate-900 via-emerald-950/30 to-slate-900 border border-emerald-500/30 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-bold text-white">
            School & Club Program Manager — Custom Pricing
          </h3>
          <p className="text-slate-300">
            Multi-discipline oversight across Sprints, Distance, Jumps & Throws with full Medical Hub, Assistant Coaches, and custom roster capacity. Book a 15-minute live walkthrough with the <strong>FAST Athletics AMS</strong> team.
          </p>
        </div>

        <a
          href={demoMailto}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition shrink-0"
        >
          <Mail className="w-4 h-4" /> Request a 15-Min Live Demo
        </a>
      </div>
      <footer className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
        <span>© 2026 First At Sports Training cc trading as FAST Athletics AMS • Cape Town, South Africa</span>
        <Link href="/paia" className="text-emerald-400 hover:text-emerald-300 font-semibold underline">
          PAIA Section 51 &amp; POPIA Manual
        </Link>
      </footer>
    </>
  );
}
