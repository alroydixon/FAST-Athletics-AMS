'use client';

import {
  Activity,
  Trophy,
  HeartPulse,
  Gauge,
  ShieldCheck,
  Users,
  Dumbbell,
  Zap,
  ArrowDown,
} from 'lucide-react';

export default function PublicHeroIntro() {
  return (
    <div className="space-y-6 text-left">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
        <Activity className="w-3.5 h-3.5" /> South Africa&apos;s All-in-One Track &amp; Field AMS
      </div>

      <div className="space-y-3">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          One Unified Performance, S&amp;C, Medical &amp; Scoring Hub for{' '}
          <span className="text-emerald-400">Athletics</span>.
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
          Built for primary schools (U7–U13), high schools (U14–U19), clubs, academies, and independent solo athletes. Replace scattered spreadsheets and WhatsApp threads with 2024–2027 ASA/SASA APE &amp; World Athletics scoring, auto-individualized S&amp;C programming, Force Lab biomechanics, and a 5-stage clinical Return-to-Play portal.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-emerald-400">
            <Users className="w-4 h-4" /> Multi-Role &amp; Solo Portals
          </div>
          <p className="text-slate-400">
            Program Manager rollup, Sprints, Distance, Jumps &amp; Throws Coach portals, Sports Medicine hub, and Squad or Independent Athlete dashboards.
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-amber-400">
            <Trophy className="w-4 h-4" /> 2024–2027 ASA/SASA &amp; WA Scoring
          </div>
          <p className="text-slate-400">
            Instant U7–U13 Primary, U14–U19 High School APE points, and World Athletics Senior points for Top-2 inter-schools team selection.
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-purple-400">
            <Dumbbell className="w-4 h-4" /> Auto-Individualized S&amp;C Builder
          </div>
          <p className="text-slate-400">
            Coaches set the block goal (Max Strength, Power, Speed-Strength, Endurance) and every athlete receives custom kg &amp; reps from their fitness tests.
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-sky-400">
            <Gauge className="w-4 h-4" /> Force Lab &amp; What-If Simulator
          </div>
          <p className="text-slate-400">
            Horizontal force (N/kg), mechanical power (W/kg), velocity (m/s), target split predictors, and Body-Mass &ldquo;What-If&rdquo; sprint modeling.
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-rose-400">
            <HeartPulse className="w-4 h-4" /> 5-Stage Return-to-Play &amp; Wellness
          </div>
          <p className="text-slate-400">
            Daily 60-second athlete readiness with anatomical soreness mapping, Session RPE load tracking, growth-spurt alerts, and physio clearance.
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-teal-400">
            <Zap className="w-4 h-4" /> Smart Relays &amp; Meet Day Hub
          </div>
          <p className="text-slate-400">
            Auto-ranks 4×100m, 4×400m, and Swedish/Medley relay teams with medical/wellness screening plus live athlete race-day warm-up countdowns.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-400">
        <span className="inline-flex items-center gap-1.5 text-emerald-300 font-semibold">
          <ShieldCheck className="w-4 h-4" /> 100% POPIA Compliant &amp; Role-Secured
        </span>
        <span>•</span>
        <span>Works on Any Phone, Tablet or Laptop</span>
        <a
          href="#packages"
          className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold ml-auto"
        >
          View School, Club &amp; Athlete Packages <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
