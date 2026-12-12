"use client";
import React, { useState, useMemo, useEffect } from "react";
import { formatMark, isFieldDiscipline } from "@/lib/disciplines";
import { calculateApePoints } from "@/lib/apeScoring";
import { calculatePower, getReadinessStatus } from "@/lib/biomechanics";
import { FileText, Trophy, Dumbbell, Activity, HeartPulse, Printer, Calendar, MessageCircle, Copy, Check, Mail } from "lucide-react";

type ReportCategory = "competition" | "training" | "fitness" | "wellness";

export default function CoachReportsTab({
  coachName = "Coach",
  clubName = "FAST Athletics AMS",
  discipline = "sprints",
  athletes,
  races,
  sessions,
  tests,
  wellness,
}: {
  coachName?: string;
  clubName?: string;
  discipline?: string | null;
  athletes: any[];
  races: any[];
  sessions: any[];
  tests: any[];
  wellness: any[];
}) {
  const [category, setCategory] = useState<ReportCategory>("competition");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [copiedSummary, setCopiedSummary] = useState(false);

  const availableDates = useMemo(() => {
    const raw =
      category === "competition"
        ? races.map((r) => (r.race_date || "").slice(0, 10))
        : category === "training"
        ? sessions.map((s) => (s.session_date || "").slice(0, 10))
        : category === "fitness"
        ? tests.map((t) => (t.test_date || "").slice(0, 10))
        : wellness.map((w) => (w.log_date || "").slice(0, 10));
    return Array.from(new Set(raw.filter(Boolean))).sort((a, b) => b.localeCompare(a));
  }, [category, races, sessions, tests, wellness]);

  useEffect(() => {
    if (availableDates.length > 0 && !availableDates.includes(selectedDate)) {
      setSelectedDate(availableDates[0]);
    } else if (availableDates.length === 0 && !selectedDate) {
      setSelectedDate(new Date().toISOString().slice(0, 10));
    }
  }, [category, availableDates]);

  const athleteCards = useMemo(() => {
    return athletes.map((a) => {
      if (category === "competition") {
        const items = races.filter((r) => r.athlete_id === a.id && (r.race_date || "").slice(0, 10) === selectedDate);
        return { athlete: a, items };
      }
      if (category === "training") {
        const items = sessions.filter((s) => s.athlete_id === a.id && (s.session_date || "").slice(0, 10) === selectedDate);
        return { athlete: a, items };
      }
      if (category === "fitness") {
        const items = tests.filter((t) => t.athlete_id === a.id && (t.test_date || "").slice(0, 10) === selectedDate);
        return { athlete: a, items };
      }
      const items = wellness.filter((w) => w.athlete_id === a.id && (w.log_date || "").slice(0, 10) === selectedDate);
      return { athlete: a, items };
    });
  }, [athletes, category, selectedDate, races, sessions, tests, wellness]);

  const loggedCount = athleteCards.filter((c) => c.items.length > 0).length;

  const CAT_META: { id: ReportCategory; label: string; Icon: any }[] = [
    { id: "competition", label: "Competition Performance", Icon: Trophy },
    { id: "training", label: "Training Session", Icon: Dumbbell },
    { id: "fitness", label: "Fitness Test", Icon: Activity },
    { id: "wellness", label: "Wellness", Icon: HeartPulse },
  ];

  const activeTitle = CAT_META.find((c) => c.id === category)?.label || "Squad Report";

  function buildReportSummaryText(): string {
    const lines: string[] = [
      `*${clubName} • Coach ${coachName}*`,
      `*${activeTitle} Report — ${selectedDate || "All Dates"}*`,
      `Logged: ${loggedCount} of ${athletes.length} Athletes`,
      "",
    ];

    athleteCards.forEach(({ athlete, items }) => {
      if (items.length === 0) return;
      lines.push(`• *${athlete.full_name}*`);
      items.forEach((it: any) => {
        if (category === "competition") {
          const evDisc = isFieldDiscipline(it.event) ? "jumps" : discipline;
          const ape = calculateApePoints(athlete.gender, athlete.age, athlete.grade, it.event, Number(it.time_seconds));
          lines.push(`   - ${it.event}: ${formatMark(Number(it.time_seconds), evDisc)}${it.wind_ms != null ? ` (${it.wind_ms} m/s)` : ""}${ape ? ` • ${ape.points} pts (${ape.standardBadge})` : ""}`);
        } else if (category === "training") {
          const vol = (it.training_runs || []).reduce((acc: number, r: any) => acc + Number(r.distance_m || 0), 0);
          lines.push(`   - ${it.session_title || it.session_type || "Training Session"} (Vol: ${vol}m${it.rpe ? `, RPE ${it.rpe}/10` : ""})`);
        } else if (category === "fitness") {
          const pwr = calculatePower(Number(it.body_weight_kg), it.pushups_1min_reps || 0, it.situps_1min_reps || 0, it.squat_jumps_1min_reps || 0);
          const bits = [
            it.sprint_20m_sec ? `20m: ${it.sprint_20m_sec}s` : "",
            it.sprint_40m_sec ? `40m: ${it.sprint_40m_sec}s` : "",
            it.sprint_60m_sec ? `60m: ${it.sprint_60m_sec}s` : "",
            pwr ? `Power: ${pwr.totalW}W (${pwr.totalWPerKg} W/kg)` : "",
          ].filter(Boolean);
          lines.push(`   - ${bits.join(" • ") || "Fitness Test Logged"}`);
        } else {
          const score = Number(it.composite_score || 0);
          const info = getReadinessStatus(Math.round(score));
          lines.push(`   - Readiness: ${score}/50 (${info.label})${it.sleep_hours != null ? ` • Sleep: ${it.sleep_hours}h` : ""}`);
        }
      });
    });

    if (loggedCount === 0) lines.push("No entries logged for this date.");
    lines.push("", "Sent via FAST Athletics AMS (ams.teamfast.co.za)");
    return lines.join("\n");
  }

  function handleShareWhatsApp() {
    const text = buildReportSummaryText();
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  function handleCopySummary() {
    navigator.clipboard.writeText(buildReportSummaryText());
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  }

  function handleShareEmail() {
    const subject = `${clubName} — ${activeTitle} Report (${selectedDate || "Summary"})`;
    const body = buildReportSummaryText().replace(/\*/g, "");
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return React.createElement("div", { className: "space-y-4 text-xs" },
    React.createElement("div", { className: "no-print bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3" },
      React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" },
        React.createElement("h2", { className: "text-sm font-bold text-emerald-400 flex items-center gap-1.5" },
          React.createElement(FileText, { className: "w-4 h-4" }),
          "Squad Date Report Generator"
        ),
        React.createElement("div", { className: "flex flex-wrap items-center gap-1.5" },
        React.createElement("button", {
          type: "button",
          onClick: handleShareWhatsApp,
          className: "inline-flex items-center gap-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-bold px-2.5 py-1.5 rounded-lg transition"
        },
          React.createElement(MessageCircle, { className: "w-3.5 h-3.5" }),
          "WhatsApp"
        ),
        React.createElement("button", {
          type: "button",
          onClick: handleCopySummary,
          className: "inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold px-2.5 py-1.5 rounded-lg transition"
        },
          React.createElement(copiedSummary ? Check : Copy, { className: "w-3.5 h-3.5 text-amber-300" }),
          copiedSummary ? "Copied!" : "Copy"
        ),
        React.createElement("button", {
          type: "button",
          onClick: handleShareEmail,
          className: "inline-flex items-center gap-1.5 bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-bold px-2.5 py-1.5 rounded-lg transition"
        },
          React.createElement(Mail, { className: "w-3.5 h-3.5" }),
          "Email"
        ),
        React.createElement("button", {
          type: "button",
          onClick: () => window.print(),
          className: "inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg transition"
        },
          React.createElement(Printer, { className: "w-3.5 h-3.5" }),
          "Print / Save PDF"
        )
      )
      ),
      React.createElement("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-2" },
        CAT_META.map(({ id, label, Icon }) =>
          React.createElement("button", {
            key: id,
            type: "button",
            onClick: () => setCategory(id),
            className: `flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border font-bold transition ${category === id ? "bg-emerald-500 text-slate-950 border-emerald-400" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"}`
          },
            React.createElement(Icon, { className: "w-3.5 h-3.5" }),
            label
          )
        )
      ),
      React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2 pt-1" },
        React.createElement("div", { className: "flex items-center gap-2" },
          React.createElement(Calendar, { className: "w-4 h-4 text-amber-400" }),
          React.createElement("span", { className: "text-slate-400 font-semibold" }, "Report Date:"),
          React.createElement("input", {
            type: "date",
            value: selectedDate,
            onChange: (e: any) => setSelectedDate(e.target.value),
            className: "bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-mono"
          })
        ),
        availableDates.length > 0 && React.createElement("div", { className: "flex flex-wrap items-center gap-1.5" },
          React.createElement("span", { className: "text-slate-500" }, "Recent dates:"),
          availableDates.slice(0, 6).map((d) =>
            React.createElement("button", {
              key: d,
              type: "button",
              onClick: () => setSelectedDate(d),
              className: `px-2 py-1 rounded font-mono text-[11px] ${selectedDate === d ? "bg-amber-400 text-slate-950 font-bold" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`
            }, d)
          )
        )
      )
    ),

    React.createElement("div", { className: "passport-print-root bg-slate-900 print:bg-white border border-slate-800 print:border-none rounded-xl p-4 print:p-0 space-y-3" },
      React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 print:border-slate-300 pb-3" },
        React.createElement("div", null,
          React.createElement("span", { className: "text-[10px] uppercase tracking-widest font-bold text-emerald-400 print:text-emerald-700 block" },
            `${clubName} • Coach ${coachName}`
          ),
          React.createElement("h3", { className: "text-base font-extrabold text-white print:text-slate-950" },
            `${activeTitle} Report — ${selectedDate || "All Dates"}`
          )
        ),
        React.createElement("span", { className: "px-2.5 py-1 rounded-full bg-slate-800 print:bg-slate-100 text-emerald-300 print:text-emerald-800 font-bold" },
          `${loggedCount} of ${athletes.length} Athletes Logged`
        )
      ),

      athletes.length === 0
        ? React.createElement("p", { className: "py-6 text-center text-slate-500" }, "No active athletes in your squad.")
        : React.createElement("div", { className: "space-y-2.5" },
            athleteCards.map(({ athlete, items }) => {
              const hasData = items.length > 0;
              return React.createElement("div", {
                key: athlete.id,
                className: `rounded-xl border p-3.5 ${hasData ? "bg-slate-950 print:bg-white border-slate-800 print:border-slate-300" : "bg-slate-950/40 print:bg-slate-50 border-slate-800/60 print:border-slate-200 opacity-75"}`
              },
                React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2 mb-2" },
                  React.createElement("div", null,
                    React.createElement("strong", { className: "text-sm text-white print:text-slate-950" }, athlete.full_name),
                    React.createElement("span", { className: "ml-2 text-slate-400 print:text-slate-600" },
                      `${athlete.grade || ""} ${athlete.age ? `• ${athlete.age} yrs` : ""} • ${athlete.gender || ""}`
                    )
                  ),
                  React.createElement("span", { className: `text-[11px] font-bold px-2 py-0.5 rounded ${hasData ? "bg-emerald-500/15 text-emerald-300 print:text-emerald-800" : "bg-slate-800 text-slate-400 print:text-slate-500"}` },
                    hasData ? `${items.length} ${items.length === 1 ? "Entry" : "Entries"}` : "No Entry Logged"
                  )
                ),

                hasData && category === "competition" && React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2" },
                  items.map((r: any) => {
                    const evDisc = isFieldDiscipline(r.event) ? "jumps" : discipline;
                    const ape = calculateApePoints(athlete.gender, athlete.age, athlete.grade, r.event, Number(r.time_seconds));
                    return React.createElement("div", { key: r.id, className: "bg-slate-900 print:bg-slate-50 border border-slate-800 print:border-slate-200 rounded-lg p-2.5 flex items-center justify-between gap-2" },
                      React.createElement("div", null,
                        React.createElement("span", { className: "font-bold text-emerald-400 print:text-emerald-800" }, r.event),
                        React.createElement("span", { className: "ml-2 font-mono font-extrabold text-white print:text-slate-950" }, formatMark(Number(r.time_seconds), evDisc)),
                        r.wind_ms !== null && r.wind_ms !== undefined && React.createElement("span", { className: "ml-1.5 text-slate-400" }, `(${r.wind_ms} m/s)`),
                        r.meet_name && React.createElement("span", { className: "block text-[11px] text-slate-400 print:text-slate-600" }, r.meet_name)
                      ),
                      ape && React.createElement("span", { className: "font-mono font-bold text-amber-300 print:text-amber-800" }, `${ape.points} pts • ${ape.standardBadge}`)
                    );
                  })
                ),

                hasData && category === "training" && React.createElement("div", { className: "space-y-1.5" },
                  items.map((s: any) => {
                    const runs = s.training_runs || [];
                    const vol = runs.reduce((acc: number, r: any) => acc + Number(r.distance_m || 0), 0);
                    return React.createElement("div", { key: s.id, className: "bg-slate-900 print:bg-slate-50 border border-slate-800 print:border-slate-200 rounded-lg p-2.5 space-y-1" },
                      React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" },
                        React.createElement("strong", { className: "text-emerald-300 print:text-emerald-800" }, s.session_title || s.session_type || "Training Session"),
                        React.createElement("span", { className: "font-mono text-amber-300 print:text-amber-800 font-semibold" },
                          `Volume: ${vol}m${s.rpe ? ` • RPE: ${s.rpe}/10` : ""}`
                        )
                      ),
                      runs.length > 0 && React.createElement("div", { className: "flex flex-wrap gap-1.5 pt-1" },
                        runs.map((run: any, idx: number) =>
                          React.createElement("span", { key: run.id || idx, className: "px-2 py-0.5 rounded bg-slate-800 print:bg-white border border-slate-700 print:border-slate-300 font-mono text-[11px] text-slate-200 print:text-slate-900" },
                            `${run.distance_m}m${run.time_seconds ? ` @ ${run.time_seconds}s` : ""}`
                          )
                        )
                      ),
                      s.notes && React.createElement("p", { className: "text-slate-400 print:text-slate-600 text-[11px]" }, s.notes)
                    );
                  })
                ),

                hasData && category === "fitness" && React.createElement("div", { className: "space-y-1.5" },
                  items.map((t: any) => {
                    const pwr = calculatePower(Number(t.body_weight_kg), t.pushups_1min_reps || 0, t.situps_1min_reps || 0, t.squat_jumps_1min_reps || 0);
                    return React.createElement("div", { key: t.id, className: "bg-slate-900 print:bg-slate-50 border border-slate-800 print:border-slate-200 rounded-lg p-2.5 flex flex-wrap items-center justify-between gap-3" },
                      React.createElement("div", { className: "flex flex-wrap gap-3 font-mono text-slate-200 print:text-slate-900" },
                        t.body_weight_kg && React.createElement("span", null, `Weight: ${t.body_weight_kg}kg`),
                        t.sprint_20m_sec && React.createElement("span", null, `20m: ${t.sprint_20m_sec}s`),
                        t.sprint_40m_sec && React.createElement("span", null, `40m: ${t.sprint_40m_sec}s`),
                        t.sprint_60m_sec && React.createElement("span", null, `60m: ${t.sprint_60m_sec}s`),
                        (t.pushups_1min_reps || t.situps_1min_reps || t.squat_jumps_1min_reps) && React.createElement("span", null,
                          `Reps (1m): PU ${t.pushups_1min_reps || 0} / SU ${t.situps_1min_reps || 0} / SJ ${t.squat_jumps_1min_reps || 0}`
                        )
                      ),
                      pwr && React.createElement("span", { className: "font-mono font-bold text-emerald-400 print:text-emerald-800" }, `${pwr.totalW} W (${pwr.totalWPerKg} W/kg)`)
                    );
                  })
                ),

                hasData && category === "wellness" && React.createElement("div", { className: "space-y-1.5" },
                  items.map((w: any) => {
                    const score = Number(w.composite_score || 0);
                    const info = getReadinessStatus(Math.round(score));
                    return React.createElement("div", { key: w.id, className: "bg-slate-900 print:bg-slate-50 border border-slate-800 print:border-slate-200 rounded-lg p-2.5 flex flex-wrap items-center justify-between gap-3" },
                      React.createElement("div", { className: "flex flex-wrap gap-3 text-slate-300 print:text-slate-800" },
                        w.sleep_hours !== null && w.sleep_hours !== undefined && React.createElement("span", null, `Sleep: ${w.sleep_hours}h`),
                        w.sleep_quality && React.createElement("span", null, `Quality: ${w.sleep_quality}/10`),
                        w.fatigue && React.createElement("span", null, `Fatigue: ${w.fatigue}/10`),
                        w.soreness && React.createElement("span", null, `Soreness: ${w.soreness}/10`),
                        w.stress && React.createElement("span", null, `Stress: ${w.stress}/10`),
                        w.mood && React.createElement("span", null, `Mood: ${w.mood}/10`)
                      ),
                      React.createElement("span", { className: "font-mono font-bold text-emerald-400 print:text-emerald-800" },
                        `${score}/50 (${info.label.split("•").at(1)?.trim() || "Logged"})`
                      )
                    );
                  })
                )
              );
            })
          )
    )
  );
}
