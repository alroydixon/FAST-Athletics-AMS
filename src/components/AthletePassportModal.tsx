'use client';

import { useState, useMemo } from 'react';

import { resolveApeAgeBand } from '@/lib/apeScoring';
import { calculatePower, getReadinessStatus } from '@/lib/biomechanics';
import AthletePassportRecordsTable from './AthletePassportRecordsTable';
import AthletePassportProgressionSection from './AthletePassportProgressionSection';
import AthletePassportChronologicalLog from './AthletePassportChronologicalLog';
import { Printer, X, ShieldCheck, Award, Calendar } from 'lucide-react';

export default function AthletePassportModal({
  athlete,
  discipline = 'sprints',
  clubName = 'FAST Athletics Academy',
  races,
  tests,
  sessions,
  wellness,
  medical = [],
  onClose,
}: {
  athlete: any;
  discipline?: string | null;
  clubName?: string;
  races: any[];
  tests: any[];
  sessions: any[];
  wellness: any[];
  medical?: any[];
  onClose: () => void;
}) {
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  function applyPreset(mode: 'all' | 'year' | '12m' | '90d') {
    if (mode === 'all') { setDateFrom(''); setDateTo(''); return; }
    const now = new Date();
    const endStr = now.toISOString().slice(0, 10);
    if (mode === 'year') { setDateFrom(`${now.getFullYear()}-01-01`); setDateTo(endStr); return; }
    const start = new Date(now);
    start.setDate(now.getDate() - (mode === '12m' ? 365 : 90));
    setDateFrom(start.toISOString().slice(0, 10));
    setDateTo(endStr);
  }

  const inRange = (d?: string) => {
    const v = (d || '').slice(0, 10);
    return !v || ((!dateFrom || v >= dateFrom) && (!dateTo || v <= dateTo));
  };

  const filteredRaces = useMemo(() => races.filter((r) => inRange(r.race_date)), [races, dateFrom, dateTo]);
  const filteredTests = useMemo(() => tests.filter((t) => inRange(t.test_date)), [tests, dateFrom, dateTo]);
  const filteredSessions = useMemo(() => sessions.filter((x) => inRange(x.session_date)), [sessions, dateFrom, dateTo]);
  const filteredWellness = useMemo(() => wellness.filter((w) => inRange(w.log_date)), [wellness, dateFrom, dateTo]);
  const filteredMedical = useMemo(() => medical.filter((m) => inRange(m.incident_date)), [medical, dateFrom, dateTo]);

  const ageBand = resolveApeAgeBand(athlete.age, athlete.grade);
  const latestTest = filteredTests.at(-1);
  const power = latestTest
    ? calculatePower(Number(latestTest.body_weight_kg), latestTest.pushups_1min_reps || 0, latestTest.situps_1min_reps || 0, latestTest.squat_jumps_1min_reps || 0)
    : null;

  const recentWellness = filteredWellness.slice(0, 14);
  const avgReadiness =
    recentWellness.length > 0
      ? +(recentWellness.reduce((sum, w) => sum + Number(w.composite_score || 0), 0) / recentWellness.length).toFixed(1)
      : null;
  const readinessInfo = getReadinessStatus(avgReadiness ? Math.round(avgReadiness) : undefined);

  const totalVolume = filteredSessions.reduce(
    (sum, s) => sum + (s.training_runs || []).reduce((acc: number, r: any) => acc + Number(r.distance_m), 0),
    0
  );

  const activeInjuries = filteredMedical.filter((m) => !m.is_cleared);
  const generatedDate = new Date().toLocaleDateString("en-ZA", { day: "2-digit", month: "short", year: "numeric" });

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/85 print:bg-white print:static print:p-0 flex items-center justify-center p-4 overflow-y-auto">
      <div
        onClick={(e) => e.stopPropagation()}
        className="passport-print-root bg-slate-900 print:bg-white text-white print:text-slate-950 border border-slate-700 print:border-none rounded-2xl print:rounded-none max-w-3xl w-full p-6 print:p-0 space-y-5 text-xs shadow-2xl my-auto"
      >
        <div className="no-print flex justify-between items-center border-b border-slate-800 pb-3">
          <span className="font-bold text-sm text-emerald-400 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-400" /> Official Athlete Performance Passport
          </span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg">
              <Printer className="w-3.5 h-3.5" /> Print / Save PDF
            </button>
            <button type="button" onClick={onClose} className="p-1.5 rounded-lg bg-slate-800 text-slate-300">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="hidden print:flex items-center justify-between border-b-2 border-emerald-700 pb-3 mb-2">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-700 block">FAST Athletics AMS • Official Verification Record</span>
            <strong className="text-base font-extrabold text-slate-950">{clubName}</strong>
          </div>
          <div className="text-right text-[10px] text-slate-600">
            <div>Generated: <strong className="text-slate-900">{generatedDate}</strong></div>
            <div>Passport Ref: <strong className="font-mono text-slate-900">{athlete.id.slice(0, 8).toUpperCase()}</strong></div>
          </div>
        </div>

        <div className="bg-slate-950 print:bg-slate-50 border border-slate-800 print:border-slate-300 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-800 border-2 border-emerald-500 overflow-hidden flex items-center justify-center font-bold text-xl text-emerald-400 shrink-0">
              {athlete.avatar_url ? <img src={athlete.avatar_url} alt="" className="w-full h-full object-cover" /> : (athlete.full_name || 'AT').slice(0, 2).toUpperCase()}
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-400 print:text-emerald-700 block">
                {clubName} • Track &amp; Field Passport
              </span>
              <h2 className="text-xl font-extrabold text-white print:text-slate-950">{athlete.full_name}</h2>
              <p className="text-slate-400 print:text-slate-700 mt-0.5">
                {athlete.grade || 'School / Club'} • {athlete.age ? `${athlete.age} yrs (${ageBand})` : ageBand} • {athlete.gender || 'Boy'} •{' '}
                <span className="capitalize">{discipline || 'sprints'}</span>
              </p>
            </div>
          </div>

          <div className="text-right space-y-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 print:text-emerald-800 border border-emerald-500/40">
              <ShieldCheck className="w-3.5 h-3.5" /> {activeInjuries.length === 0 ? 'Medically Cleared' : `${activeInjuries.length} Active Rehab`}
            </span>
            <p className="text-[10px] text-slate-400 print:text-slate-600 font-mono">ID: {athlete.id.slice(0, 8).toUpperCase()}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="bg-slate-950 print:bg-slate-50 border border-slate-800 print:border-slate-300 rounded-xl p-3">
            <span className="text-[11px] text-slate-400 print:text-slate-600 block">Anaerobic Power</span>
            <strong className="text-base text-emerald-400 print:text-emerald-700 font-mono">{power ? `${power.totalW} W` : '—'}</strong>
            <span className="text-[10px] text-slate-400 block">{power ? `${power.totalWPerKg} W/kg` : 'No test'}</span>
          </div>
          <div className="bg-slate-950 print:bg-slate-50 border border-slate-800 print:border-slate-300 rounded-xl p-3">
            <span className="text-[11px] text-slate-400 print:text-slate-600 block">14-Day Readiness</span>
            <strong className="text-base text-white print:text-slate-950 font-mono">{avgReadiness !== null ? `${avgReadiness}/50` : '—'}</strong>
            <span className="text-[10px] text-slate-400 block">{readinessInfo.label.split('•').at(1) || 'No logs'}</span>
          </div>
          <div className="bg-slate-950 print:bg-slate-50 border border-slate-800 print:border-slate-300 rounded-xl p-3">
            <span className="text-[11px] text-slate-400 print:text-slate-600 block">Logged Volume</span>
            <strong className="text-base text-amber-300 print:text-amber-700 font-mono">{totalVolume}m</strong>
            <span className="text-[10px] text-slate-400 block">{filteredSessions.length} sessions</span>
          </div>
          <div className="bg-slate-950 print:bg-slate-50 border border-slate-800 print:border-slate-300 rounded-xl p-3">
            <span className="text-[11px] text-slate-400 print:text-slate-600 block">Competition Marks</span>
            <strong className="text-base text-sky-400 print:text-sky-700 font-mono">{filteredRaces.length}</strong>
            <span className="text-[10px] text-slate-400 block">All-time entries</span>
          </div>
        </div>

        {/* Selection Window Controls */}
        <div className="no-print bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-slate-400 font-semibold mr-1">Selection Window:</span>
            <button type="button" onClick={() => applyPreset('all')} className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-300 font-semibold">All-Time</button>
            <button type="button" onClick={() => applyPreset('year')} className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200">Current Season</button>
            <button type="button" onClick={() => applyPreset('12m')} className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200">Last 12m</button>
            <button type="button" onClick={() => applyPreset('90d')} className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200">Last 90d</button>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">From:</span>
            <input type="date" value={dateFrom} onChange={(ev) => setDateFrom(ev.target.value)} className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-white" />
            <span className="text-slate-400">To:</span>
            <input type="date" value={dateTo} onChange={(ev) => setDateTo(ev.target.value)} className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-white" />
          </div>
        </div>

        <AthletePassportProgressionSection athlete={athlete} discipline={discipline} races={filteredRaces} />

        <AthletePassportChronologicalLog athlete={athlete} discipline={discipline} races={filteredRaces} tests={filteredTests} wellness={filteredWellness} medical={filteredMedical} />

        <AthletePassportRecordsTable athlete={athlete} discipline={discipline} ageBand={ageBand} races={filteredRaces} />

        <div className="hidden print:flex items-center justify-between pt-4 mt-4 border-t border-slate-300 text-[10px] text-slate-600">
          <span>Verified via FAST Athletics AMS • 2024–2027 ASA / SASA APE &amp; World Athletics Scoring</span>
          <span>Coach / Director Signature: ___________________________</span>
        </div>
      </div>
    </div>
  );
}
