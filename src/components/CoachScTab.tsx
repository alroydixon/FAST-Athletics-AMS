'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import {
  ScGoal,
  ScExerciseTemplate,
  SC_GOAL_META,
  DEFAULT_SC_EXERCISES,
} from '@/lib/scPrescriptionEngine';
import CoachScPreviewAndHistory from './CoachScPreviewAndHistory';
import { Dumbbell, Plus, Trash2 } from 'lucide-react';

export default function CoachScTab({
  coachId,
  athletes,
}: {
  coachId: string;
  athletes: any[];
}) {
  const visibleAthletes = athletes.filter((a) => !a.is_hidden && !a.hidden && !a.is_archived && !a.is_suspended);
  const [sessionDate, setSessionDate] = useState(new Date().toISOString().slice(0, 10));
  const [title, setTitle] = useState('Track Power & Acceleration Block');
  const [goal, setGoal] = useState<ScGoal>('explosive_power');
  const [phaseLabel, setPhaseLabel] = useState('Pre-Competition');
  const [coachNotes, setCoachNotes] = useState('');
  const [exercises, setExercises] = useState<ScExerciseTemplate[]>(DEFAULT_SC_EXERCISES);
  const [newExName, setNewExName] = useState('');
  const [newExRatio, setNewExRatio] = useState('0.8');
  const [newExBw, setNewExBw] = useState(false);

  const [testsByAthlete, setTestsByAthlete] = useState<Record<string, any>>({});
  const [programs, setPrograms] = useState<any[]>([]);
  const [completions, setCompletions] = useState<any[]>([]);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [assignAll, setAssignAll] = useState(true);
  const [selectedAthleteIds, setSelectedAthleteIds] = useState<string[]>([]);

  useEffect(() => {
    loadScData();
  }, [coachId, athletes.length]);

  async function loadScData() {
    if (!coachId) return;
    const ids = athletes.map((a) => a.id);

    const [{ data: progs }, { data: tests }, { data: comps }] = await Promise.all([
      supabase.from('sc_programs').select('*').eq('coach_id', coachId).order('created_at', { ascending: false }),
      ids.length
        ? supabase.from('fitness_tests').select('*').in('athlete_id', ids).order('test_date', { ascending: false })
        : Promise.resolve({ data: [] }),
      ids.length
        ? supabase.from('sc_completions').select('*').in('athlete_id', ids).order('completed_date', { ascending: false })
        : Promise.resolve({ data: [] }),
    ]);

    setPrograms(progs || []);
    setCompletions(comps || []);

    const latestMap: Record<string, any> = {};
    (tests || []).forEach((t: any) => {
      if (!latestMap[t.athlete_id]) latestMap[t.athlete_id] = t;
    });
    setTestsByAthlete(latestMap);
  }

  function addExercise() {
    if (!newExName.trim()) return;
    setExercises((prev) => [
      ...prev,
      {
        id: `ex-${Date.now()}`,
        name: newExName.trim(),
        category: newExBw ? 'core_conditioning' : 'lower_push',
        baseBwRatio: newExBw ? 0 : Math.max(0.1, parseFloat(newExRatio) || 0.8),
        isBodyweight: newExBw,
        baseReps: newExBw ? 15 : undefined,
      },
    ]);
    setNewExName('');
  }

  async function publishProgram(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || exercises.length === 0) return;
    if (!assignAll && selectedAthleteIds.length === 0) {
      setMsg('Select at least 1 athlete or switch back to Entire Squad.');
      return;
    }
    setSaving(true);
    setMsg('');

    const { error } = await supabase.from('sc_programs').insert({
      coach_id: coachId,
      session_date: sessionDate,
      title: title.trim(),
      goal,
      phase_label: phaseLabel.trim() || 'In-Season',
      coach_notes: coachNotes.trim() || null,
      exercises,
      target_athlete_ids: assignAll ? null : selectedAthleteIds,
      is_active: true,
    });

    setSaving(false);
    if (error) {
      setMsg(`Error: ${error.message}`);
      return;
    }
    setMsg(`Published S&C session for ${sessionDate}! Saved in your Coach archive.`);
    loadScData();
  }

  async function deleteProgram(id: string) {
    await supabase.from('sc_programs').delete().eq('id', id);
    loadScData();
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs">
      <form onSubmit={publishProgram} className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Dumbbell className="w-4 h-4 text-emerald-400" /> S&amp;C Program Builder
          </h2>
          <span className="text-[11px] text-emerald-300 font-semibold">Auto-Calibrated to Fitness &amp; Biomechanics Tests</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-slate-400 mb-1">Training Date</label>
            <input required type="date" value={sessionDate} onChange={(e) => setSessionDate(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-slate-400 mb-1">Program / Workout Title</label>
            <input required type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white" />
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Primary Training Goal</label>
            <select value={goal} onChange={(e) => setGoal(e.target.value as ScGoal)} className="w-full bg-slate-800 border border-emerald-500/50 rounded-lg px-3 py-2 text-white font-semibold">
              <option value="max_strength">Max Strength (85% • 4–5 reps)</option>
              <option value="explosive_power">Explosive Power (60% • 3–4 reps)</option>
              <option value="speed_strength">Speed-Strength / Explosiveness (45% • 5–6 reps)</option>
              <option value="muscular_endurance">Muscular Endurance (14–18 reps)</option>
              <option value="endurance">Aerobic &amp; Glycolytic Endurance (20–25 reps)</option>
            </select>
          </div>
        </div>

        <div className="bg-emerald-950/30 border border-emerald-800/50 rounded-xl p-3 text-emerald-200">
          <strong>{SC_GOAL_META[goal].label}:</strong> {SC_GOAL_META[goal].summary}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-400 mb-1">Season Phase</label>
            <input type="text" value={phaseLabel} onChange={(e) => setPhaseLabel(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-slate-400 mb-1">Coach Intent / Warm-up Cue</label>
            <input type="text" value={coachNotes} onChange={(e) => setCoachNotes(e.target.value)} placeholder="e.g. 10 min mobility + 2 ramp-up sets" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-slate-300 font-bold">Exercises in Session ({exercises.length})</label>
          <div className="space-y-1.5">
            {exercises.map((ex, idx) => (
              <div key={ex.id} className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                <div>
                  <strong className="text-white">{idx + 1}. {ex.name}</strong>
                  <span className="ml-2 text-[11px] text-slate-400">
                    {ex.isBodyweight ? `Bodyweight (${ex.baseReps || 15} base reps)` : `Capacity Ratio: ${ex.baseBwRatio}x BW`}
                  </span>
                </div>
                <button type="button" onClick={() => setExercises((p) => p.filter((x) => x.id !== ex.id))} className="text-rose-400 hover:text-rose-300 p-1">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <input type="text" value={newExName} onChange={(e) => setNewExName(e.target.value)} placeholder="Add exercise (e.g. Hang Power Clean)" className="flex-1 min-w-[170px] bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-white" />
            <label className="flex items-center gap-1 text-slate-300">
              <input type="checkbox" checked={newExBw} onChange={(e) => setNewExBw(e.target.checked)} />
              Bodyweight
            </label>
            {!newExBw && (
              <input type="number" step="0.05" min="0.1" max="2.5" value={newExRatio} onChange={(e) => setNewExRatio(e.target.value)} className="w-20 bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-white" />
            )}
            <button type="button" onClick={addExercise} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold">
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-slate-200">Assign S&amp;C Program To</span>
            <div className="inline-flex gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-800">
              <button
                type="button"
                onClick={() => setAssignAll(true)}
                className={`px-2.5 py-1 rounded-md font-bold ${assignAll ? "bg-emerald-500 text-slate-950" : "text-slate-400 hover:text-white"}`}
              >
                Entire Squad ({visibleAthletes.length})
              </button>
              <button
                type="button"
                onClick={() => setAssignAll(false)}
                className={`px-2.5 py-1 rounded-md font-bold ${!assignAll ? "bg-amber-400 text-slate-950" : "text-slate-400 hover:text-white"}`}
              >
                Specific Athletes ({selectedAthleteIds.length})
              </button>
            </div>
          </div>
          {!assignAll && (
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2 text-[11px]">
                <button
                  type="button"
                  onClick={() => setSelectedAthleteIds(visibleAthletes.map((a: any) => a.id))}
                  className="text-emerald-400 hover:underline font-semibold"
                >
                  Select All
                </button>
                <span className="text-slate-600">•</span>
                <button
                  type="button"
                  onClick={() => setSelectedAthleteIds([])}
                  className="text-slate-400 hover:underline"
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
                {visibleAthletes.map((a: any) => {
                  const picked = selectedAthleteIds.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() =>
                        setSelectedAthleteIds((prev) =>
                          prev.includes(a.id) ? prev.filter((id) => id !== a.id) : [...prev, a.id]
                        )
                      }
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition ${
                        picked
                          ? "bg-amber-400/20 border-amber-400 text-amber-200"
                          : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                      }`}
                    >
                      {picked ? `✓ ${a.full_name}` : a.full_name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {msg && <p className="text-emerald-300 bg-emerald-950/60 border border-emerald-700 p-2.5 rounded-lg">{msg}</p>}

        <button disabled={saving} type="submit" className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition">
          {saving ? 'Publishing...' : 'Publish Individualized S&C Program to Squad'}
        </button>
      </form>

      <CoachScPreviewAndHistory
        athletes={visibleAthletes}
        testsByAthlete={testsByAthlete}
        goal={goal}
        exercises={exercises}
        programs={programs}
        completions={completions}
        onDeleteProgram={deleteProgram}
      />
    </div>
  );
}
