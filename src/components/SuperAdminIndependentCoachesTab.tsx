"use client";
import React, { useState } from "react";
import { Search, Users, Stethoscope, UserPlus } from "lucide-react";

type CoachTierOption = "free" | "coach_starter" | "coach_squad" | "coach_pro";

const TIER_PILLS: { id: CoachTierOption; label: string; defaultSeats: number; maxSeats: number; medSeats: number; asstSeats: number; activeClass: string }[] = [
  { id: "free", label: "Free Tier", defaultSeats: 5, maxSeats: 5, medSeats: 0, asstSeats: 0, activeClass: "bg-slate-600 text-white" },
  { id: "coach_starter", label: "Starter (R375)", defaultSeats: 5, maxSeats: 15, medSeats: 1, asstSeats: 0, activeClass: "bg-sky-400 text-slate-950" },
  { id: "coach_squad", label: "Squad (R975)", defaultSeats: 15, maxSeats: 25, medSeats: 2, asstSeats: 1, activeClass: "bg-emerald-400 text-slate-950" },
  { id: "coach_pro", label: "Pro (R1,650)", defaultSeats: 30, maxSeats: 50, medSeats: 3, asstSeats: 2, activeClass: "bg-amber-400 text-slate-950" },
];

export default function SuperAdminIndependentCoachesTab({
  independentCoaches,
  onSetCoachTier,
}: {
  independentCoaches: any[];
  onSetCoachTier: (userId: string, tier: CoachTierOption, seatLimit: number) => Promise<void>;
}) {
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [seatDrafts, setSeatDrafts] = useState<Record<string, number>>({});

  const filtered = independentCoaches.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      (c.full_name || "").toLowerCase().includes(q) ||
      (c.email || "").toLowerCase().includes(q) ||
      (c.coaching_discipline || "").toLowerCase().includes(q)
    );
  });

  function resolveCurrentTier(c: any): CoachTierOption {
    if (!c.is_pro) return "free";
    if (c.subscription_tier === "coach_pro") return "coach_pro";
    if (c.subscription_tier === "coach_squad") return "coach_squad";
    return "coach_starter";
  }

  function resolveSeats(c: any, tier: CoachTierOption): number {
    if (seatDrafts[c.id] !== undefined) return seatDrafts[c.id];
    if (c.is_pro && Number(c.athlete_seat_limit) > 0) return Number(c.athlete_seat_limit);
    const meta = TIER_PILLS.find((t) => t.id === tier);
    return meta ? meta.defaultSeats : 5;
  }

  async function handleSelectTier(c: any, nextTier: CoachTierOption) {
    const meta = TIER_PILLS.find((t) => t.id === nextTier)!;
    const nextSeats = meta.defaultSeats;
    setSeatDrafts((prev) => ({ ...prev, [c.id]: nextSeats }));
    setBusyId(c.id);
    await onSetCoachTier(c.id, nextTier, nextSeats);
    setBusyId(null);
  }

  async function handleSaveSeats(c: any, currentTier: CoachTierOption) {
    const seats = resolveSeats(c, currentTier);
    setBusyId(c.id);
    await onSetCoachTier(c.id, currentTier, seats);
    setBusyId(null);
  }

  const paidCount = independentCoaches.filter((c) => c.is_pro).length;
  const freeCount = independentCoaches.length - paidCount;

  return React.createElement("div", { className: "space-y-3 text-xs" },
    React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" },
      React.createElement("div", { className: "flex items-center gap-3 text-slate-300" },
        React.createElement("span", null, "Total Solo Coaches: ", React.createElement("strong", { className: "text-white" }, independentCoaches.length)),
        React.createElement("span", { className: "text-emerald-400 font-semibold" }, `Paid Active: ${paidCount}`),
        React.createElement("span", { className: "text-slate-400" }, `Free Tier: ${freeCount}`)
      ),
      React.createElement("div", { className: "relative w-full sm:w-64" },
        React.createElement(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" }),
        React.createElement("input", {
          type: "text",
          placeholder: "Search independent coach...",
          value: query,
          onChange: (e: any) => setQuery(e.target.value),
          className: "w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
        })
      )
    ),
    filtered.length === 0
      ? React.createElement("p", { className: "py-8 text-center text-slate-500" }, "No independent coaches found.")
      : React.createElement("div", { className: "divide-y divide-slate-800 bg-slate-950 border border-slate-800 rounded-xl" },
          filtered.map((c) => {
            const currentTier = resolveCurrentTier(c);
            const tierMeta = TIER_PILLS.find((t) => t.id === currentTier)!;
            const currentSeats = resolveSeats(c, currentTier);
            const isBusy = busyId === c.id;

            return React.createElement("div", { key: c.id, className: "p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3" },
              React.createElement("div", null,
                React.createElement("div", { className: "flex flex-wrap items-center gap-2" },
                  React.createElement("strong", { className: "text-sm text-white" }, c.full_name),
                  React.createElement("span", {
                    className: `text-[10px] px-2 py-0.5 rounded font-bold uppercase ${tierMeta.activeClass}`
                  }, tierMeta.label),
                  React.createElement("span", { className: "text-[10px] px-2 py-0.5 rounded bg-slate-800 text-emerald-300 uppercase font-semibold" },
                    c.coaching_discipline || "sprints"
                  ),
                  React.createElement("span", { className: "text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 font-mono inline-flex items-center gap-1" },
                    React.createElement(Users, { className: "w-3 h-3 text-sky-400" }),
                    `${currentSeats} Athletes`
                  ),
                  React.createElement("span", { className: "text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-rose-500/30 text-rose-300 font-mono inline-flex items-center gap-1" },
                    React.createElement(Stethoscope, { className: "w-3 h-3 text-rose-400" }),
                    `${tierMeta.medSeats} Med Staff`
                  ),
                  React.createElement("span", { className: "text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-cyan-500/30 text-cyan-300 font-mono inline-flex items-center gap-1" },
                    React.createElement(UserPlus, { className: "w-3 h-3 text-cyan-400" }),
                    `${tierMeta.asstSeats} Asst`
                  )
                ),
                React.createElement("span", { className: "text-slate-400 block mt-0.5" }, c.email || "")
              ),

              React.createElement("div", { className: "flex flex-wrap items-center gap-2" },
                React.createElement("div", { className: "inline-flex flex-wrap gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800" },
                  TIER_PILLS.map((pill) =>
                    React.createElement("button", {
                      key: pill.id,
                      type: "button",
                      disabled: isBusy,
                      onClick: () => handleSelectTier(c, pill.id),
                      className: `px-2.5 py-1 rounded-md font-bold text-[11px] transition ${currentTier === pill.id ? pill.activeClass : "text-slate-400 hover:text-white"}`
                    }, pill.label)
                  )
                ),
                currentTier !== "free" && React.createElement("div", { className: "inline-flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1" },
                  React.createElement("span", { className: "text-[10px] text-slate-400" }, "Seats:"),
                  React.createElement("input", {
                    type: "number",
                    min: 5,
                    max: tierMeta.maxSeats,
                    value: currentSeats,
                    onChange: (e: any) => setSeatDrafts((prev) => ({ ...prev, [c.id]: Number(e.target.value) })),
                    className: "w-12 bg-slate-800 border border-slate-700 rounded px-1.5 py-0.5 text-white font-mono text-center"
                  }),
                  React.createElement("button", {
                    type: "button",
                    disabled: isBusy,
                    onClick: () => handleSaveSeats(c, currentTier),
                    className: "px-2 py-0.5 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[11px]"
                  }, isBusy ? "..." : "Save")
                )
              )
            );
          })
        )
  );
}
