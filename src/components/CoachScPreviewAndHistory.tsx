'use client';

import { useState, useMemo } from 'react';
import {
  ScGoal,
  ScExerciseTemplate,
  prescribeWorkoutForAthlete,
} from '@/lib/scPrescriptionEngine';
import CoachScPublishedList from './CoachScPublishedList';
import { Eye } from 'lucide-react';

export default function CoachScPreviewAndHistory({
  athletes,
  testsByAthlete,
  goal,
  exercises,
  programs,
  completions,
  onDeleteProgram,
}: {
  athletes: any[];
  testsByAthlete: Record<string, any>;
  goal: ScGoal;
  exercises: ScExerciseTemplate[];
  programs: any[];
  completions: any[];
  onDeleteProgram: (id: string) => void;
}) {
  const [previewAthleteId, setPreviewAthleteId] = useState<string>(athletes[0]?.id || '');

  const previewAthlete =
    athletes.find((a) => a.id === previewAthleteId) || athletes[0];

  const previewPrescription = useMemo(() => {
    if (!previewAthlete) return null;
    return prescribeWorkoutForAthlete(
      previewAthlete,
      testsByAthlete[previewAthlete.id] || null,
      goal,
      exercises
    );
  }, [previewAthlete, testsByAthlete, goal, exercises]);

  return (
    <>
      <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-amber-300 flex items-center gap-1.5">
            <Eye className="w-4 h-4" /> Individualized Load Preview
          </h3>
          <select
            value={previewAthlete?.id || ''}
            onChange={(e) => setPreviewAthleteId(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white max-w-[180px]"
          >
            {athletes.map((a) => (
              <option key={a.id} value={a.id}>
                {a.full_name}
              </option>
            ))}
          </select>
        </div>

        {previewPrescription ? (
          <>
            <p className="text-[11px] text-slate-400 bg-slate-950 border border-slate-800 rounded-lg p-2.5">
              {previewPrescription.basisSummary}
            </p>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {previewPrescription.prescribed.map((item, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex items-center justify-between gap-2">
                  <div>
                    <strong className="text-white block">{item.name}</strong>
                    <span className="text-[11px] text-slate-400">
                      {item.sets} sets × {item.repsLabel} • Rest {item.restLabel}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-mono font-bold shrink-0">
                    {item.loadKg !== null ? `${item.loadKg} kg` : 'Bodyweight'}
                  </span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="text-slate-400">Add athletes to your squad to preview individualized weights &amp; reps.</p>
        )}
      </div>

      <CoachScPublishedList
        athletes={athletes}
        programs={programs}
        completions={completions}
        onDeleteProgram={onDeleteProgram}
      />
    </>
  );
}
