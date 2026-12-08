'use client';

import { useState, useMemo } from 'react';
import { Crown, Search, UserCheck } from 'lucide-react';

export default function SuperAdminIndependentTab({
  independentAthletes,
  onTogglePro,
}: {
  independentAthletes: any[];
  onTogglePro: (userId: string) => Promise<void>;
}) {
  const [query, setQuery] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return independentAthletes;
    return independentAthletes.filter(
      (u) =>
        (u.full_name || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        (u.coaching_discipline || '').toLowerCase().includes(q)
    );
  }, [independentAthletes, query]);

  const proCount = independentAthletes.filter((u) => u.is_pro).length;

  async function handleToggle(userId: string) {
    setBusyId(userId);
    await onTogglePro(userId);
    setBusyId(null);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950 border border-slate-800 rounded-xl p-3">
        <div className="flex items-center gap-3 text-[11px]">
          <span className="text-slate-300">
            Total Solo Athletes: <strong className="text-white font-mono">{independentAthletes.length}</strong>
          </span>
          <span className="text-amber-300 font-semibold">
            Pro Active: <strong className="font-mono">{proCount}</strong>
          </span>
          <span className="text-slate-400">
            Free Tier: <strong className="text-white font-mono">{independentAthletes.length - proCount}</strong>
          </span>
        </div>

        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search independent athlete..."
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-8 pr-2.5 py-1 text-white"
          />
        </div>
      </div>

      <div className="space-y-2 max-h-72 overflow-y-auto">
        {filtered.length === 0 ? (
          <p className="text-slate-400 text-center py-6">No independent athletes found.</p>
        ) : (
          filtered.map((u) => {
            const isPro = Boolean(u.is_pro);
            const isBusy = busyId === u.id;
            return (
              <div
                key={u.id}
                className={`rounded-xl p-3 border flex flex-wrap items-center justify-between gap-2 ${
                  isPro
                    ? 'bg-emerald-950/25 border-emerald-500/40'
                    : 'bg-slate-950 border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <strong className="text-white text-sm">{u.full_name || 'Unnamed Athlete'}</strong>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        isPro
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {isPro ? <><Crown className="w-3 h-3" /> PRO (Ad-Free)</> : 'FREE TIER'}
                    </span>
                    {u.coaching_discipline && (
                      <span className="text-[10px] uppercase text-slate-400">{u.coaching_discipline}</span>
                    )}
                  </div>
                  {u.email && <p className="text-[11px] text-slate-400 mt-0.5">{u.email}</p>}
                </div>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleToggle(u.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition ${
                    isPro
                      ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                  }`}
                >
                  {isPro ? (
                    <><UserCheck className="w-3.5 h-3.5 text-emerald-400" /> {isBusy ? 'Updating...' : 'Revert to Free'}</>
                  ) : (
                    <><Crown className="w-3.5 h-3.5" /> {isBusy ? 'Activating...' : 'Enable Pro'}</>
                  )}
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
