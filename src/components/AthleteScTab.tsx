'use client';

import { useState, useEffect, useMemo } from 'react';
import { supabase } from '@/lib/supabase';
import {
  ScGoal,
  SC_GOAL_META,
  prescribeWorkoutForAthlete,
} from '@/lib/scPrescriptionEngine';
import { Dumbbell, CheckCircle2, Flame, Clock } from 'lucide-react';

export default function AthleteScTab({
  profile,
  tests,
}: {
  profile: any;
  tests: any[];
}) {
  const [programs, setPrograms] = useState<any[]>([]);
  const [completions, setCompletions] = useState<any[]>([]);
  const [rpeByProg, setRpeByProg] = useState<Record<string, number>>({});
  const [noteByProg, setNoteByProg] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));

  useEffect(() => {
    loadAthleteSc();
  }, [profile?.id, selectedDate]);

  async function loadAthleteSc() {
    if (!profile?.id) return;
    setLoading(true);
    const [{ data: progs }, { data: comps }] = await Promise.all([
      supabase.from('sc_programs').select('*').eq('is_active', true).eq('session_date', selectedDate).order('created_at', { ascending: false }),
      supabase.from('sc_completions').select('*').eq('athlete_id', profile.id).order('completed_date', { ascending: false }),
    ]);
    setPrograms(progs || []);
    setCompletions(comps || []);
    setLoading(false);
  }

  const latestTest = useMemo(() => {
    if (!tests || tests.length === 0) return null;
    return [...tests].sort((a, b) => (b.test_date || '').localeCompare(a.test_date || ''))[0];
  }, [tests]);

  async function markCompleted(programId: string) {
    setSavingId(programId);
    const today = new Date().toISOString().slice(0, 10);
    await supabase.from('sc_completions').insert({
      program_id: programId,
      athlete_id: profile.id,
      completed_date: today,
      session_rpe: rpeByProg[programId] || 7,
      athlete_note: (noteByProg[programId] || '').trim() || null,
    });
    setSavingId(null);
    loadAthleteSc();
  }

  if (loading) {
    return <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-xs text-slate-400">Loading your individualized S&amp;C program...</div>;
  }

  const dateHeader = (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
      <div>
        <strong className="text-white block">Daily S&amp;C Session</strong>
        <span className="text-[11px] text-slate-400">Showing S&amp;C workouts scheduled for {selectedDate}</span>
      </div>
      <input
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
        className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
      />
    </div>
  );

  if (programs.length === 0) {
    return (
      <div className="space-y-4">
        {dateHeader}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-xs space-y-2">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Dumbbell className="w-4 h-4 text-emerald-400" /> Strength &amp; Conditioning
        </h2>
        <p className="text-slate-400">
          Your coach has not published an S&amp;C program yet. Make sure your latest Fitness &amp; Biomechanics Test is logged under <strong>Training &amp; Tests</strong> so your weights &amp; reps auto-calibrate as soon as a program is assigned!
        </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 text-xs">
      {dateHeader}
      {programs.map((prog) => {
        const goalKey = (prog.goal as ScGoal) || 'explosive_power';
        const meta = SC_GOAL_META[goalKey] || SC_GOAL_META.explosive_power;
        const plan = prescribeWorkoutForAthlete(profile, latestTest, goalKey, prog.exercises || []);
        const myLogs = completions.filter((c) => c.program_id === prog.id);
        const today = new Date().toISOString().slice(0, 10);
        const doneToday = myLogs.some((c) => c.completed_date === today);

        return (
          <div key={prog.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <Dumbbell className="w-4 h-4 text-emerald-400" /> {prog.title}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-[11px]">
                    {meta.label}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[11px]">{prog.phase_label}</span>
                </div>
                <p className="text-[11px] text-amber-300">{plan.basisSummary}</p>
                {prog.coach_notes && <p className="text-slate-300">Coach Cue: <strong>{prog.coach_notes}</strong></p>}
              </div>

              <span className="text-[11px] text-slate-400 font-semibold">
                Completed {myLogs.length} {myLogs.length === 1 ? 'time' : 'times'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {plan.prescribed.map((ex, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex items-center justify-between gap-3">
                  <div className="space-y-1">
                    <strong className="text-white text-sm block">{idx + 1}. {ex.name}</strong>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-300">
                      <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                        <Flame className="w-3 h-3" /> {ex.sets} sets × {ex.repsLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <Clock className="w-3 h-3" /> Rest {ex.restLabel}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400">{ex.tempoCue}</p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-mono font-extrabold text-sm">
                      {ex.loadKg !== null ? `${ex.loadKg} kg` : 'Bodyweight'}
                    </div>
                    <span className="text-[10px] text-slate-500 block mt-1">{ex.loadNote}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <label className="text-slate-400 flex items-center gap-1.5">
                  Session RPE (1–10):
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={rpeByProg[prog.id] ?? 7}
                    onChange={(e) => setRpeByProg((p) => ({ ...p, [prog.id]: Number(e.target.value) }))}
                    className="w-14 bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-white"
                  />
                </label>
                <input
                  type="text"
                  placeholder="Optional session feedback..."
                  value={noteByProg[prog.id] || ''}
                  onChange={(e) => setNoteByProg((p) => ({ ...p, [prog.id]: e.target.value }))}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-white w-56"
                />
              </div>

              <button
                type="button"
                disabled={savingId === prog.id}
                onClick={() => markCompleted(prog.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold transition ${
                  doneToday
                    ? 'bg-emerald-950 border border-emerald-600 text-emerald-300'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {savingId === prog.id ? 'Logging...' : doneToday ? 'Completed Today (Log Again)' : 'Log S&C Workout Complete'}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
