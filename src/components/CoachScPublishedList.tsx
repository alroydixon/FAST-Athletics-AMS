'use client';

import { useState } from 'react';
import { ScGoal, SC_GOAL_META } from '@/lib/scPrescriptionEngine';
import { CheckCircle2, Clock, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

export default function CoachScPublishedList({
  athletes,
  programs,
  completions,
  onDeleteProgram,
}: {
  athletes: any[];
  programs: any[];
  completions: any[];
  onDeleteProgram: (id: string) => void;
}) {
  const [expandedProgId, setExpandedProgId] = useState<string | null>(programs[0]?.id || null);

  return (
    <div className="lg:col-span-12 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
      <h3 className="text-sm font-bold text-white">Published S&amp;C Programs ({programs.length})</h3>
      {programs.length === 0 ? (
        <p className="text-slate-400">No S&amp;C programs published yet. Use the builder above to assign your first individualized workout.</p>
      ) : (
        <div className="space-y-3">
          {programs.map((p) => {
            const progComps = completions.filter((c) => c.program_id === p.id);
            const assignedAthletes = p.target_athlete_ids?.length
              ? athletes.filter((a) => p.target_athlete_ids.includes(a.id))
              : athletes;

            const completedIds = new Set(progComps.map((c) => c.athlete_id));
            const completedList = assignedAthletes.filter((a) => completedIds.has(a.id));
            const outstandingList = assignedAthletes.filter((a) => !completedIds.has(a.id));
            const isOpen = expandedProgId === p.id;

            return (
              <div key={p.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-white text-sm">{p.title}</strong>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-bold text-[10px]">
                        {SC_GOAL_META[p.goal as ScGoal]?.label || p.goal}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-700/60 text-emerald-300 font-bold text-[10px]">
                        {completedList.length}/{assignedAthletes.length} Completed
                      </span>
                      {outstandingList.length > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-950 border border-amber-700/60 text-amber-300 font-bold text-[10px]">
                          {outstandingList.length} Outstanding
                        </span>
                      )}
                    </div>
                    <p className="text-slate-400">
                      {p.phase_label} • {(p.exercises || []).length} exercises
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setExpandedProgId(isOpen ? null : p.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold"
                    >
                      {isOpen ? <><ChevronUp className="w-3.5 h-3.5" /> Hide Roster</> : <><ChevronDown className="w-3.5 h-3.5" /> View Completed &amp; Outstanding</>}
                    </button>
                    <button type="button" onClick={() => onDeleteProgram(p.id)} className="p-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="pt-3 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-emerald-950/20 border border-emerald-800/40 rounded-xl p-3 space-y-2">
                      <h4 className="font-bold text-emerald-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Completed ({completedList.length})
                      </h4>
                      {completedList.length === 0 ? (
                        <p className="text-slate-400 text-[11px]">No athletes have logged completion yet.</p>
                      ) : (
                        <div className="space-y-1.5">
                          {completedList.map((a) => {
                            const latestLog = progComps.find((c) => c.athlete_id === a.id);
                            return (
                              <div key={a.id} className="bg-slate-900/90 border border-slate-800 rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-2">
                                <div>
                                  <strong className="text-white block">{a.full_name}</strong>
                                  {latestLog?.athlete_note && (
                                    <span className="text-[10px] text-slate-400">“{latestLog.athlete_note}”</span>
                                  )}
                                </div>
                                <span className="text-[10px] font-mono text-emerald-300 shrink-0">
                                  {latestLog?.completed_date} • RPE {latestLog?.session_rpe}/10
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="bg-amber-950/20 border border-amber-800/40 rounded-xl p-3 space-y-2">
                      <h4 className="font-bold text-amber-300 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> Still Outstanding ({outstandingList.length})
                      </h4>
                      {outstandingList.length === 0 ? (
                        <p className="text-emerald-300 text-[11px] font-semibold">All assigned athletes have completed this S&amp;C program!</p>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {outstandingList.map((a) => (
                            <span
                              key={a.id}
                              className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 text-[11px]"
                            >
                              {a.full_name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
