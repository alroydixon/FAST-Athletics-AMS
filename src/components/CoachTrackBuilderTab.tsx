"use client";
import React, { useState, useEffect, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import { Timer, Plus, Trash2, Calendar, Copy, CheckCircle2, Users } from "lucide-react";

export interface TrackSetItem {
  id: string;
  drill: string;
  distanceM: number;
  sets: number;
  reps: number;
  intensityPct: number;
  restNotes: string;
  cue?: string;
}

const DEFAULT_SETS: TrackSetItem[] = [
  { id: "ts-1", drill: "Block Starts (30m)", distanceM: 30, sets: 1, reps: 4, intensityPct: 98, restNotes: "4 min walk-back", cue: "Low shin angle, push through first 6 steps" },
  { id: "ts-2", drill: "Flying 30m (20m build-in)", distanceM: 30, sets: 1, reps: 3, intensityPct: 100, restNotes: "6 min full recovery", cue: "Tall posture, relaxed jaw & shoulders" },
  { id: "ts-3", drill: "150m Speed Endurance", distanceM: 150, sets: 1, reps: 2, intensityPct: 95, restNotes: "8 min rest", cue: "Float 60-110m, maintain frequency" },
];

export default function CoachTrackBuilderTab({
  coachId,
  discipline = "sprints",
  athletes,
  races = [],
}: {
  coachId: string;
  discipline?: string | null;
  athletes: any[];
  races?: any[];
}) {
  const visibleAthletes = athletes.filter((a) => !a.is_archived && !a.is_suspended);
  const todayStr = new Date().toISOString().slice(0, 10);

  const [sessionDate, setSessionDate] = useState(todayStr);
  const [title, setTitle] = useState("Max Velocity & Acceleration");
  const [focus, setFocus] = useState("Max Velocity");
  const [warmupNotes, setWarmupNotes] = useState("10 min jog + dynamic hip mobility + A/B skips + 3x40m progressive build-ups");
  const [sets, setSets] = useState<TrackSetItem[]>(DEFAULT_SETS);

  const [newDrill, setNewDrill] = useState("");
  const [newDist, setNewDist] = useState("60");
  const [newReps, setNewReps] = useState("4");
  const [newPct, setNewPct] = useState("95");
  const [newRest, setNewRest] = useState("4 min");

  const [previewAthleteId, setPreviewAthleteId] = useState(visibleAthletes[0]?.id || "");
  const [assignAll, setAssignAll] = useState(true);
  const [selectedAthleteIds, setSelectedAthleteIds] = useState<string[]>([]);
  const [historyDateFilter, setHistoryDateFilter] = useState("");
  const [programs, setPrograms] = useState<any[]>([]);
  const [completions, setCompletions] = useState<any[]>([]);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!previewAthleteId && visibleAthletes.length > 0) setPreviewAthleteId(visibleAthletes[0].id);
  }, [visibleAthletes, previewAthleteId]);

  useEffect(() => {
    loadTrackPrograms();
  }, [coachId]);

  async function loadTrackPrograms() {
    if (!coachId) return;
    const { data: progs } = await supabase
      .from("track_programs")
      .select("*")
      .eq("coach_id", coachId)
      .order("session_date", { ascending: false })
      .order("created_at", { ascending: false });

    const list = progs || [];
    setPrograms(list);

    if (list.length > 0) {
      const pIds = list.map((p: any) => p.id);
      const { data: comps } = await supabase
        .from("track_program_completions")
        .select("*")
        .in("program_id", pIds);
      setCompletions(comps || []);
    } else {
      setCompletions([]);
    }
  }

  function addSetItem() {
    if (!newDrill.trim()) return;
    setSets((prev) => [
      ...prev,
      {
        id: `ts-${Date.now()}`,
        drill: newDrill.trim(),
        distanceM: Math.max(0, parseInt(newDist, 10) || 0),
        sets: 1,
        reps: Math.max(1, parseInt(newReps, 10) || 1),
        intensityPct: Math.min(105, Math.max(50, parseInt(newPct, 10) || 95)),
        restNotes: newRest.trim() || "3 min",
      },
    ]);
    setNewDrill("");
  }

  async function saveDailyProgram(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || sets.length === 0) return;
    if (!assignAll && selectedAthleteIds.length === 0) {
      setMsg("Select at least 1 athlete or switch back to Entire Squad.");
      return;
    }
    setSaving(true);
    setMsg("");

    const { error } = await supabase.from("track_programs").insert({
      coach_id: coachId,
      session_date: sessionDate,
      title: title.trim(),
      focus,
      warmup_notes: warmupNotes.trim() || null,
      sets,
      target_athlete_ids: assignAll ? null : selectedAthleteIds,
    });

    setSaving(false);
    if (error) {
      setMsg(`Error: ${error.message}`);
    } else {
      setMsg(`Saved & published track program for ${sessionDate}!`);
      loadTrackPrograms();
    }
  }

  function loadIntoBuilder(prog: any) {
    setTitle(prog.title || "");
    setFocus(prog.focus || "Max Velocity");
    setWarmupNotes(prog.warmup_notes || "");
    setSets(Array.isArray(prog.sets) ? prog.sets : []);
    if (Array.isArray(prog.target_athlete_ids) && prog.target_athlete_ids.length > 0) {
      setAssignAll(false);
      setSelectedAthleteIds(prog.target_athlete_ids);
    } else {
      setAssignAll(true);
      setSelectedAthleteIds([]);
    }
    setSessionDate(todayStr);
    setMsg(`Loaded "${prog.title}" into today's builder — edit and click Save & Publish.`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteProgram(id: string) {
    if (!window.confirm("Delete this saved track program from your archive?")) return;
    await supabase.from("track_programs").delete().eq("id", id);
    loadTrackPrograms();
  }

  function estimateTargetSplit(athleteId: string, distanceM: number, pct: number): string {
    if (!distanceM || distanceM <= 0 || !pct) return "—";
    const athRaces = races.filter((r) => r.athlete_id === athleteId && Number(r.time_seconds) > 0);
    const pb100 = athRaces
      .filter((r) => r.event === "100m")
      .reduce((best, r) => (best === null || Number(r.time_seconds) < best ? Number(r.time_seconds) : best), null as number | null);
    const base100 = pb100 || 11.4;
    const perMeter = base100 / 100;
    const est100Time = perMeter * distanceM * (distanceM > 120 ? 1.04 : distanceM < 50 ? 1.08 : 1.0);
    const targetSec = est100Time / (pct / 100);
    return `~${targetSec.toFixed(2)}s`;
  }

  const filteredPrograms = useMemo(() => {
    if (!historyDateFilter) return programs;
    return programs.filter((p) => p.session_date === historyDateFilter);
  }, [programs, historyDateFilter]);

  const previewAthlete = visibleAthletes.find((a) => a.id === previewAthleteId) || visibleAthletes[0];

  return React.createElement("div", { className: "space-y-6 text-xs" },
    React.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-4" },
      // LEFT: Daily Track Program Builder (7 cols)
      React.createElement("form", { onSubmit: saveDailyProgram, className: "lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4" },
        React.createElement("div", { className: "flex items-center justify-between border-b border-slate-800 pb-2.5" },
          React.createElement("h3", { className: "font-bold text-sm text-emerald-400 flex items-center gap-1.5" },
            React.createElement(Timer, { className: "w-4 h-4" }),
            "Daily Track Training Builder"
          ),
          React.createElement("span", { className: "text-[11px] text-slate-400" }, "Saved to Coach Archive & Assigned to Squad")
        ),

        React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5" },
          React.createElement("div", null,
            React.createElement("label", { className: "text-[11px] text-slate-400 block mb-1" }, "Training Date"),
            React.createElement("input", {
              required: true,
              type: "date",
              value: sessionDate,
              onChange: (e: any) => setSessionDate(e.target.value),
              className: "w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-2 text-white"
            })
          ),
          React.createElement("div", null,
            React.createElement("label", { className: "text-[11px] text-slate-400 block mb-1" }, "Workout Title"),
            React.createElement("input", {
              required: true,
              type: "text",
              value: title,
              onChange: (e: any) => setTitle(e.target.value),
              className: "w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-2 text-white"
            })
          ),
          React.createElement("div", null,
            React.createElement("label", { className: "text-[11px] text-slate-400 block mb-1" }, "Primary Track Focus"),
            React.createElement("select", {
              value: focus,
              onChange: (e: any) => setFocus(e.target.value),
              className: "w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-2 text-white"
            },
              ["Acceleration", "Max Velocity", "Speed Endurance", "Tempo / Aerobic", "Hurdles / Technical", "Pre-Meet Shakeout"].map((f) =>
                React.createElement("option", { key: f, value: f }, f)
              )
            )
          )
        ),

        React.createElement("div", null,
          React.createElement("label", { className: "text-[11px] text-slate-400 block mb-1" }, "Warm-Up & Mobility Protocol"),
          React.createElement("input", {
            type: "text",
            value: warmupNotes,
            onChange: (e: any) => setWarmupNotes(e.target.value),
            placeholder: "e.g. 10 min jog + dynamic mobility + A/B skips + 3x40m build-ups",
            className: "w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
          })
        ),

        React.createElement("div", { className: "space-y-2" },
          React.createElement("div", { className: "font-bold text-slate-300" }, `Track Sets & Intervals (${sets.length})`),
          sets.map((s, idx) =>
            React.createElement("div", { key: s.id, className: "bg-slate-950 border border-slate-800 rounded-lg p-2.5 flex items-center justify-between gap-2" },
              React.createElement("div", null,
                React.createElement("strong", { className: "text-white" }, `${idx + 1}. ${s.drill}`),
                React.createElement("span", { className: "ml-2 text-emerald-400 font-mono" },
                  `${s.reps} reps • ${s.intensityPct}% effort • Rest: ${s.restNotes}`
                )
              ),
              React.createElement("button", {
                type: "button",
                onClick: () => setSets(sets.filter((x) => x.id !== s.id)),
                className: "p-1 text-rose-400 hover:bg-rose-950/60 rounded"
              }, React.createElement(Trash2, { className: "w-3.5 h-3.5" }))
            )
          ),

          React.createElement("div", { className: "grid grid-cols-2 sm:grid-cols-7 gap-1.5 pt-1" },
            React.createElement("input", {
              type: "text",
              placeholder: "Drill e.g. Flying 40m",
              value: newDrill,
              onChange: (e: any) => setNewDrill(e.target.value),
              className: "sm:col-span-2 bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
            }),
            React.createElement("input", {
              type: "number",
              placeholder: "Dist (m)",
              value: newDist,
              onChange: (e: any) => setNewDist(e.target.value),
              className: "bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-white"
            }),
            React.createElement("input", {
              type: "number",
              placeholder: "Reps",
              value: newReps,
              onChange: (e: any) => setNewReps(e.target.value),
              className: "bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-white"
            }),
            React.createElement("input", {
              type: "number",
              placeholder: "Intensity %",
              value: newPct,
              onChange: (e: any) => setNewPct(e.target.value),
              className: "bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-white"
            }),
            React.createElement("input", {
              type: "text",
              placeholder: "Rest e.g. 4 min",
              value: newRest,
              onChange: (e: any) => setNewRest(e.target.value),
              className: "bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-white"
            }),
            React.createElement("button", {
              type: "button",
              onClick: addSetItem,
              className: "inline-flex items-center justify-center gap-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-emerald-300 font-bold rounded-lg px-2 py-1.5"
            }, React.createElement(Plus, { className: "w-3.5 h-3.5" }), "Add Set")
          )
        ),

        React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2.5" },
          React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" },
            React.createElement("span", { className: "font-bold text-slate-200" }, "Assign Session To"),
            React.createElement("div", { className: "inline-flex gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-800" },
              React.createElement("button", {
                type: "button",
                onClick: () => setAssignAll(true),
                className: `px-2.5 py-1 rounded-md font-bold ${assignAll ? "bg-emerald-500 text-slate-950" : "text-slate-400 hover:text-white"}`
              }, `Entire Squad (${visibleAthletes.length})`),
              React.createElement("button", {
                type: "button",
                onClick: () => setAssignAll(false),
                className: `px-2.5 py-1 rounded-md font-bold ${!assignAll ? "bg-amber-400 text-slate-950" : "text-slate-400 hover:text-white"}`
              }, `Specific Athletes (${selectedAthleteIds.length})`)
            )
          ),
          !assignAll && React.createElement("div", { className: "space-y-2 pt-1" },
            React.createElement("div", { className: "flex items-center gap-2 text-[11px]" },
              React.createElement("button", {
                type: "button",
                onClick: () => setSelectedAthleteIds(visibleAthletes.map((a) => a.id)),
                className: "text-emerald-400 hover:underline font-semibold"
              }, "Select All"),
              React.createElement("span", { className: "text-slate-600" }, "•"),
              React.createElement("button", {
                type: "button",
                onClick: () => setSelectedAthleteIds([]),
                className: "text-slate-400 hover:underline"
              }, "Clear")
            ),
            React.createElement("div", { className: "flex flex-wrap gap-1.5 max-h-32 overflow-y-auto" },
              visibleAthletes.map((a) => {
                const picked = selectedAthleteIds.includes(a.id);
                return React.createElement("button", {
                  key: a.id,
                  type: "button",
                  onClick: () => {
                    setSelectedAthleteIds((prev) =>
                      prev.includes(a.id) ? prev.filter((id) => id !== a.id) : [...prev, a.id]
                    );
                    setPreviewAthleteId(a.id);
                  },
                  className: `px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition ${picked ? "bg-amber-400/20 border-amber-400 text-amber-200" : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"}`
                }, picked ? `✓ ${a.full_name}` : a.full_name);
              })
            )
          )
        ),

        msg && React.createElement("p", { className: "text-emerald-400 font-semibold" }, msg),

        React.createElement("button", {
          type: "submit",
          disabled: saving,
          className: "w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold transition"
        }, saving ? "Saving Program..." : `Save & Publish Track Program for ${sessionDate}`)
      ),

      // RIGHT: Individualized Athlete Split Preview (5 cols)
      React.createElement("div", { className: "lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3" },
        React.createElement("div", { className: "flex items-center justify-between gap-2 border-b border-slate-800 pb-2.5" },
          React.createElement("span", { className: "font-bold text-amber-300" }, "Individualized Target Split Preview"),
          React.createElement("select", {
            value: previewAthleteId,
            onChange: (e: any) => setPreviewAthleteId(e.target.value),
            className: "bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-white max-w-[165px]"
          },
            visibleAthletes.map((a) => React.createElement("option", { key: a.id, value: a.id }, a.full_name))
          )
        ),
        React.createElement("p", { className: "text-[11px] text-slate-400" },
          "Auto-calibrated target rep splits from ",
          React.createElement("strong", { className: "text-white" }, previewAthlete?.full_name || "Athlete"),
          "'s recorded sprint/track personal bests:"
        ),
        React.createElement("div", { className: "space-y-2" },
          sets.map((s) =>
            React.createElement("div", { key: s.id, className: "bg-slate-950 border border-slate-800 rounded-lg p-2.5 flex items-center justify-between gap-2" },
              React.createElement("div", null,
                React.createElement("div", { className: "font-bold text-white" }, s.drill),
                React.createElement("div", { className: "text-[11px] text-slate-400" }, `${s.reps} reps @ ${s.intensityPct}% • ${s.restNotes}`)
              ),
              React.createElement("span", { className: "px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono font-bold" },
                previewAthlete ? estimateTargetSplit(previewAthlete.id, s.distanceM, s.intensityPct) : "—"
              )
            )
          )
        )
      )
    ),

    // BOTTOM: Coach Saved Track Programs Archive (Browse by Date)
    React.createElement("div", { className: "bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3" },
      React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5" },
        React.createElement("div", null,
          React.createElement("h3", { className: "font-bold text-sm text-white flex items-center gap-1.5" },
            React.createElement(Calendar, { className: "w-4 h-4 text-sky-400" }),
            `Saved Coach Track Programs (${filteredPrograms.length})`
          ),
          React.createElement("p", { className: "text-[11px] text-slate-400" }, "Private to your Coach Dashboard — filter by date, inspect completions, or reload into today's builder.")
        ),
        React.createElement("div", { className: "flex items-center gap-2" },
          React.createElement("input", {
            type: "date",
            value: historyDateFilter,
            onChange: (e: any) => setHistoryDateFilter(e.target.value),
            className: "bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
          }),
          historyDateFilter && React.createElement("button", {
            type: "button",
            onClick: () => setHistoryDateFilter(""),
            className: "px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
          }, "Show All Dates")
        )
      ),

      filteredPrograms.length === 0
        ? React.createElement("p", { className: "py-6 text-center text-slate-500" }, "No saved track programs found for this date.")
        : React.createElement("div", { className: "divide-y divide-slate-800 bg-slate-950 border border-slate-800 rounded-xl" },
            filteredPrograms.map((p: any) => {
              const compCount = completions.filter((c) => c.program_id === p.id).length;
              const setList = Array.isArray(p.sets) ? p.sets : [];
              return React.createElement("div", { key: p.id, className: "p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3" },
                React.createElement("div", { className: "space-y-1" },
                  React.createElement("div", { className: "flex flex-wrap items-center gap-2" },
                    React.createElement("span", { className: "px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-sky-300 font-mono font-bold" }, p.session_date),
                    React.createElement("strong", { className: "text-sm text-white" }, p.title),
                    React.createElement("span", { className: "px-2 py-0.5 rounded bg-slate-800 text-emerald-300 font-semibold" }, p.focus),
                    React.createElement("span", { className: "px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 font-semibold" },
                      Array.isArray(p.target_athlete_ids) && p.target_athlete_ids.length > 0
                        ? `Assigned: ${p.target_athlete_ids.map((id: string) => visibleAthletes.find((a) => a.id === id)?.full_name || "Athlete").join(", ")}`
                        : "Assigned: Entire Squad"
                    ),
                    React.createElement("span", { className: "inline-flex items-center gap-1 text-[11px] text-amber-300 font-mono" },
                      React.createElement(Users, { className: "w-3 h-3" }),
                      `${compCount} completed`
                    )
                  ),
                  React.createElement("div", { className: "text-slate-400" },
                    setList.map((s: any) => `${s.drill} (${s.reps}x @ ${s.intensityPct}%)`).join("  •  ")
                  )
                ),
                React.createElement("div", { className: "flex items-center gap-1.5 shrink-0" },
                  React.createElement("button", {
                    type: "button",
                    onClick: () => loadIntoBuilder(p),
                    className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold"
                  }, React.createElement(Copy, { className: "w-3.5 h-3.5" }), "Reuse Today"),
                  React.createElement("button", {
                    type: "button",
                    onClick: () => deleteProgram(p.id),
                    className: "p-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300"
                  }, React.createElement(Trash2, { className: "w-3.5 h-3.5" }))
                )
              );
            })
          )
    )
  );
}
