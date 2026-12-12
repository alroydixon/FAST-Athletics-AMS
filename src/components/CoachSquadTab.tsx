'use client';

import { useState, useMemo } from 'react';
import { supabase } from '@/lib/supabase';
import SquadRosterTable from './SquadRosterTable';
import CoachAthleteModal from './CoachAthleteModal';
import AthletePassportModal from './AthletePassportModal';
import { UserPlus, Search, HeartPulse, Activity, Users } from 'lucide-react';

type ReadinessTier = 'green' | 'amber' | 'red' | 'unlogged';

export default function CoachSquadTab({
  coachId,
  coachProfile,
  discipline = 'sprints',
  athletes,
  races,
  sessions,
  tests,
  wellness,
  onSquadUpdated,
}: {
  coachId: string;
  coachProfile?: any;
  discipline?: string | null;
  athletes: any[];
  races: any[];
  sessions: any[];
  tests: any[];
  wellness: any[];
  onSquadUpdated: () => void;
}) {
  const [selectedAthlete, setSelectedAthlete] = useState<any>(null);
  const [passportAthlete, setPassportAthlete] = useState<any>(null);
  const [search, setSearch] = useState('');
  const [showHidden, setShowHidden] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [readinessFilter, setReadinessFilter] = useState<ReadinessTier | null>(null);

  const [adding, setAdding] = useState(false);
  const [capError, setCapError] = useState("");
  const isStandaloneCoach = Boolean(coachProfile && !coachProfile.program_manager_id && !coachProfile.license_key_used);
  const athleteCap = isStandaloneCoach ? (coachProfile?.is_pro ? (Number(coachProfile?.athlete_seat_limit) || (coachProfile?.subscription_tier === "coach_pro" ? 30 : coachProfile?.subscription_tier === "coach_squad" ? 15 : 5)) : 5) : null;
  const [newName, setNewName] = useState('');
  const [newGrade, setNewGrade] = useState('Grade 10');
  const [newAge, setNewAge] = useState('16');
  const [newGender, setNewGender] = useState('Boy');

  async function addPlaceholderAthlete(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    if (athleteCap !== null && activeAthletes.length >= athleteCap) {
      setCapError(`Roster limit reached (${activeAthletes.length}/${athleteCap} athletes). Add extra athlete seats or upgrade your Coach plan to expand your roster.`);
      return;
    }
    setCapError("");
    const { error: insErr } = await supabase.from('profiles').insert({
      full_name: newName.trim(),
      role: 'athlete',
      coach_id: coachId,
      coaching_discipline: discipline || 'sprints',
      grade: newGrade,
      age: parseInt(newAge) || null,
      gender: newGender,
    });
    if (insErr) { setCapError(insErr.message); return; }
    setNewName('');
    setAdding(false);
    onSquadUpdated();
  }

  async function toggleArchive(athlete: any, e: React.MouseEvent) {
    e.stopPropagation();
    await supabase.from('profiles').update({ is_archived: !athlete.is_archived }).eq('id', athlete.id);
    onSquadUpdated();
  }

  function copyAthleteInvite(athlete: any, e: React.MouseEvent) {
    e.stopPropagation();
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://teamfast.co.za';
    const url = `${origin}/?role=athlete&coach=${encodeURIComponent(coachId)}&athlete=${encodeURIComponent(athlete.id)}`;
    navigator.clipboard.writeText(url);
    setCopiedId(athlete.id);
    setTimeout(() => setCopiedId(null), 2500);
  }

  const activeAthletes = useMemo(() => athletes.filter((a) => !a.is_archived), [athletes]);
  const hiddenCount = useMemo(() => athletes.filter((a) => a.is_archived).length, [athletes]);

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
    setShowHidden(false);
    setReadinessFilter((prev) => (prev === tier ? null : tier));
  };

  const visibleAthletes = useMemo(() => {
    return athletes.filter((a) => {
      if (Boolean(a.is_archived) !== showHidden) return false;
      if (search.trim() && !a.full_name.toLowerCase().includes(search.trim().toLowerCase())) return false;
      if (!showHidden && readinessFilter) {
        const latest = wellness.find((w) => w.athlete_id === a.id);
        if (readinessFilter === 'unlogged') {
          return !latest?.composite_score;
        }
        if (!latest?.composite_score) return false;
        const s = Number(latest.composite_score);
        if (readinessFilter === 'green' && s < 40) return false;
        if (readinessFilter === 'amber' && (s < 30 || s >= 40)) return false;
        if (readinessFilter === 'red' && s >= 30) return false;
      }
      return true;
    });
  }, [athletes, showHidden, search, readinessFilter, wellness]);

  return (
    <div className="space-y-4">
      {!showHidden && (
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
                    title={`Filter squad by ${t.label}`}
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
                <Users className="w-3.5 h-3.5 text-sky-400" /> Active Squad
              </span>
              <strong className="text-2xl text-white font-mono block mt-1.5">{activeAthletes.length}</strong>
            </div>
            <span className="text-[11px] text-slate-400 mt-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
              {athleteCap !== null && (
                <span>
                  {`Seats: ${activeAthletes.length} / ${athleteCap} (${coachProfile?.is_pro ? (coachProfile?.subscription_tier === "coach_pro" ? "Pro" : coachProfile?.subscription_tier === "coach_squad" ? "Squad" : "Starter") : "Starter Trial"})`}
                </span>
              )}
              <button
                type="button"
                onClick={() => handleToggleTier("unlogged")}
                className={`font-semibold underline-offset-2 transition ${
                  readinessFilter === "unlogged"
                    ? "text-amber-300 underline"
                    : "text-slate-300 hover:text-amber-300 hover:underline"
                }`}
              >
                {readinessFilter === "unlogged"
                  ? `Showing ${activeAthletes.length - readinessSummary.checkedIn} awaiting check-in (Clear)`
                  : `${activeAthletes.length - readinessSummary.checkedIn} awaiting check-in`}
              </button>
            </div>
            </span>
          </div>
        </div>
      )}

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search athlete name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-white"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setShowHidden(!showHidden);
              setReadinessFilter(null);
            }}
            className={`px-3 py-1.5 rounded-lg font-semibold ${
              showHidden ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {showHidden ? 'Back to Active Squad' : `Hidden / Alumni (${hiddenCount})`}
          </button>
          {capError && <span className="text-rose-400 font-semibold">{capError}</span>}
          <button
            type="button"
            disabled={athleteCap !== null && activeAthletes.length >= athleteCap}
            title={athleteCap !== null && activeAthletes.length >= athleteCap ? `Limit of ${athleteCap} active athletes reached` : "Add Athlete"}
            onClick={() => setAdding(!adding)}
            className="flex items-center gap-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-3 py-1.5 rounded-lg"
          >
            <UserPlus className="w-3.5 h-3.5" /> + Add Athlete
          </button>
        </div>
      </div>

      {adding && (
        <form onSubmit={addPlaceholderAthlete} className="bg-slate-900 border border-emerald-500/40 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
          <input required type="text" placeholder="Full Name" value={newName} onChange={(e) => setNewName(e.target.value)} className="bg-slate-800 border border-slate-700 rounded-lg p-2" />
          <select value={newGrade} onChange={(e) => setNewGrade(e.target.value)} className="bg-slate-800 border border-slate-700 rounded-lg p-2">
            <option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option>
          </select>
          <input type="number" placeholder="Age" value={newAge} onChange={(e) => setNewAge(e.target.value)} className="bg-slate-800 border border-slate-700 rounded-lg p-2" />
          <select value={newGender} onChange={(e) => setNewGender(e.target.value)} className="bg-slate-800 border border-slate-700 rounded-lg p-2">
            <option value="Boy">Boy</option><option value="Girl">Girl</option>
          </select>
          <button type="submit" className="bg-emerald-500 text-slate-950 font-bold rounded-lg p-2">Save Athlete</button>
        </form>
      )}

      <SquadRosterTable
        athletes={visibleAthletes}
        races={races}
        sessions={sessions}
        tests={tests}
        wellness={wellness}
        discipline={discipline}
        showHidden={showHidden}
        copiedId={copiedId}
        onSelectAthlete={setSelectedAthlete}
        onOpenPassport={(a, e) => { e.stopPropagation(); setPassportAthlete(a); }}
        onCopyInvite={copyAthleteInvite}
        onToggleArchive={toggleArchive}
      />

      {selectedAthlete && (
        <CoachAthleteModal
          athlete={selectedAthlete}
          discipline={discipline}
          races={races.filter((r) => r.athlete_id === selectedAthlete.id)}
          tests={tests.filter((t) => t.athlete_id === selectedAthlete.id)}
          sessions={sessions.filter((s) => s.athlete_id === selectedAthlete.id)}
          wellness={wellness.filter((w) => w.athlete_id === selectedAthlete.id)}
          onAthleteUpdated={() => onSquadUpdated()}
          onClose={() => setSelectedAthlete(null)}
        />
      )}

      {passportAthlete && (
        <AthletePassportModal
          athlete={passportAthlete}
          discipline={discipline}
          races={races.filter((r) => r.athlete_id === passportAthlete.id)}
          tests={tests.filter((t) => t.athlete_id === passportAthlete.id)}
          sessions={sessions.filter((s) => s.athlete_id === passportAthlete.id)}
          wellness={wellness.filter((w) => w.athlete_id === passportAthlete.id)}
          onClose={() => setPassportAthlete(null)}
        />
      )}
    </div>
  );
}
