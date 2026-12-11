"use client";
import React, { useState } from "react";
import { FREE_TRIAL_DAYS } from "@/lib/independentTrial";
import { Lock, Crown, Users } from "lucide-react";

export default function CoachProLockCard({
  featureName,
  coachId,
  coachName,
  coachEmail,
  onGoToSquad,
}: {
  featureName: string;
  coachId: string;
  coachName?: string;
  coachEmail?: string;
  onGoToSquad: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [tier, setTier] = useState<"coach_squad" | "coach_pro">("coach_squad");
  const [cycle, setCycle] = useState<"monthly" | "annual">("monthly");

  async function startCheckout() {
    setLoading(true);
    setErr("");
    try {
      const res = await fetch("/api/payfast/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planType: "coach",
          planTier: tier,
          billingCycle: cycle,
          coachId,
          fullName: coachName,
          email: coachEmail,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.actionUrl) throw new Error(json.error || "Unable to start Payfast checkout");

      const form = document.createElement("form");
      form.method = "POST";
      form.action = json.actionUrl;
      for (const [k, v] of json.orderedFields) {
        const inp = document.createElement("input");
        inp.type = "hidden";
        inp.name = k;
        inp.value = v;
        form.appendChild(inp);
      }
      document.body.appendChild(form);
      form.submit();
    } catch (e: any) {
      setErr(e?.message || "Payment error");
      setLoading(false);
    }
  }

  return React.createElement("div", { className: "bg-slate-900 border border-amber-500/40 rounded-2xl p-6 space-y-4 text-xs text-center max-w-xl mx-auto" },
    React.createElement("div", { className: "w-12 h-12 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-400 flex items-center justify-center mx-auto" },
      React.createElement(Lock, { className: "w-6 h-6" })
    ),
    React.createElement("div", { className: "space-y-1.5" },
      React.createElement("span", { className: "inline-flex items-center gap-1 text-[10px] px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 font-extrabold" },
        React.createElement(Crown, { className: "w-3 h-3" }),
        `${FREE_TRIAL_DAYS}-DAY FREE TRIAL ENDED`
      ),
      React.createElement("h3", { className: "text-base font-bold text-white" }, `${featureName} Requires Pro Coach`),
      React.createElement("p", { className: "text-slate-300 leading-relaxed" },
        `Your ${FREE_TRIAL_DAYS}-day free trial of APE Scoring, Force Lab, S & C, Season Plan, Meets, Records, Relays, and Reports has ended. All your squad data is safely stored—upgrade to Coach Squad (R799/mo • up to 10 athletes) or Coach Pro (R999/mo • up to 20 athletes) to unlock full access, or continue using your Squad & Wellness tabs free forever.`
      )
    ),
    React.createElement("div", { className: "grid grid-cols-2 gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 max-w-sm mx-auto" },
      React.createElement("button", { type: "button", onClick: () => setCycle("monthly"), className: `py-1.5 rounded-lg font-bold ${cycle === "monthly" ? "bg-emerald-500 text-slate-950" : "text-slate-400"}` }, "Monthly"),
      React.createElement("button", { type: "button", onClick: () => setCycle("annual"), className: `py-1.5 rounded-lg font-bold ${cycle === "annual" ? "bg-amber-400 text-slate-950" : "text-slate-400"}` }, "Annual (2 Mo Free)")
    ),
    React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left" },
      React.createElement("button", { type: "button", onClick: () => setTier("coach_squad"), className: `p-3 rounded-xl border ${tier === "coach_squad" ? "border-emerald-400 bg-emerald-950/30" : "border-slate-800 bg-slate-950"}` },
        React.createElement("div", { className: "font-bold text-white" }, "Coach Squad (Up to 10 Athletes)"),
        React.createElement("div", { className: "text-emerald-400 font-extrabold text-sm mt-0.5" }, cycle === "annual" ? "R7,990 / yr" : "R799 / mo"),
        React.createElement("div", { className: "text-[11px] text-slate-400 mt-1" }, "Readiness triage, S&C, Meet Records, APE, Reports & 1 Assistant")
      ),
      React.createElement("button", { type: "button", onClick: () => setTier("coach_pro"), className: `p-3 rounded-xl border ${tier === "coach_pro" ? "border-amber-400 bg-amber-950/30" : "border-slate-800 bg-slate-950"}` },
        React.createElement("div", { className: "font-bold text-white" }, "Coach Pro (Up to 20 Athletes)"),
        React.createElement("div", { className: "text-amber-300 font-extrabold text-sm mt-0.5" }, cycle === "annual" ? "R9,990 / yr" : "R999 / mo"),
        React.createElement("div", { className: "text-[11px] text-slate-400 mt-1" }, "All Squad tools + Unlimited Assistants, Relays, Medical & Force Lab")
      )
    ),
    React.createElement("div", { className: "text-[11px] text-slate-400" },
      "School / Club Program Manager (50–100 athletes): R2,950 – R4,500/mo • ",
      React.createElement("a", { href: "mailto:info@teamfast.co.za?subject=School%20Program%20Manager%20Plan", className: "text-emerald-400 underline" }, "Request School Onboarding")
    ),
    err && React.createElement("p", { className: "text-rose-400 font-semibold" }, err),
    React.createElement("div", { className: "flex flex-wrap items-center justify-center gap-2.5 pt-1" },
      React.createElement("button", {
        type: "button",
        disabled: loading,
        onClick: startCheckout,
        className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition"
      },
        React.createElement(Crown, { className: "w-4 h-4" }),
        loading ? "Connecting to Payfast..." : `Upgrade ${tier === "coach_pro" ? "Coach Pro" : "Coach Squad"} (${cycle === "annual" ? (tier === "coach_pro" ? "R9,990/yr" : "R7,990/yr") : (tier === "coach_pro" ? "R999/mo" : "R799/mo")})`
      ),
      React.createElement("button", {
        type: "button",
        onClick: onGoToSquad,
        className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition"
      },
        React.createElement(Users, { className: "w-4 h-4 text-emerald-400" }),
        "Back to Free Squad Tab"
      )
    )
  );
}
