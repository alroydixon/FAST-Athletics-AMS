'use client';

import { useState } from 'react';
import SuperAdminCreateKeyForm from './SuperAdminCreateKeyForm';
import { Copy, Check, Power, Pencil, Trash2 } from 'lucide-react';

export default function SuperAdminKeysTab({
  keys,
  err,
  saving,
  onCreateKey,
  onToggleKey,
  onUpdateKeySeats,
  onDeleteKey,
}: {
  keys: any[];
  err: string;
  saving: boolean;
  onCreateKey: (
    clientName: string,
    customCode: string,
    allowedRole: 'manager' | 'coach' | 'any',
    maxUses: number,
    maxCoaches: number,
    maxAthletes: number,
    maxAthleteManagers?: number,
    maxAssistantCoaches?: number
  ) => Promise<boolean>;
  onToggleKey: (id: string) => void;
  onUpdateKeySeats: (id: string, maxCoaches: number, maxAthletes: number, maxAthleteManagers?: number, maxAssistantCoaches?: number) => Promise<boolean>;
  onDeleteKey: (id: string) => void;
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCoaches, setEditCoaches] = useState(5);
  const [editAthMgrs, setEditAthMgrs] = useState(2);
  const [editAsstCoaches, setEditAsstCoaches] = useState(5);
  const [editAthletes, setEditAthletes] = useState(30);

  function startEdit(k: any) {
    setEditingId(k.id);
    setEditCoaches(k.max_coaches ?? 5);
    setEditAthMgrs(k.max_athlete_managers ?? 2);
    setEditAsstCoaches(k.max_assistant_coaches ?? 5);
    setEditAthletes(k.max_athletes ?? 30);
  }

  async function saveEdit(id: string) {
    const ok = await onUpdateKeySeats(id, editCoaches, editAthletes, editAthMgrs, editAsstCoaches);
    if (ok) setEditingId(null);
  }

  function copyWhatsAppInvite(k: any) {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://teamfast.co.za';
    const roleParam = k.allowed_role === 'any' ? 'manager' : k.allowed_role;
    const link = `${origin}/?role=${roleParam}&key=${encodeURIComponent(k.license_key)}`;
    const capText =
      k.allowed_role === 'coach'
        ? `Includes up to ${k.max_athletes ?? 30} athlete seats.`
        : `Includes up to ${k.max_coaches ?? 5} coach seats & ${k.max_athletes ?? 30} athlete seats.`;

    const msg =
      `Welcome to FAST Athletics AMS (${k.client_name})!\n` +
      `${capText}\n\n` +
      `Click your private onboarding link below to create your account (your license key is pre-filled):\n` +
      `${link}\n\n` +
      `License Key: ${k.license_key}`;

    navigator.clipboard.writeText(msg);
    setCopiedId(k.id);
    setTimeout(() => setCopiedId(null), 2500);
  }

  return (
    <>
      <SuperAdminCreateKeyForm err={err} saving={saving} onCreateKey={onCreateKey} />

      <div className="space-y-2 max-h-72 overflow-y-auto">
        {keys.map((k) => (
          <div key={k.id} className="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <strong className="text-white">{k.client_name}</strong>
                  <span className="font-mono text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded">{k.license_key}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${k.is_active ? 'bg-emerald-950 text-emerald-300' : 'bg-rose-950 text-rose-300'}`}>
                    {k.is_active ? `Active (${k.times_used}/${k.max_uses} used)` : 'Disabled'}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5 flex flex-wrap gap-2">
                  <span className="capitalize">Role: {k.allowed_role}</span>
                  {k.allowed_role !== 'coach' && (
                    <>
                      <span className="text-sky-300 font-semibold">• Max Coaches: {k.max_coaches ?? 5}</span>
                      <span className="text-purple-300 font-semibold">• Max Ath. Mgrs: {k.max_athlete_managers ?? 2}</span>
                      <span className="text-cyan-300 font-semibold">• Max Asst. Coaches: {k.max_assistant_coaches ?? 5}</span>
                    </>
                  )}
                  <span className="text-emerald-300 font-semibold">• Max Athletes: {k.max_athletes ?? 30}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => copyWhatsAppInvite(k)} className="inline-flex items-center gap-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-2.5 py-1 rounded-lg">
                  {copiedId === k.id ? <><Check className="w-3 h-3" /> Copied!</> : <><Copy className="w-3 h-3" /> Copy Invite</>}
                </button>
                <button type="button" onClick={() => (editingId === k.id ? setEditingId(null) : startEdit(k))} title="Edit Coach / Athlete Seats" className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300">
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button type="button" onClick={() => onToggleKey(k.id)} title="Enable / Disable Key" className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300">
                  <Power className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Delete license key "${k.license_key}" for ${k.client_name}?`)) {
                      onDeleteKey(k.id);
                    }
                  }}
                  title="Delete Key"
                  className="p-1.5 rounded-lg bg-rose-950/70 hover:bg-rose-900 text-rose-300"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {editingId === k.id && (
              <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-900/70 p-2 rounded-lg">
                <div className="flex flex-wrap items-center gap-3">
                  {k.allowed_role !== 'coach' && (
                    <>
                      <label className="text-sky-300 flex items-center gap-1 font-semibold">
                        Max Coaches:
                        <input type="number" min={1} max={100} value={editCoaches} onChange={(e) => setEditCoaches(Number(e.target.value))} className="w-16 bg-slate-800 border border-sky-500/40 rounded px-2 py-1 text-white" />
                      </label>
                      <label className="text-purple-300 flex items-center gap-1 font-semibold">
                        Max Ath. Mgrs:
                        <input type="number" min={0} max={25} value={editAthMgrs} onChange={(e) => setEditAthMgrs(Number(e.target.value))} className="w-16 bg-slate-800 border border-purple-500/40 rounded px-2 py-1 text-white" />
                      </label>
                      <label className="text-cyan-300 flex items-center gap-1 font-semibold">
                        Max Asst. Coaches:
                        <input type="number" min={0} max={50} value={editAsstCoaches} onChange={(e) => setEditAsstCoaches(Number(e.target.value))} className="w-16 bg-slate-800 border border-cyan-500/40 rounded px-2 py-1 text-white" />
                      </label>
                    </>
                  )}
                  <label className="text-emerald-300 flex items-center gap-1 font-semibold">
                    Max Athletes:
                    <input type="number" min={1} max={1000} value={editAthletes} onChange={(e) => setEditAthletes(Number(e.target.value))} className="w-20 bg-slate-800 border border-emerald-500/40 rounded px-2 py-1 text-white" />
                  </label>
                </div>
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => saveEdit(k.id)} className="px-2.5 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold">
                    Save Seats
                  </button>
                  <button type="button" onClick={() => setEditingId(null)} className="px-2 py-1 rounded bg-slate-800 text-slate-300">
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
