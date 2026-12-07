'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Watch, Copy, Check, RefreshCw, Smartphone } from 'lucide-react';

export default function AthleteHealthSyncCard({
  athleteId,
  onSynced,
}: {
  athleteId: string;
  onSynced: () => void;
}) {
  const [tokenRow, setTokenRow] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [testing, setTesting] = useState(false);
  const [openGuide, setOpenGuide] = useState(false);

  useEffect(() => {
    loadOrCreateToken();
  }, [athleteId]);

  async function loadOrCreateToken() {
    if (!athleteId) return;
    const { data: existing } = await supabase
      .from('health_sync_tokens')
      .select('*')
      .eq('athlete_id', athleteId)
      .maybeSingle();

    if (existing) {
      setTokenRow(existing);
      return;
    }

    const { data: created } = await supabase
      .from('health_sync_tokens')
      .insert({ athlete_id: athleteId })
      .select()
      .single();

    if (created) setTokenRow(created);
  }

  const webhookUrl =
    typeof window !== 'undefined' && tokenRow?.sync_token
      ? `${window.location.origin}/api/health-sync?token=${tokenRow.sync_token}`
      : '';

  function copyUrl() {
    if (!webhookUrl) return;
    navigator.clipboard.writeText(webhookUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  async function sendSampleTestSync() {
    if (!webhookUrl) return;
    setTesting(true);
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'Device Test Sync',
        sleep_hours: 8.1,
        resting_hr: 54,
        hrv_ms: 82,
      }),
    });
    setTesting(false);
    await loadOrCreateToken();
    onSynced();
  }

  if (!tokenRow) return null;

  return (
    <div className="bg-slate-900 border border-sky-500/30 rounded-xl p-4 space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Watch className="w-4 h-4 text-sky-400" />
          <div>
            <strong className="text-white block">Apple Health &amp; Android Health Connect Auto-Sync</strong>
            <span className="text-[11px] text-slate-400">
              {tokenRow.last_synced_at
                ? `Last synced: ${new Date(tokenRow.last_synced_at).toLocaleString()} (${tokenRow.last_source})`
                : 'Auto-fill sleep, resting HR, HRV & workouts from your watch or phone'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpenGuide(!openGuide)}
            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold inline-flex items-center gap-1"
          >
            <Smartphone className="w-3.5 h-3.5" /> {openGuide ? 'Hide Setup' : 'Connect Phone / Watch'}
          </button>
        </div>
      </div>

      {openGuide && (
        <div className="pt-3 border-t border-slate-800 space-y-3">
          <div>
            <span className="text-[11px] text-slate-400 block mb-1">Your Private Athlete Health Webhook URL:</span>
            <div className="flex flex-wrap items-center gap-2">
              <input
                readOnly
                value={webhookUrl}
                className="flex-1 min-w-[220px] bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-mono text-[11px] text-sky-300"
              />
              <button
                type="button"
                onClick={copyUrl}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold"
              >
                {copied ? <><Check className="w-3.5 h-3.5" /> Copied URL!</> : <><Copy className="w-3.5 h-3.5" /> Copy Webhook URL</>}
              </button>
              <button
                type="button"
                disabled={testing}
                onClick={sendSampleTestSync}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 font-semibold"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testing ? 'animate-spin' : ''}`} /> Test Sync
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-1">
              <strong className="text-white block">iPhone &amp; Apple Watch (iOS)</strong>
              <p className="text-slate-400">
                1. Open <strong>Health Auto Export</strong> (or <strong>Apple Shortcuts → Get Contents of URL</strong>).<br />
                2. Paste your private Webhook URL above as a <strong>JSON POST</strong> destination.<br />
                3. Enable <em>Sleep, Resting Heart Rate, HRV &amp; Workouts</em> for automatic morning sync.
              </p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-1">
              <strong className="text-white block">Android &amp; Samsung / Garmin (Health Connect)</strong>
              <p className="text-slate-400">
                1. Connect your watch to <strong>Google Health Connect</strong>.<br />
                2. In <strong>Health Sync / Tasker / MacroDroid</strong>, send daily JSON POST to your Webhook URL.<br />
                3. Keys supported: <code className="text-sky-300">sleep_hours, resting_hr, hrv_ms, workout_title, workout_mins, workout_distance_m</code>.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
