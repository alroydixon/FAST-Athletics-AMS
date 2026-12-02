'use client';

import { CheckCircle2 } from 'lucide-react';

export default function PublicLandingDetails() {
  return (
    <div id="packages" className="max-w-6xl mx-auto px-4 sm:px-8 pb-16 space-y-12 text-xs">
      {/* 3-Column Value Strip */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
            01 • All 4 Track &amp; Field Disciplines
          </span>
          <h3 className="text-base font-bold text-white">Built for Every Event Group</h3>
          <p className="text-slate-400 leading-relaxed">
            Tailored views for Sprints &amp; Hurdles, Middle &amp; Long Distance, Jumps, and Throws with automated tracking and historical imports.
          </p>
        </div>

        <div className="space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
            02 • Instant Team Selection
          </span>
          <h3 className="text-base font-bold text-white">ASA / SASA APE &amp; WA Points</h3>
          <p className="text-slate-400 leading-relaxed">
            Automates athlete rankings and point lookups across U14–U19 and Senior categories.
          </p>
        </div>

        <div className="space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400">
            03 • Closed-Loop Medical &amp; Load
          </span>
          <h3 className="text-base font-bold text-white">Protect Developing Athletes</h3>
          <p className="text-slate-400 leading-relaxed">
            Enables medical staff and coaches to coordinate return-to-play protocols and monitor wellness.
          </p>
        </div>
      </div>

      {/* Program Tiers & Footer */}
      <div className="space-y-5">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
            2026 / 2027 Program Tiers
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Tailored Solutions for Schools, Clubs &amp; Academies
          </h2>
        </div>
        <p className="text-center text-slate-400">
          Includes Starter Squad, Multi-Discipline Program, and High-Performance Centre tiers. For complete implementation details, review the component structure above.
        </p>
      </div>

      <footer className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-white">Ready to onboard your school or athletics club?</h3>
          <p className="text-slate-400">
            Book a 15-minute live walkthrough with the <strong className="text-slate-200">FAST Athletics AMS</strong> team.
          </p>
        </div>
        <a
          href="mailto:info@fastathletics.co.za?subject=FAST%20Athletics%20AMS%20Live%20Demo%20Request"
          className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition shrink-0"
        >
          Request a 15-Min Live Demo
        </a>
      </footer>
    </div>
  );
}
