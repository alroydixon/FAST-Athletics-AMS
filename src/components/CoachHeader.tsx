"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import FastAthleticsLogo from "./FastAthleticsLogo";
import ThemeToggle from "./ThemeToggle";
import { DISCIPLINE_OPTIONS } from "@/lib/disciplines";
import SuperAdminKeysModal from "./SuperAdminKeysModal";
import CoachAssistantStaffModal from "./CoachAssistantStaffModal";
import CoachMedicalStaffModal from "./CoachMedicalStaffModal";
import {
  UserPlus,
  Users,
  Stethoscope,
  ChevronDown,
  Check,
  Mail,
  UserCog,
  LogOut,
  ShieldCheck,
} from "lucide-react";

export default function CoachHeader({
  coach,
  effectiveCoachId,
  isAssistant,
  activeCount,
  onDigestClick,
  onEditClick,
  onSignOut,
}: {
  coach: any;
  effectiveCoachId: string;
  isAssistant: boolean;
  activeCount: number;
  onDigestClick: () => void;
  onEditClick: () => void;
  onSignOut: () => void;
}) {
  const [copiedRole, setCopiedRole] = useState<"athlete" | "coach" | "medical" | null>(null);
  const [showSuperAdmin, setShowSuperAdmin] = useState(false);
  const [showAssistants, setShowAssistants] = useState(false);
  const [showMedicalStaff, setShowMedicalStaff] = useState(false);
  const [staffMenuOpen, setStaffMenuOpen] = useState(false);

  const disciplineMeta =
    DISCIPLINE_OPTIONS.find((d) => d.id === coach.coaching_discipline) || DISCIPLINE_OPTIONS[0];
  const isSuperAdmin = coach.email?.toLowerCase() === "alroydixon57@gmail.com";

  async function copyInviteLink(targetRole: "athlete" | "coach" | "medical") {
    if (targetRole === "medical") {
      const { data: medOk } = await supabase.rpc("check_medical_staff_seat_available", {
        p_head_coach_id: effectiveCoachId,
      });
      if (medOk === false) {
        alert("Medical Staff seat limit reached for your plan (Coach Starter: 1, Coach Squad: 2, Coach Pro: 3). Upgrade your plan to add more medical staff.");
        return;
      }
    }
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://teamfast.co.za";
    const url = `${origin}/?role=${targetRole}&coach=${encodeURIComponent(effectiveCoachId)}`;
    navigator.clipboard.writeText(url);
    setCopiedRole(targetRole);
    setTimeout(() => setCopiedRole(null), 2500);
  }

  return (
    <>
      <header className="border-b border-slate-800 bg-slate-900/90 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3.5 space-y-3">
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-800/80">
            <FastAthleticsLogo size="sm" />
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border bg-emerald-500/10 border-emerald-500/30 text-emerald-300">
                {isAssistant ? "Assistant Coach Portal" : `Coach Portal • ${disciplineMeta.label}`}
              </span>
              <ThemeToggle />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-slate-800 border-2 border-emerald-500 overflow-hidden flex items-center justify-center font-bold text-sm text-emerald-400 shrink-0">
                {coach.avatar_url ? (
                  <img src={coach.avatar_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  (coach.full_name || "CH").slice(0, 2).toUpperCase()
                )}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-lg font-bold text-emerald-400">
                    Coach Portal • {coach.full_name}
                  </h1>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-semibold">
                    {disciplineMeta.label}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {coach.club_name || "FAST Athletics AMS"} • {activeCount} Active Athletes
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              {isSuperAdmin && (
                <button
                  type="button"
                  onClick={() => setShowSuperAdmin(true)}
                  className="flex items-center gap-1 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 font-bold px-3 py-1.5 rounded-lg"
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Client Keys
                </button>
              )}

              {/* Unified Squad & Staff Pill Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setStaffMenuOpen(!staffMenuOpen)}
                  className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sky-300 font-bold px-3 py-1.5 rounded-lg transition"
                >
                  <Users className="w-3.5 h-3.5 text-emerald-400" />
                  Squad &amp; Staff
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {staffMenuOpen && (
                  <>
                    <div
                      onClick={() => setStaffMenuOpen(false)}
                      className="fixed inset-0 z-30"
                    />
                    <div className="absolute right-0 mt-1.5 w-64 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-1.5 z-40 space-y-1">
                      {!isAssistant && (
                        <>
                          <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Invite Links
                          </div>
                          <button
                            type="button"
                            onClick={() => copyInviteLink("athlete")}
                            className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-slate-800 text-left text-emerald-300 font-semibold"
                          >
                            <span className="flex items-center gap-2">
                              <UserPlus className="w-3.5 h-3.5" />
                              {copiedRole === "athlete" ? "Athlete Invite Copied!" : "Athlete Invite"}
                            </span>
                            {copiedRole === "athlete" && <Check className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => copyInviteLink("coach")}
                            className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-slate-800 text-left text-sky-300 font-semibold"
                          >
                            <span className="flex items-center gap-2">
                              <UserPlus className="w-3.5 h-3.5" />
                              {copiedRole === "coach" ? "Assistant Link Copied!" : "+ Assistant Coach"}
                            </span>
                            {copiedRole === "coach" && <Check className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => copyInviteLink("medical")}
                            className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-slate-800 text-left text-rose-300 font-semibold"
                          >
                            <span className="flex items-center gap-2">
                              <Stethoscope className="w-3.5 h-3.5" />
                              {copiedRole === "medical" ? "Medical Link Copied!" : "+ Medical Staff"}
                            </span>
                            {copiedRole === "medical" && <Check className="w-3.5 h-3.5" />}
                          </button>
                          <div className="border-t border-slate-800 my-1" />
                        </>
                      )}

                      <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Manage Squad Staff
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setStaffMenuOpen(false);
                          setShowAssistants(true);
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-slate-800 text-left text-slate-200 font-semibold"
                      >
                        <Users className="w-3.5 h-3.5 text-sky-400" />
                        Assistant Coaches
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setStaffMenuOpen(false);
                          setShowMedicalStaff(true);
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-slate-800 text-left text-slate-200 font-semibold"
                      >
                        <Stethoscope className="w-3.5 h-3.5 text-rose-400" />
                        Medical Staff
                      </button>
                    </div>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={onDigestClick}
                className="flex items-center gap-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-3 py-1.5 rounded-lg"
              >
                <Mail className="w-3.5 h-3.5" /> Weekly Report
              </button>
              <button
                type="button"
                onClick={onEditClick}
                className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-3 py-1.5 rounded-lg"
              >
                <UserCog className="w-3.5 h-3.5" /> Edit Profile
              </button>
              <button
                type="button"
                onClick={onSignOut}
                className="flex items-center gap-1 text-slate-400 hover:text-white px-2 py-1.5"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {showAssistants && !isAssistant && (
        <CoachAssistantStaffModal
          headCoachId={effectiveCoachId}
          onClose={() => setShowAssistants(false)}
        />
      )}

      {showMedicalStaff && !isAssistant && (
        <CoachMedicalStaffModal
          headCoachId={effectiveCoachId}
          onClose={() => setShowMedicalStaff(false)}
        />
      )}

      {showSuperAdmin && (
        <SuperAdminKeysModal onClose={() => setShowSuperAdmin(false)} />
      )}
    </>
  );
}
