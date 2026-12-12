'use client';

import { useState, useEffect, useMemo } from 'react';
import { supabase } from '@/lib/supabase';
import SuperAdminKeysTab from './SuperAdminKeysTab';
import SuperAdminClientRosterTab from './SuperAdminClientRosterTab';
import SuperAdminIndependentTab from './SuperAdminIndependentTab';
import SuperAdminIndependentCoachesTab from './SuperAdminIndependentCoachesTab';
import SuperAdminAssistantCoachesTab from './SuperAdminAssistantCoachesTab';
import SuperAdminMedicalStaffTab from './SuperAdminMedicalStaffTab';
import SuperAdminSponsorsTab from './SuperAdminSponsorsTab';
import { KeyRound, X, Users, Megaphone, Crown, Stethoscope } from 'lucide-react';

export default function SuperAdminKeysModal({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<'keys' | 'roster' | 'independent' | 'independent_coaches' | 'assistant_coaches' | 'medical_staff' | 'sponsors'>('keys');
  const [keys, setKeys] = useState<any[]>([]);
  const [roster, setRoster] = useState<any[]>([]);
  const [squadLinks, setSquadLinks] = useState<any[]>([]);
  const [assistantLinks, setAssistantLinks] = useState<any[]>([]);
  const [medicalLinks, setMedicalLinks] = useState<any[]>([]);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    fetchKeys();
    fetchRoster();
  }, []);

  async function fetchKeys() {
    const { data, error } = await supabase.rpc('admin_manage_license_keys', { p_action: 'list' });
    if (error) setErr(error.message);
    else setKeys(data || []);
  }

  async function fetchRoster() {
    const { data, error } = await supabase.rpc('admin_get_client_roster');
    if (!error && data) setRoster(data);
    const { data: asstRows } = await supabase.rpc('admin_manage_assistant_links', { p_action: 'list' });
    if (asstRows) {
      setAssistantLinks(asstRows);
      setSquadLinks(asstRows.map((r: any) => ({ assistant_coach_id: r.assistant_id })));
    }
    const { data: medRows } = await supabase.rpc('admin_manage_medical_links', { p_action: 'list' });
    if (medRows) setMedicalLinks(medRows);
  }

  async function createKey(
    clientName: string,
    customCode: string,
    allowedRole: 'manager' | 'coach' | 'any',
    maxUses: number,
    maxCoaches: number,
    maxAthletes: number,
    maxAthleteManagers = 2,
    maxAssistantCoaches = 5
  ): Promise<boolean> {
    setSaving(true);
    setErr('');

    const slug = clientName.trim().toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 14);
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    const finalKey = (customCode.trim() || `${slug}-${rand}`).toUpperCase();

    const { data, error } = await supabase.rpc('admin_manage_license_keys', {
      p_action: 'create',
      p_client_name: clientName.trim(),
      p_license_key: finalKey,
      p_allowed_role: allowedRole,
      p_max_uses: maxUses,
      p_max_coaches: maxCoaches,
      p_max_athletes: maxAthletes,
      p_max_athlete_managers: maxAthleteManagers,
      p_max_assistant_coaches: maxAssistantCoaches,
    });

    setSaving(false);
    if (error) {
      setErr(error.message);
      return false;
    }
    setKeys(data || []);
    return true;
  }

  async function toggleKey(id: string) {
    const { data } = await supabase.rpc('admin_manage_license_keys', { p_action: 'toggle', p_key_id: id });
    if (data) {
      setKeys(data);
      fetchRoster();
    }
  }

  async function updateKeySeats(id: string, maxCoaches: number, maxAthletes: number, maxAthleteManagers = 2, maxAssistantCoaches = 5): Promise<boolean> {
    const { data, error } = await supabase.rpc('admin_manage_license_keys', {
      p_action: 'update_seats',
      p_key_id: id,
      p_max_coaches: maxCoaches,
      p_max_athletes: maxAthletes,
      p_max_athlete_managers: maxAthleteManagers,
      p_max_assistant_coaches: maxAssistantCoaches,
    });
    if (error) {
      setErr(error.message);
      return false;
    }
    if (data) setKeys(data);
    return true;
  }

  async function deleteKey(id: string) {
    const { data, error } = await supabase.rpc('admin_manage_license_keys', {
      p_action: 'delete',
      p_key_id: id,
    });
    if (error) {
      setErr(error.message);
      return;
    }
    if (data) setKeys(data);
  }

  async function toggleUserSuspension(userId: string) {
    const { error } = await supabase.rpc('admin_toggle_user_suspension', { p_user_id: userId });
    if (!error) fetchRoster();
  }

  async function delinkAssistantFromSuperAdmin(assistantId: string, headCoachId: string) {
    const { data } = await supabase.rpc('admin_manage_assistant_links', {
      p_action: 'delink',
      p_assistant_id: assistantId,
      p_head_coach_id: headCoachId,
    });
    if (data) {
      setAssistantLinks(data);
      setSquadLinks(data.map((r: any) => ({ assistant_coach_id: r.assistant_id })));
    }
  }

  async function setIndependentCoachTier(userId: string, tier: string, seatLimit: number) {
    await supabase.rpc("admin_set_independent_coach_tier", {
      p_user_id: userId,
      p_tier: tier,
      p_seat_limit: seatLimit,
    });
    await fetchRoster();
  }

  async function delinkMedicalFromSuperAdmin(medicalId: string) {
    const { data } = await supabase.rpc('admin_manage_medical_links', {
      p_action: 'delink',
      p_medical_id: medicalId,
    });
    if (data) setMedicalLinks(data);
    await fetchRoster();
  }

  async function toggleAthletePro(userId: string) {
    const { error } = await supabase.rpc('admin_toggle_athlete_pro', { p_user_id: userId });
    if (!error) await fetchRoster();
  }

  const independentAthletes = useMemo(
    () => roster.filter((u) => u.role === 'athlete' && !u.coach_id && !u.program_manager_id),
    [roster]
  );

  const independentCoaches = useMemo(() => {
    const linkedAssistantIds = new Set(squadLinks.map((s) => s.assistant_coach_id));
    return roster.filter(
      (u) =>
        u.role === 'coach' &&
        !u.coach_id &&
        !u.program_manager_id &&
        !linkedAssistantIds.has(u.id)
    );
  }, [roster, squadLinks]);

  const seatStats = useMemo(() => {
    const active = roster.filter((u) => !u.is_suspended);
    return {
      totalActive: active.length,
      athletes: active.filter((u) => u.role === 'athlete').length,
      coaches: active.filter((u) => u.role === 'coach').length,
      managers: active.filter((u) => u.role === 'manager').length,
      medical: active.filter((u) => u.role === 'medical').length,
      suspended: roster.filter((u) => u.is_suspended).length,
    };
  }, [roster]);

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 overflow-y-auto">
      <div onClick={(e) => e.stopPropagation()} className="bg-slate-900 border border-amber-500/50 rounded-2xl max-w-3xl w-full p-5 space-y-4 text-xs shadow-2xl my-auto">
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <h3 className="text-base font-bold text-amber-400 flex items-center gap-2">
            <KeyRound className="w-4 h-4" /> Super Admin • License Keys, Seats &amp; Sponsors
          </h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg bg-slate-800 text-slate-300">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
          <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-2">
            <span className="text-[10px] text-slate-400 block">Active Seats</span>
            <strong className="text-base text-emerald-400 font-mono">{seatStats.totalActive}</strong>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-2">
            <span className="text-[10px] text-slate-400 block">Athletes</span>
            <strong className="text-base text-white font-mono">{seatStats.athletes}</strong>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-2">
            <span className="text-[10px] text-slate-400 block">Coaches</span>
            <strong className="text-base text-sky-400 font-mono">{seatStats.coaches}</strong>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-2">
            <span className="text-[10px] text-slate-400 block">Managers</span>
            <strong className="text-base text-amber-300 font-mono">{seatStats.managers}</strong>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-2">
            <span className="text-[10px] text-slate-400 block">Medical</span>
            <strong className="text-base text-rose-300 font-mono">{seatStats.medical}</strong>
          </div>
          <div className="bg-slate-950 border border-rose-500/30 rounded-xl p-2">
            <span className="text-[10px] text-slate-400 block">Suspended</span>
            <strong className="text-base text-rose-400 font-mono">{seatStats.suspended}</strong>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-2">
          <button
            type="button"
            onClick={() => setTab('keys')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition ${
              tab === 'keys' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <KeyRound className="w-3.5 h-3.5" /> Client Keys ({keys.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('roster')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition ${
              tab === 'roster' ? 'bg-emerald-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" /> Client Roster ({roster.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('independent')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition ${
              tab === 'independent' ? 'bg-purple-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <Crown className="w-3.5 h-3.5" /> Independent Athletes ({independentAthletes.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('independent_coaches')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition ${
              tab === 'independent_coaches' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <Crown className="w-3.5 h-3.5" /> Independent Coaches ({independentCoaches.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('assistant_coaches')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition ${
              tab === 'assistant_coaches' ? 'bg-sky-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" /> Assistant Coaches ({assistantLinks.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('medical_staff')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition ${
              tab === 'medical_staff' ? 'bg-rose-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <Stethoscope className="w-3.5 h-3.5" /> Medical Staff ({medicalLinks.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('sponsors')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition ${
              tab === 'sponsors' ? 'bg-sky-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <Megaphone className="w-3.5 h-3.5" /> Sponsor Banners
          </button>
        </div>

        {tab === 'keys' && (
          <SuperAdminKeysTab
            keys={keys}
            err={err}
            saving={saving}
            onCreateKey={createKey}
            onToggleKey={toggleKey}
            onUpdateKeySeats={updateKeySeats}
            onDeleteKey={deleteKey}
          />
        )}
        {tab === 'roster' && (
          <SuperAdminClientRosterTab roster={roster} onToggleSuspension={toggleUserSuspension} />
        )}
        {tab === 'independent' && (
          <SuperAdminIndependentTab
            independentAthletes={independentAthletes}
            onTogglePro={toggleAthletePro}
          />
        )}
        {tab === 'independent_coaches' && (
          <SuperAdminIndependentCoachesTab
            independentCoaches={independentCoaches}
            onSetCoachTier={setIndependentCoachTier}
          />
        )}
        {tab === 'assistant_coaches' && (
          <SuperAdminAssistantCoachesTab
            assistantLinks={assistantLinks}
            onDelink={delinkAssistantFromSuperAdmin}
          />
        )}
        {tab === 'medical_staff' && (
          <SuperAdminMedicalStaffTab
            medicalLinks={medicalLinks}
            onDelink={delinkMedicalFromSuperAdmin}
          />
        )}
        {tab === 'sponsors' && <SuperAdminSponsorsTab />}
      </div>
    </div>
  );
}
