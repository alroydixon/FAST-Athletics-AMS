"use client";
import React, { useState, useEffect } from "react";
import { UserPlus, Activity, Share2, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";

export default function PublicHowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 4200);
    return () => clearInterval(t);
  }, []);

  const steps = [
    {
      num: "01",
      title: "Create Your Hub & Invite Roles",
      subtitle: "60-Second Onboarding",
      Icon: UserPlus,
      accent: "text-emerald-400",
      borderActive: "border-emerald-500/70 bg-slate-900 shadow-lg shadow-emerald-950/30",
      desc: "Register as a Program Manager, Independent Coach, or Solo Athlete. Share 1-click invite links to connect athletes, assistant coaches, and medical staff—or bulk-import historical Excel/CSV times.",
      visual: React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2 text-[11px]" },
        React.createElement("div", { className: "flex items-center justify-between" },
          React.createElement("span", { className: "font-mono text-slate-400" }, "ams.teamfast.co.za/?role=athlete"),
          React.createElement("span", { className: "px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-bold" }, "Link Ready ✓")
        ),
        React.createElement("div", { className: "grid grid-cols-3 gap-1.5 pt-1 text-center font-semibold" },
          React.createElement("div", { className: "p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300" }, "27 Athletes"),
          React.createElement("div", { className: "p-1.5 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-300" }, "2 Assistants"),
          React.createElement("div", { className: "p-1.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300" }, "2 Medics")
        )
      ),
    },
    {
      num: "02",
      title: "Run Daily Wellness & Track / S&C",
      subtitle: "Auto-Calibrated Training",
      Icon: Activity,
      accent: "text-sky-400",
      borderActive: "border-sky-500/70 bg-slate-900 shadow-lg shadow-sky-950/30",
      desc: "Athletes log a 30-second wellness check-in on mobile before practice. Coaches spot fatigue immediately and publish daily Track & S&C sessions with auto-calculated target rep splits and gym weights.",
      visual: React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2 text-[11px]" },
        React.createElement("div", { className: "flex items-center justify-between" },
          React.createElement("span", { className: "text-white font-bold" }, "Flying 30m • 100% MaxV"),
          React.createElement("span", { className: "font-mono text-sky-300 font-bold" }, "Target: ~3.18s")
        ),
        React.createElement("div", { className: "w-full h-2 bg-slate-800 rounded-full overflow-hidden flex gap-0.5" },
          React.createElement("div", { style: { width: "74%" }, className: "bg-emerald-500 h-full transition-all duration-700" }),
          React.createElement("div", { style: { width: "22%" }, className: "bg-amber-400 h-full transition-all duration-700" }),
          React.createElement("div", { style: { width: "4%" }, className: "bg-rose-500 h-full transition-all duration-700" })
        ),
        React.createElement("div", { className: "flex justify-between text-[10px] text-slate-400 font-mono" },
          React.createElement("span", null, "Readiness: 41.2 / 50"),
          React.createElement("span", { className: "text-emerald-400" }, "Synced Live")
        )
      ),
    },
    {
      num: "03",
      title: "Select Teams & Share in 1 Click",
      subtitle: "Meets, APE & WhatsApp",
      Icon: Share2,
      accent: "text-amber-400",
      borderActive: "border-amber-500/70 bg-slate-900 shadow-lg shadow-amber-950/30",
      desc: "Every race automatically updates PBs, ASA/SASA APE & WA points, and relay lineups. Export Athlete Passports or send Entry Sheets and Daily Reports straight to WhatsApp, Email, or PDF.",
      visual: React.createElement("div", { className: "bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2 text-[11px]" },
        React.createElement("div", { className: "flex items-center justify-between" },
          React.createElement("span", { className: "text-amber-300 font-bold" }, "#1 Top-2 APE Selection"),
          React.createElement("span", { className: "font-mono text-white font-extrabold" }, "1,870 pts")
        ),
        React.createElement("div", { className: "flex items-center gap-1.5 pt-0.5" },
          React.createElement("span", { className: "flex-1 text-center py-1 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold" }, "WhatsApp ✓"),
          React.createElement("span", { className: "flex-1 text-center py-1 rounded bg-sky-500/20 border border-sky-500/40 text-sky-300 font-bold" }, "Email ✓"),
          React.createElement("span", { className: "flex-1 text-center py-1 rounded bg-slate-800 text-slate-200 font-bold" }, "PDF ✓")
        )
      ),
    },
  ];

  return React.createElement("section", { id: "how-it-works", className: "max-w-6xl mx-auto px-4 sm:px-8 pb-16 space-y-6 text-xs" },
    React.createElement("div", { className: "text-center max-w-2xl mx-auto space-y-1.5" },
      React.createElement("span", { className: "inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400" },
        React.createElement(Sparkles, { className: "w-3.5 h-3.5" }),
        "How FAST Athletics AMS Works"
      ),
      React.createElement("h2", { className: "text-2xl sm:text-3xl font-extrabold text-white" }, "From Setup to Trackside Execution in 3 Steps"),
      React.createElement("p", { className: "text-slate-400" }, "Click any step below to explore how coaches, athletes, and medical staff stay synced every day.")
    ),

    // Animated step progress track
    React.createElement("div", { className: "hidden md:grid grid-cols-3 gap-4 items-center px-12" },
      [0, 1, 2].map((idx) =>
        React.createElement("div", { key: idx, className: "flex items-center gap-2" },
          React.createElement("button", {
            type: "button",
            onClick: () => setActiveStep(idx),
            className: `w-7 h-7 rounded-full font-mono font-extrabold text-xs transition ${activeStep === idx ? "bg-emerald-500 text-slate-950 scale-110 shadow-md shadow-emerald-500/30" : idx < activeStep ? "bg-emerald-500/30 text-emerald-300" : "bg-slate-800 text-slate-400"}`
          }, `0${idx + 1}`),
          React.createElement("div", { className: "flex-1 h-1 bg-slate-800 rounded-full overflow-hidden" },
            React.createElement("div", {
              style: { width: activeStep === idx ? "100%" : idx < activeStep ? "100%" : "0%" },
              className: `h-full transition-all duration-700 ${activeStep === idx ? "bg-emerald-400" : "bg-emerald-500/40"}`
            })
          )
        )
      )
    ),

    React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4" },
      steps.map((st, idx) => {
        const isActive = activeStep === idx;
        return React.createElement("div", {
          key: st.num,
          onClick: () => setActiveStep(idx),
          className: `cursor-pointer rounded-2xl p-5 border transition-all duration-500 flex flex-col justify-between space-y-4 ${isActive ? `${st.borderActive} -translate-y-1` : "bg-slate-900/60 border-slate-800 hover:border-slate-700 opacity-85 hover:opacity-100"}`
        },
          React.createElement("div", { className: "space-y-2.5" },
            React.createElement("div", { className: "flex items-center justify-between" },
              React.createElement("span", { className: `inline-flex items-center gap-1.5 font-mono font-extrabold text-xs ${st.accent}` },
                React.createElement(st.Icon, { className: "w-4 h-4" }),
                `STEP ${st.num}`
              ),
              React.createElement("span", { className: "text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-semibold" }, st.subtitle)
            ),
            React.createElement("h3", { className: "text-base font-bold text-white" }, st.title),
            React.createElement("p", { className: "text-slate-400 leading-relaxed" }, st.desc)
          ),
          st.visual
        );
      })
    )
  );
}
