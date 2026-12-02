'use client';

import {
  Activity,
  Trophy,
  HeartPulse,
  Gauge,
  ShieldCheck,
  Users,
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
          One Unified Performance, Medical &amp; Scoring Hub for{' '}
          <span className="text-emerald-400">Athletics</span>.
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
          Built for high schools, clubs, and high-performance academies. Replace scattered Excel sheets and WhatsApp threads with live readiness check-ins, 2024–2027 ASA/SASA APE &amp; World Athletics scoring, Force Lab biomechanics, and a 5-stage clinical Return-to-Play portal.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-emerald-400">
            <Users className="w-4 h-4" /> 4 Dedicated Role Portals
          </div>
          <p className="text-slate-400">
            Program Manager rollup plus Sprints, Middle/Long Distance, Jumps, Throws, Athlete, and Medical dashboards.
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-amber-400">
            <Trophy className="w-4 h-4" /> ASA APE &amp; WA Senior Scoring
          </div>
          <p className="text-slate-400">
            Instant U14–U19 South African APE points and World Athletics Senior points for Top 10 &amp; Inter-Schools selection.
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-rose-400">
            <HeartPulse className="w-4 h-4" /> 5-Stage Return-to-Play
          </div>
          <p className="text-slate-400">
            Daily 60-second athlete readiness, Session RPE load tracking, and multi-practitioner injury rehab clearance.
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-sky-400">
            <Gauge className="w-4 h-4" /> Force Lab &amp; Predictors
          </div>
          <p className="text-slate-400">
            Horizontal force (N/kg), mechanical power (W/kg), velocity (m/s), target-time predictors, and growth alerts.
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
          View School &amp; Club Packages <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
