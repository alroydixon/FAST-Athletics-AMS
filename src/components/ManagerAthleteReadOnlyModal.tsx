'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import AthletePassportModal from './AthletePassportModal';

import { formatMark } from '@/lib/disciplines';
import { X, Award } from 'lucide-react';

export default function ManagerAthleteReadOnlyModal({
  athlete,
  races,
  wellness = [],
  medical = [],
  clubName = 'FAST Athletics Program',
  discipline,
  onClose,
}: {
  athlete: any;
  races: any[];
  wellness?: any[];
  medical?: any[];
  clubName?: string;
  discipline: string;
  onClose: () => void;
}) {
  const [showPassport, setShowPassport] = useState(false);
  const [loadingPassport, setLoadingPassport] = useState(false);
  const [tests, setTests] = useState<any[]>([]);
  const [sessions, setSessions] = useState<any[]>([]);

  async function openSelectionPassport() {
    setLoadingPassport(true);
    const [tRes, sRes] = await Promise.all([
      supabase.from('fitness_tests').select('*').eq('athlete_id', athlete.id).order('test_date', { ascending: true }),
      supabase.from('training_sessions').select('*, training_runs(*)').eq('athlete_id', athlete.id).order('session_date', { ascending: true }),
    ]);
    setTests(tRes.data || []);
    setSessions(sRes.data || []);
    setLoadingPassport(false);
    setShowPassport(true);
  }

  if (showPassport) {
    return (
      <AthletePassportModal
        athlete={athlete}
        discipline={discipline}
        clubName={clubName}
        races={races}
        tests={tests}
        sessions={sessions}
        wellness={wellness}
        medical={medical}
        onClose={() => setShowPassport(false)}
      />
    );
  }
  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-5 space-y-4 text-xs max-h-[85vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <div>
            <h4 className="text-base font-bold text-emerald-400">{athlete.full_name} — Read-Only Profile</h4>
            <p className="text-slate-400">
              {athlete.grade || ''} {athlete.age ? `• ${athlete.age} yrs` : ''} • {athlete.gender || ''}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" disabled={loadingPassport} onClick={openSelectionPassport} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold transition">
              <Award className="w-3.5 h-3.5" /> {loadingPassport ? 'Loading Passport...' : 'Selection Passport / PDF'}
            </button>
            <button type="button" onClick={onClose} className="p-1.5 rounded-lg bg-slate-800 text-slate-300">
            <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <table className="w-full text-left">
          <thead className="text-slate-400 border-b border-slate-800">
            <tr>
              <th className="py-2">Date</th>
              <th>Event</th>
              <th>Mark / Time</th>
              <th>Wind</th>
              <th>Meet</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {races.slice().reverse().map((r) => (
              <tr key={r.id}>
                <td className="py-2">{r.race_date}</td>
                <td className="font-bold text-emerald-400">{r.event}</td>
                <td className="font-mono font-bold text-white">{formatMark(Number(r.time_seconds), discipline)}</td>
                <td>{r.wind_ms ?? '—'}</td>
                <td className="text-slate-400">{r.meet_name || '—'}</td>
              </tr>
            ))}
            {races.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 text-center text-slate-500">
                  No recorded results for this athlete yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
