"use client";
import React, { useState, useEffect } from "react";
import { Laptop, Smartphone, HeartPulse, Award, Activity, CheckCircle2, TrendingUp, ShieldCheck } from "lucide-react";

type SceneId = "readiness" | "ape" | "forcelab";

const SCENES: { id: SceneId; label: string; badge: string }[] = [
  { id: "readiness", label: "Readiness Triage", badge: "Coach + Athlete Sync" },
  { id: "ape", label: "APE Points", badge: "Auto-Ranked Selection" },
  { id: "forcelab", label: "Force Lab & Medical", badge: "Power + RTP" },
];

export default function PublicDeviceShowcase() {
  const [scene, setScene] = useState<SceneId>("readiness");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setScene((prev) => (prev === "readiness" ? "ape" : prev === "ape" ? "forcelab" : "readiness"));
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  return React.createElement("section", {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    className: "max-w-6xl mx-auto px-4 sm:px-8 pb-20 space-y-7 text-xs relative overflow-hidden"
  },
    React.createElement("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3" },
      React.createElement("div", null,
        React.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-emerald-400" }, "Live Multi-Device Platform Preview"),
        React.createElement("h2", { className: "text-xl sm:text-2xl font-extrabold text-white mt-0.5" }, "Built for the Coach's Laptop & the Athlete's Phone")
      ),
      React.createElement("div", { className: "inline-flex flex-wrap gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800" },
        SCENES.map((s) =>
          React.createElement("button", {
            key: s.id,
            type: "button",
            onClick: () => setScene(s.id),
            className: `px-3.5 py-1.5 rounded-lg font-bold transition whitespace-nowrap ${scene === s.id ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20" : "text-slate-400 hover:text-white"}`
          }, s.label)
        )
      )
    ),

    React.createElement("div", { className: "relative lg:pb-10 pt-2" },
      React.createElement("div", { className: "pointer-events-none absolute -top-10 left-1/4 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl" }),
      React.createElement("div", { className: "pointer-events-none absolute bottom-0 right-10 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl" }),
      React.createElement("div", { className: "lg:w-[82%] relative z-10" },
        React.createElement("div", { className: "bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-700/90 ring-1 ring-white/10 rounded-t-2xl p-4 sm:p-6 shadow-[0_25px_70px_-15px_rgba(16,185,129,0.22)] space-y-4 transition-all duration-500" },
          // Browser top bar
          React.createElement("div", { className: "flex items-center justify-between border-b border-slate-800 pb-3" },
            React.createElement("div", { className: "flex items-center gap-1.5" },
              React.createElement("span", { className: "w-2.5 h-2.5 rounded-full bg-rose-500/80" }),
              React.createElement("span", { className: "w-2.5 h-2.5 rounded-full bg-amber-400/80" }),
              React.createElement("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-500/80" }),
              React.createElement("span", { className: "ml-2 text-[11px] font-mono text-slate-400 flex items-center gap-1" },
                React.createElement(Laptop, { className: "w-3.5 h-3.5 text-emerald-400" }),
                "ams.teamfast.co.za/coach • Sprints & Hurdles Squad"
              )
            ),
            React.createElement("span", { className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold" },
              React.createElement("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" }),
              "LIVE SQUAD TELEMETRY"
            )
          ),

          // Scene 1: Readiness Triage
          scene === "readiness" && React.createElement("div", { className: "space-y-3.5 animate-fadeIn" },
            React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5" },
              React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-xl p-3" },
                React.createElement("span", { className: "text-slate-400 flex items-center gap-1" }, React.createElement(HeartPulse, { className: "w-3.5 h-3.5 text-emerald-400" }), "Collective Readiness"),
                React.createElement("strong", { className: "text-xl font-mono text-emerald-400 block mt-1" }, "41.2 / 50"),
                React.createElement("span", { className: "text-[10px] text-slate-500" }, "25 of 25 checked in today")
              ),
              React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-xl p-3 sm:col-span-2 space-y-2" },
                React.createElement("div", { className: "flex justify-between text-slate-400" },
                  React.createElement("span", null, "Readiness Breakdown"),
                  React.createElement("span", { className: "font-mono text-emerald-300" }, "72% Ready")
                ),
                React.createElement("div", { className: "h-2 bg-slate-800 rounded-full overflow-hidden flex gap-0.5" },
                  React.createElement("div", { style: { width: "72%" }, className: "bg-emerald-500 h-full transition-all duration-700" }),
                  React.createElement("div", { style: { width: "24%" }, className: "bg-amber-400 h-full transition-all duration-700" }),
                  React.createElement("div", { style: { width: "4%" }, className: "bg-rose-500 h-full transition-all duration-700" })
                ),
                React.createElement("div", { className: "grid grid-cols-3 gap-1.5 text-center font-mono text-[11px]" },
                  React.createElement("div", { className: "bg-emerald-500/10 border border-emerald-500/20 rounded py-1 text-emerald-400 font-bold" }, "18 Ready"),
                  React.createElement("div", { className: "bg-amber-400/10 border border-amber-400/20 rounded py-1 text-amber-300 font-bold" }, "6 Caution"),
                  React.createElement("div", { className: "bg-rose-500/10 border border-rose-500/20 rounded py-1 text-rose-400 font-bold" }, "1 Fatigue")
                )
              )
            ),
            React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-xl divide-y divide-slate-800/80" },
              [
                { name: "Liam van der Merwe", ev: "100m • 10.64s", score: "45/50", tag: "READY • FULL SPEED", cls: "text-emerald-400 bg-emerald-500/10" },
                { name: "Zanele Khumalo", ev: "200m • 24.18s", score: "34/50", tag: "CAUTION • -15% VOL", cls: "text-amber-300 bg-amber-400/10" },
                { name: "Ethan Botha", ev: "400m • 48.92s", score: "24/50", tag: "FATIGUE • RECOVERY", cls: "text-rose-400 bg-rose-500/10" },
              ].map((r) =>
                React.createElement("div", { key: r.name, className: "px-3 py-2 flex items-center justify-between gap-2" },
                  React.createElement("div", null,
                    React.createElement("strong", { className: "text-white" }, r.name),
                    React.createElement("span", { className: "ml-2 text-slate-400 font-mono text-[11px]" }, r.ev)
                  ),
                  React.createElement("div", { className: "flex items-center gap-2" },
                    React.createElement("span", { className: "px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-emerald-300" }, "+0.8 m/s"), React.createElement("span", { className: "font-mono text-slate-300" }, r.score),
                    React.createElement("span", { className: `px-2 py-0.5 rounded text-[10px] font-bold ${r.cls}` }, r.tag)
                  )
                )
              )
            )
          ),

          // Scene 2: APE Leaderboard
          scene === "ape" && React.createElement("div", { className: "space-y-3" },
            React.createElement("div", { className: "flex items-center justify-between bg-slate-950 border border-amber-500/30 rounded-xl p-3" },
              React.createElement("div", { className: "flex items-center gap-2" },
                React.createElement(Award, { className: "w-4 h-4 text-amber-400" }),
                React.createElement("strong", { className: "text-white" }, "ASA / SASA APE League Selection Ranking")
              ),
              React.createElement("span", { className: "text-[10px] px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-extrabold" }, "TOP-2 COMBINED")
            ),
            React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-xl divide-y divide-slate-800/80" },
              [
                { rank: "#1", name: "Liam van der Merwe (U19)", ev1: "100m: 10.64s (942)", ev2: "200m: 21.48s (928)", total: "1,870 pts", badge: "NATIONAL" },
                { rank: "#2", name: "Amahle Ndlovu (U17)", ev1: "Long Jump: 5.94m (915)", ev2: "100m: 11.98s (904)", total: "1,819 pts", badge: "NATIONAL" },
                { rank: "#3", name: "Kayla Pretorius (U15)", ev1: "800m: 2:14.20 (884)", ev2: "1500m: 4:39.10 (872)", total: "1,756 pts", badge: "PROVINCIAL" },
              ].map((row) =>
                React.createElement("div", { key: row.name, className: "px-3 py-2.5 flex flex-wrap items-center justify-between gap-2" },
                  React.createElement("div", null,
                    React.createElement("span", { className: "font-mono font-bold text-amber-400 mr-2" }, row.rank),
                    React.createElement("strong", { className: "text-white" }, row.name),
                    React.createElement("div", { className: "text-[11px] text-slate-400 font-mono mt-0.5" }, `${row.ev1}  •  ${row.ev2}`)
                  ),
                  React.createElement("div", { className: "text-right" },
                    React.createElement("strong", { className: "text-sm font-mono text-emerald-400 block" }, row.total),
                    React.createElement("span", { className: "text-[10px] font-bold text-amber-300" }, row.badge)
                  )
                )
              )
            )
          ),

          // Scene 3: Force Lab & Medical
          scene === "forcelab" && React.createElement("div", { className: "space-y-3" },
            React.createElement("div", { className: "grid grid-cols-3 gap-2.5 text-center" },
              React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-xl p-3" },
                React.createElement("span", { className: "text-slate-400 block" }, "Peak Anaerobic Power"),
                React.createElement("strong", { className: "text-lg font-mono text-emerald-400 block mt-1" }, "1,184 W"),
                React.createElement("span", { className: "text-[10px] text-slate-500" }, "16.4 W/kg Relative")
              ),
              React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-xl p-3" },
                React.createElement("span", { className: "text-slate-400 block" }, "Max Velocity (Vmax)"),
                React.createElement("strong", { className: "text-lg font-mono text-sky-400 block mt-1" }, "10.42 m/s"),
                React.createElement("span", { className: "text-[10px] text-slate-500" }, "37.5 km/h Top Speed")
              ),
              React.createElement("div", { className: "bg-slate-950 border border-rose-500/30 rounded-xl p-3" },
                React.createElement("span", { className: "text-slate-400 block" }, "Medical Clearance"),
                React.createElement("strong", { className: "text-lg font-mono text-amber-300 block mt-1" }, "Stage 4 / 5"),
                React.createElement("div", { className: "grid grid-cols-5 gap-1 mt-1.5" }, [1,2,3,4,5].map((st) => React.createElement("span", { key: st, className: `h-1.5 rounded-full ${st <= 4 ? "bg-emerald-400" : "bg-slate-700"}` })))
              )
            ),
            React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-xl p-3 flex items-center justify-between" },
              React.createElement("div", { className: "flex items-center gap-2" },
                React.createElement(ShieldCheck, { className: "w-4 h-4 text-emerald-400 shrink-0" }),
                React.createElement("span", { className: "text-slate-300" }, "Physio & Coach synced on Hamstring Grade 1 RTP clearance.")
              ),
              React.createElement("span", { className: "px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-bold text-[10px]" }, "CLEARED FOR TRACK")
            )
          )
        ),
        // Laptop base lip
        React.createElement("div", { className: "h-3.5 bg-gradient-to-b from-slate-600 via-slate-700 to-slate-800 rounded-b-2xl mx-auto w-[105%] -ml-[2.5%] shadow-xl border-t border-slate-500/40" })
      ),

      // MOBILE PHONE MOCKUP (4 cols)
      React.createElement("div", { className: "mt-6 lg:mt-0 lg:w-[285px] lg:absolute lg:right-0 lg:-bottom-3 lg:z-20 flex justify-center transition-transform duration-500 hover:-translate-y-1" },
        React.createElement("div", { className: "w-full max-w-[275px] bg-slate-950 border-[3px] border-slate-600/90 ring-1 ring-white/15 rounded-[2.2rem] p-3.5 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.85)] space-y-3 backdrop-blur" },
          React.createElement("div", { className: "flex items-center justify-between px-1" },
            React.createElement("span", { className: "text-[10px] font-mono text-slate-400 flex items-center gap-1" },
              React.createElement(Smartphone, { className: "w-3 h-3 text-emerald-400" }),
              "Athlete App"
            ),
            React.createElement("span", { className: "w-16 h-3 rounded-full bg-black border border-slate-800 flex items-center justify-end pr-1.5" }, React.createElement("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500/60" })),
            React.createElement("span", { className: "text-[10px] font-mono text-emerald-400 font-bold" }, "100%")
          ),

          scene === "readiness" && React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-2xl p-3 space-y-2.5" },
            React.createElement("div", { className: "flex items-center justify-between" },
              React.createElement("strong", { className: "text-white text-xs" }, "Morning Check-In"),
              React.createElement("span", { className: "text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-bold" }, "45 / 50")
            ),
            [
              { label: "Sleep Duration", val: "8.5 hrs", pct: "85%" },
              { label: "Muscle Freshness", val: "9 / 10", pct: "90%" },
              { label: "Energy & Mood", val: "9 / 10", pct: "90%" },
            ].map((m) =>
              React.createElement("div", { key: m.label, className: "space-y-1" },
                React.createElement("div", { className: "flex justify-between text-[10px]" },
                  React.createElement("span", { className: "text-slate-400" }, m.label),
                  React.createElement("span", { className: "font-mono text-emerald-300 font-bold" }, m.val)
                ),
                React.createElement("div", { className: "h-1.5 bg-slate-800 rounded-full overflow-hidden" },
                  React.createElement("div", { style: { width: m.pct }, className: "bg-emerald-400 h-full rounded-full" })
                )
              )
            ),
            React.createElement("div", { className: "pt-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-extrabold text-[11px]" },
              React.createElement(CheckCircle2, { className: "w-3.5 h-3.5" }),
              "Synced to Coach Live"
            )
          ),

          scene === "ape" && React.createElement("div", { className: "bg-slate-950 border border-amber-500/30 rounded-2xl p-3 space-y-2.5" },
            React.createElement("div", { className: "flex items-center justify-between" },
              React.createElement("strong", { className: "text-amber-300 text-xs" }, "Last 5 Rolling APE"),
              React.createElement("span", { className: "inline-flex items-center gap-0.5 text-[10px] text-emerald-400 font-bold" },
                React.createElement(TrendingUp, { className: "w-3 h-3" }),
                "+24 pts"
              )
            ),
            React.createElement("div", { className: "bg-slate-900 rounded-xl p-2.5 space-y-2" },
              React.createElement("div", { className: "flex items-end justify-between gap-1.5 h-12 px-2 pt-1" },
                [68, 76, 82, 89, 96].map((hPct, i) =>
                  React.createElement("div", { key: i, style: { height: `${hPct}%` }, className: `flex-1 rounded-t ${i === 4 ? "bg-amber-400" : "bg-emerald-500/50"}` })
                )
              ),
              React.createElement("span", { className: "text-[10px] text-slate-400 block" }, "5-Start Rolling Average"),
              React.createElement("strong", { className: "text-xl font-mono text-amber-300" }, "931 pts")
            ),
            React.createElement("div", { className: "space-y-1 text-[10px] font-mono" },
              React.createElement("div", { className: "flex justify-between text-slate-300" }, React.createElement("span", null, "100m • 10.64s"), React.createElement("span", { className: "text-emerald-400 font-bold" }, "942 pts")),
              React.createElement("div", { className: "flex justify-between text-slate-300" }, React.createElement("span", null, "200m • 21.48s"), React.createElement("span", { className: "text-emerald-400 font-bold" }, "928 pts")),
              React.createElement("div", { className: "flex justify-between text-slate-300" }, React.createElement("span", null, "100m • 10.71s"), React.createElement("span", { className: "text-emerald-400 font-bold" }, "923 pts"))
            )
          ),

          scene === "forcelab" && React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-2xl p-3 space-y-2.5" },
            React.createElement("div", { className: "flex items-center justify-between" },
              React.createElement("strong", { className: "text-sky-300 text-xs" }, "Today's S&C Block"),
              React.createElement(Activity, { className: "w-3.5 h-3.5 text-emerald-400" })
            ),
            React.createElement("div", { className: "space-y-1.5 text-[11px]" },
              React.createElement("div", { className: "p-2 rounded-lg bg-slate-900 flex justify-between" },
                React.createElement("span", { className: "text-white font-semibold" }, "Trap Bar Jump"),
                React.createElement("span", { className: "font-mono text-emerald-400" }, "4 × 4 @ 40%")
              ),
              React.createElement("div", { className: "p-2 rounded-lg bg-slate-900 flex justify-between" },
                React.createElement("span", { className: "text-white font-semibold" }, "Flying 20m"),
                React.createElement("span", { className: "font-mono text-sky-400" }, "3 reps • 1.92s")
              )
            ),
            React.createElement("div", { className: "text-center text-[10px] text-emerald-400 font-semibold pt-0.5" },
              "Athlete Passport PDF Ready"
            )
          )
        )
      )
    )
  );
}
