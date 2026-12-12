"use client";
import React from "react";
import PublicSoloAndDemoSection from "./PublicSoloAndDemoSection";
import { CheckCircle2 } from "lucide-react";

export default function PublicLandingDetails() {
  const coachTiers = [
    {
      badge: "Coach Starter",
      badgeClass: "bg-slate-800 text-slate-300",
      cardClass: "bg-slate-900 border border-slate-800",
      price: "R375 / mo",
      sub: "or R3,750 / yr (2 months free)",
      desc: "Includes 5 athlete seats + 1 Medical Staff seat (+R75/mo per extra athlete seat, up to 15).",
      bullets: [
        "1 Medical Staff Seat + 14-Day Pro Trial",
        "Live Readiness Triage & Wellness Logs",
        "Meet Records, APE Scoring & Reports",
      ],
      footer: "Extra seats: +R75/mo (max 15)",
      footerClass: "text-emerald-300",
    },
    {
      badge: "Coach Squad • Most Popular",
      badgeClass: "bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold",
      cardClass: "bg-slate-900 border-2 border-emerald-500/70 shadow-xl shadow-emerald-950/30",
      price: "R975 / mo",
      sub: "or R9,750 / yr (2 months free)",
      desc: "Includes 15 athlete seats + 1 Assistant & 2 Medical Staff (+R65/mo per extra seat, up to 25).",
      bullets: [
        "Everything in Starter + 15 Base Seats",
        "S&C Prescription Engine & Season Blocks",
        "1 Assistant + 2 Medical Staff Seats",
      ],
      footer: "Extra seats: +R65/mo (max 25)",
      footerClass: "text-emerald-300",
    },
    {
      badge: "Coach Pro",
      badgeClass: "bg-amber-500/15 text-amber-300",
      cardClass: "bg-slate-900 border border-slate-800",
      price: "R1,650 / mo",
      sub: "or R16,500 / yr (2 months free)",
      desc: "Includes 30 athlete seats + 2 Assistants & 3 Medical Staff (+R55/mo per extra seat, up to 50).",
      bullets: [
        "30 Base Seats + 2 Assistants & 3 Medical Staff",
        "Force Lab Power/Velocity & Relay Optimizer",
        "Full Medical & Rehab Hub + Priority Support",
      ],
      footer: "Extra seats: +R55/mo (max 50)",
      footerClass: "text-amber-300",
    },
  ];

  return React.createElement("div", { id: "packages", className: "max-w-6xl mx-auto px-4 sm:px-8 pb-16 space-y-12 text-xs" },
    React.createElement("div", { className: "bg-slate-900/70 border border-slate-800 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6" },
      React.createElement("div", { className: "space-y-1.5" },
        React.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-emerald-400" }, "01 • All 4 Track & Field Disciplines"),
        React.createElement("h3", { className: "text-base font-bold text-white" }, "Built for Every Event Group"),
        React.createElement("p", { className: "text-slate-400 leading-relaxed" }, "Tailored views for Sprints & Hurdles, Middle & Long Distance, Jumps, and Throws—with automatic PB & Season Best tracking, individualized S&C plans, and 1-click CSV / Excel historical import.")
      ),
      React.createElement("div", { className: "space-y-1.5" },
        React.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-amber-400" }, "02 • Instant Team & Relay Selection"),
        React.createElement("h3", { className: "text-base font-bold text-white" }, "ASA / SASA APE & WA Points"),
        React.createElement("p", { className: "text-slate-400 leading-relaxed" }, "Eliminate manual spreadsheet lookups before league and inter-schools meets. Ranks athletes automatically by combined top-2 event APE points across Primary (U7-U13), High School (U14-U19), and Senior categories.")
      ),
      React.createElement("div", { className: "space-y-1.5" },
        React.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-rose-400" }, "03 • Closed-Loop Medical & Load"),
        React.createElement("h3", { className: "text-base font-bold text-white" }, "Protect Developing Athletes"),
        React.createElement("p", { className: "text-slate-400 leading-relaxed" }, "Sports Physicians, Physiotherapists, Biokineticists, and Coaches share a live 5-stage Return-to-Play protocol, daily wellness alerts, and adolescent growth-spurt monitoring.")
      )
    ),

    React.createElement("div", { className: "space-y-5" },
      React.createElement("div", { className: "text-center max-w-2xl mx-auto space-y-1.5" },
        React.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-emerald-400" }, "Independent Coach Plans • 14-Day Free Trial"),
        React.createElement("h2", { className: "text-2xl sm:text-3xl font-extrabold text-white" }, "Flexible Coaching Tiers That Scale With Your Squad"),
        React.createElement("p", { className: "text-slate-400" }, "Start free for 14 days—keep Squad & Wellness free forever or scale up with flexible extra athlete seats.")
      ),
      React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4" },
        coachTiers.map((t) =>
          React.createElement("div", { key: t.badge, className: `${t.cardClass} rounded-2xl p-5 flex flex-col justify-between space-y-4` },
            React.createElement("div", { className: "space-y-2.5" },
              React.createElement("span", { className: `px-2.5 py-0.5 rounded-full font-semibold text-[11px] inline-block ${t.badgeClass}` }, t.badge),
              React.createElement("div", null,
                React.createElement("div", { className: "text-2xl font-extrabold text-white font-mono" }, t.price),
                React.createElement("div", { className: "text-[11px] text-slate-400" }, t.sub)
              ),
              React.createElement("p", { className: "text-slate-300" }, t.desc),
              React.createElement("ul", { className: "space-y-1.5 pt-2 text-slate-300" },
                t.bullets.map((b) =>
                  React.createElement("li", { key: b, className: "flex items-center gap-1.5" },
                    React.createElement(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-400 shrink-0" }),
                    b
                  )
                )
              )
            ),
            React.createElement("div", { className: `pt-3 border-t border-slate-800 text-[11px] font-semibold ${t.footerClass}` }, t.footer)
          )
        )
      )
    ),

    React.createElement(PublicSoloAndDemoSection, null)
  );
}
