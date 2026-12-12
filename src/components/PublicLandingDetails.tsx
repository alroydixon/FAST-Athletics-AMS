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
        "14-Day Full Pro Free Trial Included",
        "Daily Track & S&C Builders + Date Archive",
        "1 Medical Staff Seat + Readiness Triage",
        "APE Scoring + WhatsApp/Email/PDF Reports",
      ],
      footer: "Extra athlete seats: +R75/mo (max 15)",
      footerClass: "text-emerald-300",
    },
    {
      badge: "Coach Squad • Most Popular",
      badgeClass: "bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold",
      cardClass: "bg-slate-900 border-2 border-emerald-500/70 shadow-xl shadow-emerald-950/30",
      price: "R975 / mo",
      sub: "or R9,750 / yr (2 months free)",
      desc: "Includes 15 athlete seats + 1 Assistant Coach & 2 Medical Staff (+R65/mo per extra seat, up to 25).",
      bullets: [
        "Everything in Starter + 15 Base Seats",
        "1 Assistant Coach + 2 Medical Staff Seats",
        "Athlete-Specific Track & S&C Assignments",
        "WhatsApp Entry Sheets, Reports & Digest",
      ],
      footer: "Extra athlete seats: +R65/mo (max 25)",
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
        "Everything in Squad + 30 Base Seats",
        "2 Assistant Coaches + 3 Medical Staff Seats",
        "Force Lab Power/Velocity & Relay Optimizer",
        "Full Medical RTP Hub + Priority Support",
      ],
      footer: "Extra athlete seats: +R55/mo (max 50)",
      footerClass: "text-amber-300",
    },
  ];

  return React.createElement("div", { id: "packages", className: "max-w-6xl mx-auto px-4 sm:px-8 pb-16 space-y-12 text-xs" },
    React.createElement("div", { className: "bg-slate-900/70 border border-slate-800 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6" },
      React.createElement("div", { className: "space-y-1.5" },
        React.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-emerald-400" }, "01 • Daily Track & S&C Builders"),
        React.createElement("h3", { className: "text-base font-bold text-white" }, "Auto-Calibrated Workouts & Splits"),
        React.createElement("p", { className: "text-slate-400 leading-relaxed" }, "Assign daily track sessions and S&C blocks to your whole squad or specific event groups—automatically calculating target rep splits from athlete PBs and calibrated gym weights, with a private date-searchable archive.")
      ),
      React.createElement("div", { className: "space-y-1.5" },
        React.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-amber-400" }, "02 • ASA/SASA APE & 1-Click Share"),
        React.createElement("h3", { className: "text-base font-bold text-white" }, "Auto-Ranked Selection & WhatsApp"),
        React.createElement("p", { className: "text-slate-400 leading-relaxed" }, "Rank athletes automatically by combined top-2 event APE points and Last-5 Rolling APE Index—then share Competition Entry Sheets, Daily Squad Reports, and Wellness Reminders via WhatsApp, Email, or PDF in one click.")
      ),
      React.createElement("div", { className: "space-y-1.5" },
        React.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-rose-400" }, "03 • Closed-Loop Medical & Trackside UI"),
        React.createElement("h3", { className: "text-base font-bold text-white" }, "Readiness Triage & Daylight Mode"),
        React.createElement("p", { className: "text-slate-400 leading-relaxed" }, "Interactive Squad Readiness Breakdown filtering, 5-stage Return-to-Play medical clearance synced between Physios and Coaches, Athlete Passport PDFs, and a 1-click Daylight / Dark Mode switch for bright trackside sunlight.")
      )
    ),

    React.createElement("div", { className: "space-y-5" },
      React.createElement("div", { className: "text-center max-w-2xl mx-auto space-y-1.5" },
        React.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-emerald-400" }, "Independent Coach Plans • 14-Day Free Trial"),
        React.createElement("h2", { className: "text-2xl sm:text-3xl font-extrabold text-white" }, "Flexible Coaching Tiers That Scale With Your Squad"),
        React.createElement("p", { className: "text-slate-400" }, "Start free for 14 days—keep Squad & Wellness free forever or scale up with flexible extra athlete, assistant, and medical staff seats.")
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
