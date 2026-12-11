'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

export default function SuperAdminCreateKeyForm({
  err,
  saving,
  onCreateKey,
}: {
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
}) {
  const [clientName, setClientName] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [allowedRole, setAllowedRole] = useState<'manager' | 'coach' | 'any'>('manager');
  const [maxUses, setMaxUses] = useState(1);
  const [maxCoaches, setMaxCoaches] = useState(5);
  const [maxAthleteManagers, setMaxAthleteManagers] = useState(2);
  const [maxAssistantCoaches, setMaxAssistantCoaches] = useState(5);
  const [maxAthletes, setMaxAthletes] = useState(30);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!clientName.trim()) return;
    const ok = await onCreateKey(clientName, customCode, allowedRole, maxUses, maxCoaches, maxAthletes, maxAthleteManagers, maxAssistantCoaches);
    if (ok) {
      setClientName('');
      setCustomCode('');
    }
  }

  return (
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
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={allowedRole}
            onChange={(e) => {
              const val = e.target.value as any;
              setAllowedRole(val);
              if (val === 'coach') setMaxAthletes(30);
              else setMaxAthletes(120);
            }}
            className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
          >
            <option value="manager">Program Manager (Multi-Coach)</option>
            <option value="coach">Head Coach (Single Squad)</option>
            <option value="any">Any Admin Role</option>
          </select>

          <label className="text-slate-400 flex items-center gap-1">
            Key Uses:
            <input type="number" min={1} max={50} value={maxUses} onChange={(e) => setMaxUses(Number(e.target.value))} className="w-12 bg-slate-800 border border-slate-700 rounded px-1.5 py-1 text-white" />
          </label>

          {allowedRole !== 'coach' && (
            <>
              <label className="text-sky-300 flex items-center gap-1 font-semibold">
                Coach Seats:
                <input type="number" min={1} max={100} value={maxCoaches} onChange={(e) => setMaxCoaches(Number(e.target.value))} className="w-14 bg-slate-800 border border-sky-500/40 rounded px-1.5 py-1 text-white" />
              </label>
              <label className="text-purple-300 flex items-center gap-1 font-semibold">
                Ath. Mgr Seats:
                <input type="number" min={0} max={25} value={maxAthleteManagers} onChange={(e) => setMaxAthleteManagers(Number(e.target.value))} className="w-14 bg-slate-800 border border-purple-500/40 rounded px-1.5 py-1 text-white" />
              </label>
              <label className="text-cyan-300 flex items-center gap-1 font-semibold">
                Asst. Coach Seats:
                <input type="number" min={0} max={50} value={maxAssistantCoaches} onChange={(e) => setMaxAssistantCoaches(Number(e.target.value))} className="w-14 bg-slate-800 border border-cyan-500/40 rounded px-1.5 py-1 text-white" />
              </label>
            </>
          )}

          <label className="text-emerald-300 flex items-center gap-1 font-semibold">
            Athlete Seats:
            <input type="number" min={1} max={1000} value={maxAthletes} onChange={(e) => setMaxAthletes(Number(e.target.value))} className="w-16 bg-slate-800 border border-emerald-500/40 rounded px-1.5 py-1 text-white" />
          </label>
        </div>

        <button disabled={saving} type="submit" className="inline-flex items-center gap-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-3.5 py-1.5 rounded-lg">
          <Plus className="w-3.5 h-3.5" /> {saving ? 'Generating...' : 'Generate Key'}
        </button>
      </div>
      {err && <p className="text-rose-400">{err}</p>}
    </form>
  );
}
