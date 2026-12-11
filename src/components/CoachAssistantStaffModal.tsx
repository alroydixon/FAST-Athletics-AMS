"use client";
import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Users, UserMinus, UserPlus, Check, X } from "lucide-react";

export default function CoachAssistantStaffModal({
  headCoachId,
  onClose,
}: {
  headCoachId: string;
  onClose: () => void;
}) {
  const [assistants, setAssistants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [delinkingId, setDelinkingId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function loadAssistants() {
    setLoading(true);
    const { data } = await supabase.rpc("head_coach_manage_assistants", { p_action: "list" });
    setAssistants(data || []);
    setLoading(false);
  }

  useEffect(() => {
    loadAssistants();
  }, []);

  async function delinkAssistant(a: any) {
    if (!window.confirm(`Delink Assistant Coach ${a.full_name} from your discipline squad? They will immediately lose access to your athletes.`)) return;
    setDelinkingId(a.assistant_id);
    const { data } = await supabase.rpc("head_coach_manage_assistants", {
      p_action: "delink",
      p_assistant_id: a.assistant_id,
    });
    if (data) setAssistants(data);
    setDelinkingId(null);
  }

  function copyInvite() {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://teamfast.co.za";
    navigator.clipboard.writeText(`${origin}/?role=coach&coach=${encodeURIComponent(headCoachId)}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return React.createElement("div", { onClick: onClose, className: "fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" },
    React.createElement("div", { onClick: (e: any) => e.stopPropagation(), className: "bg-slate-900 border border-sky-500/40 rounded-2xl max-w-lg w-full p-5 space-y-4 text-xs shadow-2xl" },
      React.createElement("div", { className: "flex items-center justify-between border-b border-slate-800 pb-3" },
        React.createElement("h3", { className: "text-sm font-bold text-sky-300 flex items-center gap-2" },
          React.createElement(Users, { className: "w-4 h-4" }),
          `Assistant Coaches (${assistants.length})`
        ),
        React.createElement("div", { className: "flex items-center gap-2" },
          React.createElement("button", { type: "button", onClick: copyInvite, className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-semibold" },
            copied ? React.createElement(Check, { className: "w-3.5 h-3.5" }) : React.createElement(UserPlus, { className: "w-3.5 h-3.5" }),
            copied ? "Invite Copied" : "+ Copy Invite"
          ),
          React.createElement("button", { type: "button", onClick: onClose, className: "p-1.5 rounded-lg bg-slate-800 text-slate-300" },
            React.createElement(X, { className: "w-4 h-4" })
          )
        )
      ),
      loading
        ? React.createElement("p", { className: "py-6 text-center text-slate-400" }, "Loading assistant coaches...")
        : assistants.length === 0
        ? React.createElement("p", { className: "py-6 text-center text-slate-400" }, "No assistant coaches are currently linked to your discipline squad.")
        : React.createElement("div", { className: "divide-y divide-slate-800" },
            assistants.map((a) =>
              React.createElement("div", { key: a.assistant_id, className: "py-3 flex items-center justify-between gap-3" },
                React.createElement("div", null,
                  React.createElement("strong", { className: "text-white block" }, a.full_name),
                  React.createElement("span", { className: "text-slate-400" }, a.email || "Linked Assistant Coach")
                ),
                React.createElement("button", {
                  type: "button",
                  disabled: delinkingId === a.assistant_id,
                  onClick: () => delinkAssistant(a),
                  className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 border border-rose-700/60 text-rose-200 font-semibold transition"
                },
                  React.createElement(UserMinus, { className: "w-3.5 h-3.5" }),
                  delinkingId === a.assistant_id ? "Delinking..." : "Delink"
                )
              )
            )
          )
    )
  );
}
