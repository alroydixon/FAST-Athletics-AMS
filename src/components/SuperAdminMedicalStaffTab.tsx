"use client";
import React, { useState } from "react";
import { Search, UserMinus, ArrowRight } from "lucide-react";

export default function SuperAdminMedicalStaffTab({
  medicalLinks,
  onDelink,
}: {
  medicalLinks: any[];
  onDelink: (medicalId: string) => Promise<void>;
}) {
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = medicalLinks.filter((row) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      (row.medical_name || "").toLowerCase().includes(q) ||
      (row.medical_email || "").toLowerCase().includes(q) ||
      (row.head_coach_name || "").toLowerCase().includes(q) ||
      (row.program_manager_name || "").toLowerCase().includes(q) ||
      (row.discipline || "").toLowerCase().includes(q)
    );
  });

  async function handleDelink(row: any) {
    if (!window.confirm(`Delink ${row.medical_name} from ${row.head_coach_name}?`)) return;
    setBusyId(row.medical_id);
    await onDelink(row.medical_id);
    setBusyId(null);
  }

  return React.createElement("div", { className: "space-y-3 text-xs" },
    React.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2" },
      React.createElement("div", { className: "text-slate-300" },
        "Medical Staff Accounts: ",
        React.createElement("strong", { className: "text-white" }, medicalLinks.length)
      ),
      React.createElement("div", { className: "relative w-full sm:w-64" },
        React.createElement(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" }),
        React.createElement("input", {
          type: "text",
          placeholder: "Search medic or head coach...",
          value: query,
          onChange: (e: any) => setQuery(e.target.value),
          className: "w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
        })
      )
    ),
    filtered.length === 0
      ? React.createElement("p", { className: "py-8 text-center text-slate-500" }, "No medical staff accounts found.")
      : React.createElement("div", { className: "divide-y divide-slate-800 bg-slate-950 border border-slate-800 rounded-xl" },
          filtered.map((row) =>
            React.createElement("div", { key: row.medical_id, className: "p-3 flex flex-wrap items-center justify-between gap-3" },
              React.createElement("div", { className: "space-y-1" },
                React.createElement("div", { className: "flex flex-wrap items-center gap-2" },
                  React.createElement("strong", { className: "text-sm text-white" }, row.medical_name),
                  React.createElement(ArrowRight, { className: "w-3.5 h-3.5 text-rose-400" }),
                  React.createElement("span", { className: "px-2 py-0.5 rounded bg-rose-500/15 border border-rose-500/30 text-rose-300 font-semibold" },
                    `Head Coach: ${row.head_coach_name}`
                  ),
                  React.createElement("span", { className: "text-[10px] px-2 py-0.5 rounded bg-slate-800 text-emerald-300 uppercase font-semibold" },
                    row.discipline || "sprints"
                  )
                ),
                React.createElement("div", { className: "text-slate-400 flex flex-wrap items-center gap-2" },
                  row.medical_email && React.createElement("span", null, row.medical_email),
                  React.createElement("span", { className: "text-amber-300/90" }, `• Program: ${row.program_manager_name}`)
                )
              ),
              row.head_coach_id && React.createElement("button", {
                type: "button",
                disabled: busyId === row.medical_id,
                onClick: () => handleDelink(row),
                className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-950 text-rose-300 border border-rose-800/60 font-bold transition"
              },
                React.createElement(UserMinus, { className: "w-3.5 h-3.5" }),
                busyId === row.medical_id ? "Delinking..." : "Delink"
              )
            )
          )
        )
  );
}
