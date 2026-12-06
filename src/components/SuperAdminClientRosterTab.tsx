'use client';

import { useState, useMemo } from 'react';
import { Search, ShieldAlert } from 'lucide-react';

export default function SuperAdminClientRosterTab({
  roster,
  onToggleSuspension,
}: {
  roster: any[];
  onToggleSuspension: (userId: string) => void;
}) {
  const [search, setSearch] = useState('');

  const filteredRoster = useMemo(() => {
    const q = search.trim().toLowerCase();
    return roster.filter(
      (u) =>
        !q ||
        (u.full_name || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        (u.role || '').toLowerCase().includes(q)
    );
  }, [roster, search]);

  return (
    <div className="space-y-2.5">
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by school, coach, athlete, email, or role..."
          className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-2 text-white"
        />
      </div>

      <div className="space-y-1.5 max-h-72 overflow-y-auto">
        {filteredRoster.map((u) => (
          <div
            key={u.id}
            className="bg-slate-950 border border-slate-800 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2"
          >
            <div>
              <div className="flex items-center gap-2">
                <strong className="text-white">{u.full_name || 'Unnamed User'}</strong>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 uppercase text-[10px] font-bold">
                  {u.role}
                </span>
                {(u.role === 'manager' || u.role === 'coach') && (
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-mono text-[10px]">
                    {u.athlete_count} athletes{u.role === 'manager' ? ` • ${u.staff_count} staff` : ''}
                  </span>
                )}
                {u.is_suspended && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-950 text-rose-300 font-bold text-[10px]">
                    <ShieldAlert className="w-3 h-3" /> Suspended
                  </span>
                )}
              </div>
              <span className="text-[11px] text-slate-400">{u.email}</span>
            </div>

            {u.email !== 'alroydixon57@gmail.com' && (
              <button
                type="button"
                onClick={() => onToggleSuspension(u.id)}
                className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition ${
                  u.is_suspended
                    ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                    : 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/30'
                }`}
              >
                {u.is_suspended ? 'Reactivate' : 'Suspend'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
