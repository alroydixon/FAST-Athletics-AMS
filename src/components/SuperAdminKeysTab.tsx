'use client';

import { useState } from 'react';
import { Copy, Check, Plus, Power } from 'lucide-react';

export default function SuperAdminKeysTab({
  keys,
  err,
  saving,
  onCreateKey,
  onToggleKey,
}: {
  keys: any[];
  err: string;
  saving: boolean;
  onCreateKey: (clientName: string, customCode: string, allowedRole: 'manager' | 'coach' | 'any', maxUses: number) => Promise<boolean>;
  onToggleKey: (id: string) => void;
}) {
  const [clientName, setClientName] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [allowedRole, setAllowedRole] = useState<'manager' | 'coach' | 'any'>('manager');
  const [maxUses, setMaxUses] = useState(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!clientName.trim()) return;
    const ok = await onCreateKey(clientName, customCode, allowedRole, maxUses);
    if (ok) {
      setClientName('');
      setCustomCode('');
    }
  }

  function copyWhatsAppInvite(k: any) {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://vercel.app';
    const roleParam = k.allowed_role === 'any' ? 'manager' : k.allowed_role;
    const link = `${origin}/?role=${roleParam}&key=${encodeURIComponent(k.license_key)}`;
    const msg =
      `Welcome to FAST Athletics AMS (${k.client_name})!\n\n` +
      `Click your private onboarding link below to create your account (your license key is pre-filled):\n` +
      `${link}\n\n` +
      `License Key: ${k.license_key}`;

    navigator.clipboard.writeText(msg);
    setCopiedId(k.id);
    setTimeout(() => setCopiedId(null), 2500);
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <input
            required
            type="text"
            placeholder="Client / School Name (e.g. Paarl Boys High)"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
          />
          <input
            type="text"
            placeholder="Custom Key (Optional — auto-generates)"
            value={customCode}
            onChange={(e) => setCustomCode(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 font-mono uppercase text-amber-300"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <select value={allowedRole} onChange={(e) => setAllowedRole(e.target.value as any)} className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white">
              <option value="manager">Program Manager (Multi-Coach)</option>
              <option value="coach">Head Coach (Single Squad)</option>
              <option value="any">Any Admin Role</option>
            </select>
            <label className="text-slate-400 flex items-center gap-1">
              Max Uses:
              <input type="number" min={1} max={50} value={maxUses} onChange={(e) => setMaxUses(Number(e.target.value))} className="w-14 bg-slate-800 border border-slate-700 rounded px-2 py-1 text-white" />
            </label>
          </div>

          <button disabled={saving} type="submit" className="inline-flex items-center gap-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-3.5 py-1.5 rounded-lg">
            <Plus className="w-3.5 h-3.5" /> {saving ? 'Generating...' : 'Generate Key'}
          </button>
        </div>
        {err && <p className="text-rose-400">{err}</p>}
      </form>

      <div className="space-y-2 max-h-72 overflow-y-auto">
        {keys.map((k) => (
          <div key={k.id} className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <strong className="text-white">{k.client_name}</strong>
                <span className="font-mono text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded">{k.license_key}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${k.is_active ? 'bg-emerald-950 text-emerald-300' : 'bg-rose-950 text-rose-300'}`}>
                  {k.is_active ? `Active (${k.times_used}/${k.max_uses} used)` : 'Disabled'}
                </span>
              </div>
              <span className="text-[11px] text-slate-400 capitalize">Role: {k.allowed_role}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => copyWhatsAppInvite(k)} className="inline-flex items-center gap-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-2.5 py-1 rounded-lg">
                {copiedId === k.id ? <><Check className="w-3 h-3" /> Copied Invite!</> : <><Copy className="w-3 h-3" /> Copy WhatsApp Invite</>}
              </button>
              <button type="button" onClick={() => onToggleKey(k.id)} title="Enable / Disable Key" className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300">
                <Power className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
