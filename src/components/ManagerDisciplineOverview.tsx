'use client';

import { useState, useMemo } from 'react';
import ManagerAthletesResultsTable from './ManagerAthletesResultsTable';
import CoachApeScoreTab from './CoachApeScoreTab';
import CoachRecordsTab from './CoachRecordsTab';
import ManagerMedicalTab from './ManagerMedicalTab';
import ManagerAthleteReadOnlyModal from './ManagerAthleteReadOnlyModal';
import { HeartPulse, Users, Award, Trophy, Stethoscope, Activity } from 'lucide-react';

type ReadinessTier = 'green' | 'amber' | 'red';

export default function ManagerDisciplineOverview({
  managerName,
  discipline,
  coaches,
  athletes,
  races,
  wellness,
  medical,
  dateFrom = '',
  dateTo = '',
  onRefresh,
}: {
  managerName: string;
  discipline: string;
  coaches: any[];
  athletes: any[];
  races: any[];
  wellness: any[];
  medical: any[];
  dateFrom?: string;
  dateTo?: string;
  onRefresh: () => void;
}) {
  const [subTab, setSubTab] = useState<'athletes' | 'ape' | 'records' | 'medical'>('athletes');
  const [inspectAthlete, setInspectAthlete] = useState<any>(null);
  const [readinessFilter, setReadinessFilter] = useState<ReadinessTier | null>(null);

  const activeAthletes = useMemo(() => athletes.filter((a) => !a.is_archived), [athletes]);

  const readinessSummary = useMemo(() => {
    const scores: number[] = [];
    let green = 0, amber = 0, red = 0;

    activeAthletes.forEach((a) => {
      const latest = wellness.find((w) => w.athlete_id === a.id);
      if (latest?.composite_score) {
        const s = Number(latest.composite_score);
        scores.push(s);
        if (s >= 40) green++;
        else if (s >= 30) amber++;
        else red++;
      }
    });

    const avg = scores.length > 0 ? +(scores.reduce((acc, v) => acc + v, 0) / scores.length).toFixed(1) : null;
    return { avg, checkedIn: scores.length, green, amber, red };
  }, [activeAthletes, wellness]);

  const displayedAthletes = useMemo(() => {
    if (!readinessFilter) return activeAthletes;
    return activeAthletes.filter((a) => {
      const latest = wellness.find((w) => w.athlete_id === a.id);
      if (!latest?.composite_score) return false;
      const s = Number(latest.composite_score);
      if (readinessFilter === 'green') return s >= 40;
      if (readinessFilter === 'amber') return s >= 30 && s < 40;
      return s < 30;
    });
  }, [activeAthletes, wellness, readinessFilter]);

  const activeInjuryCount = useMemo(() => medical.filter((m) => !m.is_cleared).length, [medical]);

  const breakdownTiers: {
    key: ReadinessTier;
    label: string;
    count: number;
    barClass: string;
    pillClass: string;
    activeRing: string;
  }[] = [
    {
      key: 'green',
      label: 'Ready',
      count: readinessSummary.green,
      barClass: 'bg-emerald-500',
      pillClass: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/15',
      activeRing: 'ring-1 ring-emerald-400 bg-emerald-500/20',
    },
    {
      key: 'amber',
      label: 'Caution',
      count: readinessSummary.amber,
      barClass: 'bg-amber-400',
      pillClass: 'bg-amber-400/10 border-amber-400/20 text-amber-300 hover:bg-amber-400/15',
      activeRing: 'ring-1 ring-amber-300 bg-amber-400/20',
    },
    {
      key: 'red',
      label: 'Fatigue',
      count: readinessSummary.red,
      barClass: 'bg-rose-500',
      pillClass: 'bg-rose-500/10 border-rose-500/20 text-rose-400 hover:bg-rose-500/15',
      activeRing: 'ring-1 ring-rose-400 bg-rose-500/20',
    },
  ];

  const handleToggleTier = (tier: ReadinessTier) => {
    setReadinessFilter((prev) => (prev === tier ? null : tier));
    setSubTab('athletes');
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between">
          <div>
            <span className="text-slate-400 flex items-center gap-1 font-semibold">
              <HeartPulse className="w-3.5 h-3.5 text-emerald-400" /> Collective Readiness
            </span>
            <strong className="text-2xl text-emerald-400 font-mono block mt-1.5">
              {readinessSummary.avg !== null ? `${readinessSummary.avg}/50` : '—'}
            </strong>
          </div>
          <span className="text-[11px] text-slate-400 mt-2">{readinessSummary.checkedIn} active check-ins</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 flex items-center gap-1 font-semibold">
              <Activity className="w-3.5 h-3.5 text-amber-400" /> Readiness Breakdown
            </span>
            {readinessFilter ? (
              <button
                type="button"
                onClick={() => setReadinessFilter(null)}
                className="text-[10px] text-slate-300 hover:text-white underline"
              >
                Clear filter
              </button>
            ) : (
              <span className="text-[10px] text-slate-500 font-mono">{readinessSummary.checkedIn} Logged</span>
            )}
          </div>

          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden flex gap-0.5 my-2.5">
            {readinessSummary.checkedIn > 0 &&
              breakdownTiers.map(
                (t) =>
                  t.count > 0 && (
                    <div
                      key={t.key}
                      style={{ width: `${(t.count / readinessSummary.checkedIn) * 100}%` }}
                      className={`${t.barClass} h-full transition-all duration-300`}
                    />
                  )
              )}
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {breakdownTiers.map((t) => {
              const pct =
                readinessSummary.checkedIn > 0
                  ? Math.round((t.count / readinessSummary.checkedIn) * 100)
                  : 0;
              const isSelected = readinessFilter === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => handleToggleTier(t.key)}
                  title={`Filter table by ${t.label}`}
                  className={`px-2 py-1.5 rounded-lg border text-left transition ${t.pillClass} ${
                    isSelected ? t.activeRing : ''
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-1">
                    <span className="text-sm font-bold font-mono">{t.count}</span>
                    <span className="text-[10px] opacity-75 font-mono">{pct}%</span>
                  </div>
                  <span className="text-[10px] opacity-85 block truncate">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between">
          <div>
            <span className="text-slate-400 flex items-center gap-1 font-semibold">
              <Users className="w-3.5 h-3.5 text-sky-400" /> Discipline Roster
            </span>
            <strong className="text-2xl text-white font-mono block mt-1.5">{activeAthletes.length}</strong>
          </div>
          <span className="text-[11px] text-slate-400 mt-2">
            {coaches.length} Coach{coaches.length === 1 ? '' : 'es'} • {activeInjuryCount} Injured
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs">
        <button
          type="button"
          onClick={() => setSubTab('athletes')}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-lg font-bold transition ${
            subTab === 'athletes' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Users className="w-3.5 h-3.5" /> Athletes &amp; Results
          {readinessFilter && <span className="text-[10px] font-mono">({displayedAthletes.length})</span>}
        </button>

        <button
          type="button"
          onClick={() => setSubTab('ape')}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-lg font-bold transition ${
            subTab === 'ape' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Award className="w-3.5 h-3.5" /> APE Score Leaderboard
        </button>

        <button
          type="button"
          onClick={() => setSubTab('records')}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-lg font-bold transition ${
            subTab === 'records' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Trophy className="w-3.5 h-3.5" /> Event Records
        </button>

        <button
          type="button"
          onClick={() => setSubTab('medical')}
          className={`flex items-center justify-center gap-1.5 py-2 rounded-lg font-bold transition ${
            subTab === 'medical' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Stethoscope className="w-3.5 h-3.5" /> Medical ({activeInjuryCount})
        </button>
      </div>

      {subTab === 'athletes' && (
        <ManagerAthletesResultsTable
          discipline={discipline}
          coaches={coaches}
          activeAthletes={displayedAthletes}
          races={races}
          wellness={wellness}
          onInspectAthlete={setInspectAthlete}
        />
      )}

      {subTab === 'ape' && (
        <CoachApeScoreTab
          athletes={activeAthletes}
          races={races}
          discipline={discipline}
          dateFrom={dateFrom}
          dateTo={dateTo}
        />
      )}

      {subTab === 'records' && (
        <CoachRecordsTab
          athletes={activeAthletes}
          races={races}
          discipline={discipline}
        />
      )}

      {subTab === 'medical' && (
        <ManagerMedicalTab
          managerName={managerName}
          coaches={coaches}
          athletes={activeAthletes}
          medical={medical}
          onSaved={onRefresh}
        />
      )}

      {inspectAthlete && (
        <ManagerAthleteReadOnlyModal
          athlete={inspectAthlete}
          discipline={discipline}
          clubName={managerName}
          races={races.filter((r) => r.athlete_id === inspectAthlete.id)}
          wellness={wellness.filter((w) => w.athlete_id === inspectAthlete.id)}
          medical={medical.filter((m) => m.athlete_id === inspectAthlete.id)}
          onClose={() => setInspectAthlete(null)}
        />
      )}
    </div>
  );
}
