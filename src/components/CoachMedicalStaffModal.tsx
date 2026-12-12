"use client";
import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Stethoscope, UserMinus, UserPlus, Check, X } from "lucide-react";

export default function CoachMedicalStaffModal({
  headCoachId,
  onClose,
}: {
  headCoachId: string;
  onClose: () => void;
}) {
  const [medics, setMedics] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [delinkingId, setDelinkingId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function loadMedics() {
    setLoading(true);
    const { data } = await supabase.rpc("head_coach_manage_medical", { p_action: "list" });
    setMedics(data || []);
    setLoading(false);
  }

  useEffect(() => {
    loadMedics();
  }, []);

  async function delinkMedic(m: any) {
    if (!window.confirm(`Delink Medical Staff ${m.medical_name} from your squad?`)) return;
    setDelinkingId(m.medical_id);
    const { data } = await supabase.rpc("head_coach_manage_medical", {
      p_action: "delink",
      p_medical_id: m.medical_id,
    });
    if (data) setMedics(data);
    setDelinkingId(null);
  }

  async function copyInvite() {
    const { data: medOk } = await supabase.rpc("check_medical_staff_seat_available", { p_head_coach_id: headCoachId });
    if (medOk === false) {
      alert("Medical Staff seat limit reached for your plan (Coach Starter: 1, Coach Squad: 2, Coach Pro: 3). Upgrade your plan to add more medical staff.");
      return;
    }
    const origin = typeof window !== "undefined" ? window.location.origin : "https://teamfast.co.za";
    navigator.clipboard.writeText(`${origin}/?role=medical&coach=${encodeURIComponent(headCoachId)}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return React.createElement("div", { onClick: onClose, className: "fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" },
    React.createElement("div", { onClick: (e: any) => e.stopPropagation(), className: "bg-slate-900 border border-rose-500/40 rounded-2xl max-w-lg w-full p-5 space-y-4 text-xs shadow-2xl" },
      React.createElement("div", { className: "flex items-center justify-between border-b border-slate-800 pb-3" },
        React.createElement("h3", { className: "text-sm font-bold text-rose-300 flex items-center gap-2" },
          React.createElement(Stethoscope, { className: "w-4 h-4" }),
          `Medical Staff (${medics.length})`
        ),
        React.createElement("div", { className: "flex items-center gap-2" },
          React.createElement("button", {
            type: "button",
            onClick: copyInvite,
            className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 font-semibold"
          },
            copied ? React.createElement(Check, { className: "w-3.5 h-3.5" }) : React.createElement(UserPlus, { className: "w-3.5 h-3.5" }),
            copied ? "Invite Copied" : "+ Copy Medical Invite"
          ),
          React.createElement("button", { type: "button", onClick: onClose, className: "p-1.5 rounded-lg bg-slate-800 text-slate-300" },
            React.createElement(X, { className: "w-4 h-4" })
          )
        )
      ),
      loading
        ? React.createElement("p", { className: "py-6 text-center text-slate-400" }, "Loading medical staff...")
        : medics.length === 0
        ? React.createElement("p", { className: "py-6 text-center text-slate-500" }, "No Medical Staff linked to your squad yet. Copy the invite link above to onboard your physio or team doctor.")
        : React.createElement("div", { className: "divide-y divide-slate-800 bg-slate-950 border border-slate-800 rounded-xl" },
            medics.map((m) =>
              React.createElement("div", { key: m.medical_id, className: "p-3 flex items-center justify-between gap-2" },
                React.createElement("div", null,
                  React.createElement("strong", { className: "text-white block" }, m.medical_name),
                  m.medical_email && React.createElement("span", { className: "text-slate-400" }, m.medical_email)
                ),
                React.createElement("button", {
                  type: "button",
                  disabled: delinkingId === m.medical_id,
                  onClick: () => delinkMedic(m),
                  className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-950 text-rose-300 border border-rose-800/60 font-bold"
                },
                  React.createElement(UserMinus, { className: "w-3.5 h-3.5" }),
                  delinkingId === m.medical_id ? "..." : "Delink"
                )
              )
            )
          )
    )
  );
}
