'use client';

import { useState } from 'react';
import { Crown, XCircle } from 'lucide-react';

export default function AthleteProSubscriptionBadge({
  profile,
  onCancelled,
}: {
  profile: any;
  onCancelled: (updated: any) => void;
}) {
  const [cancelling, setCancelling] = useState(false);
  const [err, setErr] = useState('');

  if (profile.role !== 'athlete' || profile.coach_id || !profile.is_pro) {
    return null;
  }

  async function handleCancel() {
    const ok = window.confirm(
      'Cancel your Pro Independent Athlete subscription (R149/mo)? You will keep access to Daily Wellness, and sponsor banners will return.'
    );
    if (!ok) return;

    setCancelling(true);
    setErr('');
    try {
      const res = await fetch('/api/payfast/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          athleteId: profile.id,
          payfastToken: profile.payfast_token || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not cancel subscription');

      onCancelled({
        ...profile,
        is_pro: false,
        subscription_status: 'cancelled',
      });
    } catch (e: any) {
      setErr(e?.message || 'Cancellation failed');
    } finally {
      setCancelling(false);
    }
  }

  return (
    <div className="bg-emerald-950/35 border border-emerald-500/40 rounded-xl p-3 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-400/20 text-amber-300">
            <Crown className="w-4 h-4" />
          </span>
          <div>
            <strong className="text-white block">Pro Independent Athlete • Active</strong>
            <span className="text-[11px] text-emerald-300">
              R149/mo via Payfast • Ad-Free + Force Lab Unlocked
            </span>
          </div>
        </div>

        <button
          type="button"
          disabled={cancelling}
          onClick={handleCancel}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 border border-rose-700/60 text-rose-200 font-semibold text-[11px] transition"
        >
          <XCircle className="w-3.5 h-3.5" />
          {cancelling ? 'Cancelling...' : 'Cancel Pro Subscription'}
        </button>
      </div>
      {err && <p className="text-rose-400 text-[11px]">{err}</p>}
    </div>
  );
}
