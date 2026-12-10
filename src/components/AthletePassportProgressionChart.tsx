"use client";
import React from "react";
import { formatMark, isFieldDiscipline } from "@/lib/disciplines";

export default function AthletePassportProgressionChart({ primaryEvents, yearlyRows, discipline = "sprints" }: { primaryEvents: string[]; yearlyRows: any[]; discipline?: string | null }) {
  const panels = primaryEvents.map((ev) => {
    const isField = isFieldDiscipline(ev) || isFieldDiscipline(discipline);
    const evDisc = isFieldDiscipline(ev) ? "jumps" : discipline;
    const pts = yearlyRows.map((r) => {
      const s = r.evSummaries.find((x: any) => x.event === ev);
      return s && s.best !== null ? { year: r.year, best: s.best, avg: s.avg } : null;
    }).filter(Boolean) as any[];
    return { ev, isField, evDisc, pts };
  }).filter((p) => p.pts.length >= 2);

  if (panels.length === 0) return null;

  return React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4" },
    panels.map((p) => {
      const vals = p.pts.flatMap((d) => [d.best, d.avg]);
      const minV = Math.min(...vals), maxV = Math.max(...vals);
      const pad = Math.max((maxV - minV) * 0.25, 0.05);
      const lo = minV - pad, hi = maxV + pad;
      const W = 340, H = 180, L = 44, R = 20, T = 24, B = 28;
      const xOf = (i: number) => L + (i / (p.pts.length - 1)) * (W - L - R);
      const yOf = (v: number) => {
        const ratio = (v - lo) / (hi - lo);
        return p.isField ? H - B - ratio * (H - T - B) : T + ratio * (H - T - B);
      };
      const bestLine = p.pts.map((d: any, i: number) => xOf(i) + "," + yOf(d.best)).join(" ");
      const avgLine = p.pts.map((d: any, i: number) => xOf(i) + "," + yOf(d.avg)).join(" ");

      return React.createElement("div", { key: p.ev, className: "bg-slate-950 print:bg-white border border-slate-800 print:border-slate-300 rounded-xl p-3.5" },
        React.createElement("div", { className: "flex items-center justify-between text-[11px] mb-1" },
          React.createElement("strong", { className: "text-white print:text-slate-950" }, p.ev + " Progression"),
          React.createElement("span", { className: "text-slate-400 print:text-slate-600" }, "Solid: Best • Dashed: Avg")
        ),
        React.createElement("svg", { viewBox: "0 0 340 180", className: "w-full h-auto" },
          React.createElement("polyline", { fill: "none", stroke: "#0284c7", strokeWidth: 2, strokeDasharray: "5 4", points: avgLine }),
          React.createElement("polyline", { fill: "none", stroke: "#10b981", strokeWidth: 2.5, points: bestLine }),
          p.pts.map((d: any, i: number) => React.createElement("g", { key: d.year },
            React.createElement("circle", { cx: xOf(i), cy: yOf(d.avg), r: 3.5, fill: "#0284c7" }),
            React.createElement("circle", { cx: xOf(i), cy: yOf(d.best), r: 4, fill: "#10b981" }),
            React.createElement("text", { x: xOf(i), y: H - 8, textAnchor: "middle", fontSize: 10, fill: "#94a3b8" }, d.year),
            React.createElement("text", { x: xOf(i), y: yOf(d.best) - 7, textAnchor: "middle", fontSize: 9, fontWeight: "bold", fill: "#10b981" }, formatMark(d.best, p.evDisc)),
            React.createElement("text", { x: xOf(i), y: yOf(d.avg) + 13, textAnchor: "middle", fontSize: 9, fill: "#38bdf8" }, formatMark(+d.avg.toFixed(2), p.evDisc))
          ))
        )
      );
    })
  );
}
