"use client";
import React from "react";
import { Activity, Trophy, HeartPulse, Gauge, ShieldCheck, Users, Dumbbell, MessageCircle, ArrowDown, Sun } from "lucide-react";

export default function PublicHeroIntro() {
  const cards = [
    {
      Icon: Dumbbell,
      iconCls: "text-purple-400",
      title: "Daily Track & S&C Builders",
      desc: "Build daily track intervals and gym blocks assigned to your whole squad or specific event groups—auto-calculating target rep splits from athlete PBs and calibrated weights, with a private date archive.",
    },
    {
      Icon: MessageCircle,
      iconCls: "text-emerald-400",
      title: "1-Click WhatsApp, Email & PDF Share",
      desc: "Send formatted Competition Entry Sheets, Daily Squad Reports, and Outstanding Wellness Reminders directly to your squad WhatsApp group, email, or print-ready PDF in one click.",
    },
    {
      Icon: Trophy,
      iconCls: "text-amber-400",
      title: "ASA/SASA APE & Last-5 Rolling Index",
      desc: "Instant U7–U13 Primary, U14–U19 High School, and World Athletics Senior scoring with Top-2 selection rankings and 5-race rolling form tracking.",
    },
    {
      Icon: HeartPulse,
      iconCls: "text-rose-400",
      title: "Readiness Triage & 5-Stage Medical RTP",
      desc: "Interactive Squad Readiness Breakdown filtering, daily wellness alerts, growth-spurt monitoring, and closed-loop Physio-to-Coach Return-to-Play clearance.",
    },
    {
      Icon: Gauge,
      iconCls: "text-sky-400",
      title: "Force Lab & What-If Simulator",
      desc: "Horizontal force (N/kg), mechanical power (W/kg), max velocity (m/s), target split predictors, and Body-Mass What-If sprint modeling.",
    },
    {
      Icon: Users,
      iconCls: "text-teal-400",
      title: "Multi-Role Portals & Relays",
      desc: "Program Manager oversight across Sprints, Distance, Jumps & Throws, Assistant Coach & Medical Staff seats, auto-ranked 4x100m/4x400m relays, and Athlete Passport PDFs.",
    },
  ];

  return React.createElement("div", { className: "space-y-6 text-left" },
    React.createElement("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold" },
      React.createElement(Activity, { className: "w-3.5 h-3.5" }),
      "South Africa's All-in-One Track & Field AMS"
    ),

    React.createElement("div", { className: "space-y-3" },
      React.createElement("h1", { className: "text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight" },
        "One Unified Performance, S&C, Medical & Scoring Hub for ",
        React.createElement("span", { className: "text-emerald-400" }, "Athletics"),
        "."
      ),
      React.createElement("p", { className: "text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl" },
        "Built for South African schools, athletics clubs, independent coaches, medical teams, and solo athletes. Replace scattered spreadsheets with Daily Track & S&C Builders, ASA/SASA APE & World Athletics scoring, Live Readiness Triage, a 5-stage Medical Return-to-Play hub, and 1-click WhatsApp reporting."
      )
    ),

    React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs" },
      cards.map((c) =>
        React.createElement("div", { key: c.title, className: "bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 space-y-1" },
          React.createElement("div", { className: `flex items-center gap-1.5 font-bold ${c.iconCls}` },
            React.createElement(c.Icon, { className: "w-4 h-4" }),
            c.title
          ),
          React.createElement("p", { className: "text-slate-400" }, c.desc)
        )
      )
    ),

    React.createElement("div", { className: "flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-400" },
      React.createElement("span", { className: "inline-flex items-center gap-1.5 text-emerald-300 font-semibold" },
        React.createElement(ShieldCheck, { className: "w-4 h-4" }),
        "100% POPIA Compliant & Role-Secured"
      ),
      React.createElement("span", null, "•"),
      React.createElement("span", { className: "inline-flex items-center gap-1 text-amber-300 font-semibold" },
        React.createElement(Sun, { className: "w-3.5 h-3.5" }),
        "Daylight & Dark Mode for Trackside Visibility"
      ),
      React.createElement("span", null, "•"),
      React.createElement("span", null, "Works on Any Phone, Tablet or Laptop"),
      React.createElement("a", {
        href: "#packages",
        className: "inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold ml-auto"
      },
        "View Coach, School & Athlete Packages",
        React.createElement(ArrowDown, { className: "w-3.5 h-3.5" })
      )
    )
  );
}
