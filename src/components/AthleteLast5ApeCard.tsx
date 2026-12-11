"use client";
import React, { useState, useMemo } from "react";
import { formatMark, isFieldDiscipline, isBetterMark } from "@/lib/disciplines";
import { calculateApePoints } from "@/lib/apeScoring";
import { Award, TrendingUp, TrendingDown } from "lucide-react";

export default function AthleteLast5ApeCard({
  profile,
  discipline = "sprints",
  races,
}: {
  profile: any;
  discipline?: string | null;
  races: any[];
}) {
  const events = useMemo(
    () => Array.from(new Set(races.map((r) => r.event).filter(Boolean))),
    [races]
  );
  const [selectedEvent, setSelectedEvent] = useState<string>("ALL");

  const { last5, rollingAvgPts, careerAvgPts, bestInLast5, rollingAvgMark } = useMemo(() => {
    const filtered =
      selectedEvent === "ALL" ? races : races.filter((r) => r.event === selectedEvent);

    const chronological = [...filtered].sort((a, b) =>
      (a.race_date || "").localeCompare(b.race_date || "")
    );

    const scoredAll = chronological
      .map((r) => {
        const ape = calculateApePoints(
          profile?.gender,
          profile?.age,
          profile?.grade,
          r.event,
          Number(r.time_seconds)
        );
        return { ...r, ape };
      })
      .filter((r) => r.ape !== null);

    const recent5 = scoredAll.slice(-5).reverse();

    const avg5 =
      recent5.length > 0
        ? Math.round(recent5.reduce((s, r) => s + (r.ape?.points || 0), 0) / recent5.length)
        : null;

    const avgAll =
      scoredAll.length > 0
        ? Math.round(scoredAll.reduce((s, r) => s + (r.ape?.points || 0), 0) / scoredAll.length)
        : null;

    let bestItem: any = null;
    recent5.forEach((r) => {
      if (!bestItem || (r.ape?.points || 0) > (bestItem.ape?.points || 0)) {
        bestItem = r;
      }
    });

    let avgMarkStr: string | null = null;
    if (selectedEvent !== "ALL" && recent5.length > 0) {
      const evDisc = isFieldDiscipline(selectedEvent) ? "jumps" : discipline;
      const sum = recent5.reduce((acc, r) => acc + Number(r.time_seconds), 0);
      avgMarkStr = formatMark(+(sum / recent5.length).toFixed(2), evDisc);
    }

    return {
      last5: recent5,
      rollingAvgPts: avg5,
      careerAvgPts: avgAll,
      bestInLast5: bestItem,
      rollingAvgMark: avgMarkStr,
    };
  }, [races, selectedEvent, profile, discipline]);

  if (!profile || races.length === 0) return null;

  const deltaPts =
    rollingAvgPts !== null && careerAvgPts !== null ? rollingAvgPts - careerAvgPts : null;

  return React.createElement("div", { className: "bg-slate-900 border border-amber-500/30 rounded-xl p-4 space-y-4 text-xs" },
    React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3" },
      React.createElement("div", null,
        React.createElement("h3", { className: "font-bold text-sm text-amber-400 flex items-center gap-1.5" },
          React.createElement(Award, { className: "w-4 h-4" }),
          "Last 5 Results & Rolling APE / WA Points"
        ),
        React.createElement("p", { className: "text-[11px] text-slate-400" },
          "Live ASA / SASA APE & World Athletics points trajectory across your 5 most recent starts"
        )
      ),
      events.length > 1 && React.createElement("div", { className: "flex flex-wrap items-center gap-1" },
        React.createElement("button", {
          type: "button",
          onClick: () => setSelectedEvent("ALL"),
          className: `px-2.5 py-1 rounded-lg font-semibold ${selectedEvent === "ALL" ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`
        }, "All Events"),
        events.map((ev) =>
          React.createElement("button", {
            key: ev,
            type: "button",
            onClick: () => setSelectedEvent(ev),
            className: `px-2.5 py-1 rounded-lg font-semibold ${selectedEvent === ev ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`
          }, ev)
        )
      )
    ),

    React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3 text-center" },
      React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-xl p-3" },
        React.createElement("span", { className: "text-[11px] text-slate-400 block" }, "Last 5 Rolling Avg Points"),
        React.createElement("strong", { className: "text-xl font-extrabold text-amber-300 font-mono block mt-0.5" },
          rollingAvgPts !== null ? `${rollingAvgPts} pts` : "—"
        ),
        deltaPts !== null && React.createElement("span", {
          className: `inline-flex items-center gap-1 text-[10px] font-semibold mt-0.5 ${deltaPts >= 0 ? "text-emerald-400" : "text-rose-400"}`
        },
          deltaPts >= 0 ? React.createElement(TrendingUp, { className: "w-3 h-3" }) : React.createElement(TrendingDown, { className: "w-3 h-3" }),
          `${deltaPts >= 0 ? "+" : ""}${deltaPts} pts vs. overall avg (${careerAvgPts})`
        )
      ),
      React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-xl p-3" },
        React.createElement("span", { className: "text-[11px] text-slate-400 block" }, "Best in Last 5 Starts"),
        React.createElement("strong", { className: "text-xl font-extrabold text-emerald-400 font-mono block mt-0.5" },
          bestInLast5
            ? `${bestInLast5.event} • ${formatMark(Number(bestInLast5.time_seconds), isFieldDiscipline(bestInLast5.event) ? "jumps" : discipline)}`
            : "—"
        ),
        bestInLast5?.ape && React.createElement("span", { className: "text-[10px] text-slate-400 block mt-0.5" },
          `${bestInLast5.ape.points} pts • ${bestInLast5.ape.standardBadge}`
        )
      ),
      React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-xl p-3" },
        React.createElement("span", { className: "text-[11px] text-slate-400 block" },
          selectedEvent === "ALL" ? "Overall Career Avg Points" : `Last 5 ${selectedEvent} Avg Mark`
        ),
        React.createElement("strong", { className: "text-xl font-extrabold text-sky-400 font-mono block mt-0.5" },
          selectedEvent === "ALL"
            ? (careerAvgPts !== null ? `${careerAvgPts} pts` : "—")
            : (rollingAvgMark || "—")
        ),
        React.createElement("span", { className: "text-[10px] text-slate-400 block mt-0.5" },
          `Based on last ${last5.length} scored start${last5.length === 1 ? "" : "s"}`
        )
      )
    ),

    last5.length === 0
      ? React.createElement("p", { className: "text-center text-slate-500 py-3" },
          "Set your Gender & Age/Grade in Edit Profile and log competition marks to calculate APE / WA points."
        )
      : React.createElement("div", { className: "divide-y divide-slate-800 bg-slate-950 border border-slate-800 rounded-xl" },
          last5.map((r: any, idx: number) => {
            const evDisc = isFieldDiscipline(r.event) ? "jumps" : discipline;
            return React.createElement("div", { key: r.id || idx, className: "px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2" },
              React.createElement("div", { className: "flex flex-wrap items-center gap-2" },
                React.createElement("span", { className: "w-5 h-5 rounded-full bg-slate-800 text-slate-400 font-mono text-[10px] flex items-center justify-center font-bold" }, idx + 1),
                React.createElement("span", { className: "font-mono text-slate-400" }, r.race_date),
                React.createElement("span", { className: "font-bold text-emerald-400" }, r.event),
                React.createElement("span", { className: "font-mono font-extrabold text-white" }, formatMark(Number(r.time_seconds), evDisc)),
                r.wind_ms !== null && r.wind_ms !== undefined && React.createElement("span", { className: "text-slate-400" }, `(${r.wind_ms} m/s)`),
                r.meet_name && React.createElement("span", { className: "text-slate-500" }, `• ${r.meet_name}`)
              ),
              r.ape && React.createElement("span", { className: "px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-mono font-bold" },
                `${r.ape.points} pts • ${r.ape.standardBadge}`
              )
            );
          })
        )
  );
}
