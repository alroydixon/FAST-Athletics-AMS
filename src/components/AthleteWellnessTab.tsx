'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { getReadinessStatus } from '@/lib/biomechanics';
import AnatomicalBodySelector, { PainStage, STAGE_META } from './AnatomicalBodySelector';
import AthleteHealthSyncCard from './AthleteHealthSyncCard';

function getLocalTodayIso(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

const SLIDERS = [
  { key: 'sleep', label: 'Sleep Quality (1 = Poor, 10 = Deep/Rested)' },
  { key: 'fatigue', label: 'Energy / Freshness (1 = Exhausted, 10 = Full Energy)' },
  { key: 'soreness', label: 'Muscle Freshness (1 = Very Sore, 10 = Pain-Free)' },
  { key: 'stress', label: 'Stress Level (1 = High Stress, 10 = Calm)' },
  { key: 'mood', label: 'Mood & Motivation (1 = Low, 10 = Fired Up)' },
] as const;

export default function AthleteWellnessTab({
  athleteId,
  logs,
  onSaved,
}: {
  athleteId: string;
  logs: any[];
  onSaved: () => void;
}) {
  const [logDate, setLogDate] = useState(getLocalTodayIso());
  const [sleep, setSleep] = useState(8);
  const [fatigue, setFatigue] = useState(8);
  const [soreness, setSoreness] = useState(8);
  const [stress, setStress] = useState(8);
  const [mood, setMood] = useState(8);
  const [zoneStages, setZoneStages] = useState<Record<string, PainStage>>({});
  const [painNote, setPainNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const composite = sleep + fatigue + soreness + stress + mood;
  const status = getReadinessStatus(composite);

  const values: Record<string, number> = { sleep, fatigue, soreness, stress, mood };
  const setters: Record<string, (v: number) => void> = {
    sleep: setSleep,
    fatigue: setFatigue,
    soreness: setSoreness,
    stress: setStress,
    mood: setMood,
  };

  function cycleZone(zone: string) {
    setZoneStages((prev) => {
      const cur = prev[zone];
      const next = { ...prev };
      if (!cur) next[zone] = 1;
      else if (cur === 1) next[zone] = 2;
      else if (cur === 2) next[zone] = 3;
      else delete next[zone];
      return next;
    });
  }

  async function saveWellness(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    const formattedZones = (Object.entries(zoneStages) as [string, PainStage][]).map(
      ([zone, st]) => `${zone} [${STAGE_META[st].name}]`
    );
    const combinedPain = [...formattedZones, painNote.trim()].filter(Boolean).join(', ') || null;

    const { error } = await supabase.from('wellness_logs').upsert(
      {
        athlete_id: athleteId,
        log_date: logDate,
        sleep_quality: sleep,
        fatigue_level: fatigue,
        muscle_soreness: soreness,
        stress_level: stress,
        mood: mood,
        pain_location: combinedPain,
      },
      { onConflict: 'athlete_id,log_date' }
    );

    setSaving(false);
    if (error) {
      setFeedback({ type: 'err', text: `Could not save check-in: ${error.message}` });
      return;
    }

    setFeedback({ type: 'ok', text: `✓ Morning Check-In Saved for ${logDate} (${composite}/50)!` });
    onSaved();
  }

  return (
    <div className="space-y-6">
      <AthleteHealthSyncCard athleteId={athleteId} onSynced={onSaved} />

      <form onSubmit={saveWellness} className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4 text-xs">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <h3 className="font-bold text-sm text-emerald-400">Daily Morning Readiness Check-In</h3>
          <span className={`px-2.5 py-1 rounded-full border font-semibold ${status.color}`}>{status.label}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-400 mb-1">Check-In Date</label>
            <input
              type="date"
              value={logDate}
              onChange={(e) => setLogDate(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-white"
            />
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 flex items-center justify-between">
            <span className="text-slate-400">Composite Readiness Score</span>
            <strong className="text-base font-mono text-emerald-400">{composite} / 50</strong>
          </div>
        </div>

        <div className="space-y-3">
          {SLIDERS.map(({ key, label }) => (
            <div key={key} className="space-y-1">
              <div className="flex justify-between text-slate-300">
                <span>{label}</span>
                <strong className="font-mono text-emerald-400">{values[key]} / 10</strong>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={values[key]}
                onChange={(e) => setters[key](Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </div>
          ))}
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <span className="block text-slate-300 font-semibold">Tap Any Tight or Sore Body Zone (Optional)</span>
          <AnatomicalBodySelector zoneStages={zoneStages} onCycleZone={cycleZone} onClearAll={() => setZoneStages({})} />
          <input
            type="text"
            placeholder="Additional tightness, niggle, or recovery notes..."
            value={painNote}
            onChange={(e) => setPainNote(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
          />
        </div>

        {feedback && (
          <p className={`p-2.5 rounded-lg border ${feedback.type === 'ok' ? 'bg-emerald-950/60 border-emerald-700 text-emerald-300' : 'bg-rose-950/60 border-rose-700 text-rose-300'}`}>
            {feedback.text}
          </p>
        )}

        <button
          disabled={saving}
          type="submit"
          className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition"
        >
          {saving ? 'Saving Check-In...' : 'Save Morning Check-In'}
        </button>
      </form>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2.5 text-xs">
        <h3 className="font-bold text-sm text-white">Recent Wellness &amp; Wearable Sync Logs ({logs.length})</h3>
        {logs.length === 0 ? (
          <p className="text-slate-400">No wellness check-ins logged yet.</p>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {logs.slice(0, 14).map((l) => {
              const total =
                Number(l.sleep_quality || 0) +
                Number(l.fatigue_level || 0) +
                Number(l.muscle_soreness || 0) +
                Number(l.stress_level || 0) +
                Number(l.mood || 0);
              const st = getReadinessStatus(total);
              return (
                <div key={l.id} className="bg-slate-950 border border-slate-800 rounded-lg p-3 flex flex-wrap justify-between items-center gap-2">
                  <div>
                    <strong className="text-white">{l.log_date}</strong>
                    <span className="ml-2 text-slate-400">
                      Sleep {l.sleep_quality} • Energy {l.fatigue_level} • Soreness {l.muscle_soreness} • Stress {l.stress_level} • Mood {l.mood}
                    </span>
                    {l.pain_location && <p className="text-[11px] text-amber-300 mt-0.5">{l.pain_location}</p>}
                  </div>
                  <span className={`px-2 py-0.5 rounded-full border text-[11px] font-bold ${st.color}`}>
                    {total}/50 • {st.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
