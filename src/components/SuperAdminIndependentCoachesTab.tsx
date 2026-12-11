"use client";
import React, { useState } from "react";
import { Crown, Search } from "lucide-react";

export default function SuperAdminIndependentCoachesTab({
  independentCoaches,
  onTogglePro,
}: {
  independentCoaches: any[];
  onTogglePro: (userId: string) => Promise<void>;
}) {
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = independentCoaches.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      (c.full_name || "").toLowerCase().includes(q) ||
      (c.email || "").toLowerCase().includes(q) ||
      (c.coaching_discipline || "").toLowerCase().includes(q)
    );
  });

  const proCount = independentCoaches.filter((c) => c.is_pro).length;
  const freeCount = independentCoaches.length - proCount;

  async function handleToggle(id: string) {
    setBusyId(id);
    await onTogglePro(id);
    setBusyId(null);
  }

  return React.createElement("div", { className: "space-y-3 text-xs" },
    React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" },
      React.createElement("div", { className: "flex items-center gap-3 text-slate-300" },
        React.createElement("span", null, "Total Solo Coaches: ", React.createElement("strong", { className: "text-white" }, independentCoaches.length)),
        React.createElement("span", { className: "text-emerald-400 font-semibold" }, `Pro Active: ${proCount}`),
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
          filtered.map((c) =>
            React.createElement("div", { key: c.id, className: "p-3 flex flex-wrap items-center justify-between gap-3" },
              React.createElement("div", null,
                React.createElement("div", { className: "flex items-center gap-2" },
                  React.createElement("strong", { className: "text-sm text-white" }, c.full_name),
                  React.createElement("span", {
                    className: `text-[10px] px-2 py-0.5 rounded font-bold uppercase ${c.is_pro ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-slate-300"}`
                  }, c.is_pro ? "PRO COACH" : "FREE TIER"),
                  React.createElement("span", { className: "text-[10px] px-2 py-0.5 rounded bg-slate-800 text-emerald-300 uppercase" },
                    c.coaching_discipline || "sprints"
                  )
                ),
                React.createElement("span", { className: "text-slate-400 block mt-0.5" }, c.email || "")
              ),
              React.createElement("button", {
                type: "button",
                disabled: busyId === c.id,
                onClick: () => handleToggle(c.id),
                className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition ${c.is_pro ? "bg-slate-800 hover:bg-rose-950 text-rose-300 border border-rose-800/60" : "bg-emerald-500 hover:bg-emerald-400 text-slate-950"}`
              },
                React.createElement(Crown, { className: "w-3.5 h-3.5" }),
                busyId === c.id ? "Updating..." : c.is_pro ? "Revoke Pro" : "Enable Pro"
              )
            )
          )
        )
  );
}
