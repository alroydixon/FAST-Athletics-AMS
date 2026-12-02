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
            Tailored views for Sprints &amp; Hurdles, Middle &amp; Long Distance, Jumps, and Throws—with automatic PB &amp; Season Best tracking and 1-click CSV / Google Sheets historical import.
          </p>
        </div>

        <div className="space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
            02 • Instant Team Selection
          </span>
          <h3 className="text-base font-bold text-white">ASA / SASA APE &amp; WA Points</h3>
          <p className="text-slate-400 leading-relaxed">
            Eliminate manual spreadsheet lookups before league and inter-schools meets. Ranks athletes automatically by combined top-2 event APE points across Primary (U7–U13), High School (U14–U19), and Senior categories.
          </p>
        </div>

        <div className="space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400">
            03 • Closed-Loop Medical &amp; Load
          </span>
          <h3 className="text-base font-bold text-white">Protect Developing Athletes</h3>
          <p className="text-slate-400 leading-relaxed">
            Sports Physicians, Physiotherapists, Biokineticists, and Coaches share a live 5-stage Return-to-Play protocol, daily wellness alerts, and adolescent growth-spurt monitoring.
          </p>
        </div>
      </div>

      {/* 2026 / 2027 Program Tiers (No Pricing Figures) */}
      <div className="space-y-5">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
            2026 / 2027 Program Tiers
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Tailored Solutions for Schools, Clubs &amp; Academies
          </h2>
          <p className="text-slate-400">
            Live within 48 hours including full historical CSV/Excel result migration and staff walkthrough.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-semibold text-[11px]">
                Starter Squad
              </span>
              <h3 className="text-lg font-bold text-white pt-1">Single-Discipline Club or Squad</h3>
              <p className="text-slate-400">
                Ideal for specialized sprint, distance, jumps, or throws squads up to 30 athletes.
              </p>
              <ul className="space-y-1.5 pt-2 text-slate-300">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> 1 Head Coach + 1 Assistant Coach
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Athlete Portals &amp; Daily Wellness Check-Ins
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> ASA/SASA APE Leaderboard &amp; Force Lab
                </li>
              </ul>
            </div>
            <div className="pt-3 border-t border-slate-800 text-[11px] text-emerald-300 font-semibold">
              48-Hour Guided Squad Setup Included
            </div>
          </div>

          <div className="bg-slate-900 border-2 border-emerald-500 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-xl">
            <div className="space-y-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[11px]">
                School / Club Pro • Most Popular
              </span>
              <h3 className="text-lg font-bold text-white pt-1">Multi-Discipline Athletics Program</h3>
              <p className="text-slate-400">
                Built for primary schools, high schools, and multi-event athletics clubs (31–120 athletes).
              </p>
              <ul className="space-y-1.5 pt-2 text-slate-300">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Director of Sport (Program Manager) Portal
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Up to 5 Discipline Coaches + 2 Medical Staff
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Full Historical CSV/Excel Results Migration
                </li>
              </ul>
            </div>
            <div className="pt-3 border-t border-slate-800 text-[11px] text-emerald-300 font-semibold">
              Complete School &amp; Club Onboarding Included
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold text-[11px]">
                Academy / University
              </span>
              <h3 className="text-lg font-bold text-white pt-1">High-Performance Centre</h3>
              <p className="text-slate-400">
                Designed for large schools, universities, and provincial academies (120+ athletes).
              </p>
              <ul className="space-y-1.5 pt-2 text-slate-300">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Unlimited Coaches &amp; Full Sports Medicine Team
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Custom School Crest &amp; White-Label Branding
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Dedicated Priority Onboarding &amp; Support
                </li>
              </ul>
            </div>
            <div className="pt-3 border-t border-slate-800 text-[11px] text-amber-300 font-semibold">
              Custom Enterprise Deployment &amp; Support
            </div>
          </div>
        </div>
      </div>

      {/* Footer / Demo CTA */}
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
