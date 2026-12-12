"use client";
import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Timer, CheckCircle2, Calendar } from "lucide-react";

export default function AthleteAssignedTrackCard({
  athleteId,
  races = [],
  onCompleted,
}: {
  athleteId: string;
  races?: any[];
  onCompleted?: () => void;
}) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));
  const [programs, setPrograms] = useState<any[]>([]);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    loadAssignedTrack();
  }, [athleteId, selectedDate]);

  async function loadAssignedTrack() {
    if (!athleteId) return;
    const { data: progs } = await supabase
      .from("track_programs")
      .select("*")
      .eq("session_date", selectedDate)
      .order("created_at", { ascending: false });

    const list = progs || [];
    setPrograms(list);

    if (list.length > 0) {
      const { data: comps } = await supabase
        .from("track_program_completions")
        .select("program_id")
        .eq("athlete_id", athleteId)
        .in("program_id", list.map((p: any) => p.id));
      setCompletedIds(new Set((comps || []).map((c: any) => c.program_id)));
    }
  }

  function estimateTargetSplit(distanceM: number, pct: number): string {
    if (!distanceM || distanceM <= 0 || !pct) return "";
    const pb100 = races
      .filter((r) => r.event === "100m" && Number(r.time_seconds) > 0)
      .reduce((best, r) => (best === null || Number(r.time_seconds) < best ? Number(r.time_seconds) : best), null as number | null);
    const base100 = pb100 || 11.4;
    const perMeter = base100 / 100;
    const est = perMeter * distanceM * (distanceM > 120 ? 1.04 : distanceM < 50 ? 1.08 : 1.0);
    return `Target: ~${(est / (pct / 100)).toFixed(2)}s`;
  }

  async function markCompleted(prog: any) {
    setBusyId(prog.id);
    await supabase.from("track_program_completions").upsert({
      program_id: prog.id,
      athlete_id: athleteId,
      completed_date: selectedDate,
      rpe: 8,
    });
    await supabase.from("training_sessions").insert({
      athlete_id: athleteId,
      session_date: selectedDate,
      session_type: `Track: ${prog.title}`,
      rpe: 8,
      duration_mins: 75,
      notes: `Completed Coach Track Program (${prog.focus})`,
    });
    setCompletedIds((prev) => new Set([...Array.from(prev), prog.id]));
    setBusyId(null);
    onCompleted?.();
  }

  return React.createElement("div", { className: "bg-slate-900 border border-emerald-500/30 rounded-xl p-4 space-y-3 text-xs" },
    React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5" },
      React.createElement("div", null,
        React.createElement("h3", { className: "font-bold text-sm text-emerald-400 flex items-center gap-1.5" },
          React.createElement(Timer, { className: "w-4 h-4" }),
          "Coach's Daily Track Workout"
        ),
        React.createElement("p", { className: "text-[11px] text-slate-400" }, "View your assigned track session and individualized target rep splits for the day.")
      ),
      React.createElement("div", { className: "flex items-center gap-1.5" },
        React.createElement(Calendar, { className: "w-3.5 h-3.5 text-slate-400" }),
        React.createElement("input", {
          type: "date",
          value: selectedDate,
          onChange: (e: any) => setSelectedDate(e.target.value),
          className: "bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 text-white"
        })
      )
    ),

    programs.length === 0
      ? React.createElement("p", { className: "py-4 text-center text-slate-500" }, `No track session published for ${selectedDate}.`)
      : React.createElement("div", { className: "space-y-3" },
          programs.map((p: any) => {
            const done = completedIds.has(p.id);
            const setList = Array.isArray(p.sets) ? p.sets : [];
            return React.createElement("div", { key: p.id, className: "bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2.5" },
              React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" },
                React.createElement("div", null,
                  React.createElement("strong", { className: "text-sm text-white" }, p.title),
                  React.createElement("span", { className: "ml-2 px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-semibold" }, p.focus)
                ),
                done
                  ? React.createElement("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-bold" },
                      React.createElement(CheckCircle2, { className: "w-3.5 h-3.5" }),
                      "Completed"
                    )
                  : React.createElement("button", {
                      type: "button",
                      disabled: busyId === p.id,
                      onClick: () => markCompleted(p),
                      className: "px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold transition"
                    }, busyId === p.id ? "Logging..." : "Mark Session Completed")
              ),
              p.warmup_notes && React.createElement("p", { className: "text-[11px] text-amber-300/90 bg-amber-500/10 border border-amber-500/20 rounded-lg px-2.5 py-1.5" },
                `Warm-Up: ${p.warmup_notes}`
              ),
              React.createElement("div", { className: "divide-y divide-slate-800/80" },
                setList.map((s: any, idx: number) => {
                  const target = estimateTargetSplit(s.distanceM, s.intensityPct);
                  return React.createElement("div", { key: s.id || idx, className: "py-2 flex flex-wrap items-center justify-between gap-2" },
                    React.createElement("div", null,
                      React.createElement("strong", { className: "text-white" }, `${idx + 1}. ${s.drill}`),
                      React.createElement("span", { className: "ml-2 text-slate-400 font-mono" }, `${s.reps} reps @ ${s.intensityPct}% • Rest: ${s.restNotes}`)
                    ),
                    target && React.createElement("span", { className: "px-2 py-0.5 rounded bg-slate-800 text-emerald-300 font-mono font-bold" }, target)
                  );
                })
              )
            );
          })
        )
  );
}
