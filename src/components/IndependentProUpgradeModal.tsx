'use client';

import { useState } from 'react';
import { Crown, Check, X, CreditCard, Mail } from 'lucide-react';

export default function IndependentProUpgradeModal({
  athleteId,
  athleteName,
  athleteEmail,
  onClose,
}: {
  athleteId?: string;
  athleteName?: string;
  athleteEmail?: string;
  onClose: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState('');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const mailtoUrl =
    'mailto:info@teamfast.co.za?subject=' +
    encodeURIComponent('Pro Independent Athlete Upgrade Request') +
    '&body=' +
    encodeURIComponent(
      `Hi Team FAST,\n\nI would like assistance upgrading my independent athlete account (${athleteName || 'Athlete'}) to Pro Athlete (R149/mo).\n\nThanks!`
    );

  async function startPayfastCheckout() {
    if (!athleteId) {
      setErrMsg('Could not detect athlete profile ID. Please refresh and try again.');
      return;
    }
    setLoading(true);
    setErrMsg('');

    try {
      const res = await fetch('/api/payfast/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          athleteId,
          fullName: athleteName,
          email: athleteEmail,
          planTier: 'athlete_pro',
          billingCycle,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.actionUrl || !data.orderedFields) {
        throw new Error(data.error || 'Could not initialize Payfast checkout.');
      }

      // Build and auto-submit signed Payfast subscription form
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = data.actionUrl;
      (data.orderedFields as [string, string][]).forEach(([k, v]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = k;
        input.value = String(v);
        form.appendChild(input);
      });
      document.body.appendChild(form);
      form.submit();
    } catch (err: any) {
      setErrMsg(err?.message || 'Payment error');
      setLoading(false);
    }
  }

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
      <div onClick={(e) => e.stopPropagation()} className="bg-slate-900 border border-emerald-500/40 rounded-2xl max-w-md w-full p-5 space-y-4 text-xs shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Crown className="w-4 h-4 text-amber-400" /> Pro Independent Athlete
          </h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg bg-slate-800 text-slate-300">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setBillingCycle('monthly')}
            className={`py-1.5 rounded-lg font-bold transition ${billingCycle === 'monthly' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
          >
            Monthly (R149/mo)
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle('annual')}
            className={`py-1.5 rounded-lg font-bold transition ${billingCycle === 'annual' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'}`}
          >
            Annual (R1,490/yr • 2 Mo Free)
          </button>
        </div>

        <div className="bg-emerald-950/30 border border-emerald-700/50 rounded-xl p-3.5 flex items-baseline justify-between">
          <div>
            <strong className="text-sm text-emerald-300 block">Pro Athlete Membership</strong>
            <span className="text-[11px] text-slate-400">Cancel anytime • Instant activation</span>
          </div>
          <div className="text-right">
            <strong className="text-xl font-extrabold text-white">{billingCycle === 'annual' ? 'R1,490' : 'R149'}</strong>
            <span className="text-slate-400"> / month</span>
          </div>
        </div>

        <ul className="space-y-2 text-slate-200">
          <li className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span><strong>100% Ad-Free Experience</strong> — removes all sponsor banners</span>
          </li>
          <li className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span><strong>Force Lab &amp; Biomechanics Graphs</strong> — horizontal force, peak power &amp; target splits</span>
          </li>
          <li className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span><strong>Body-Mass &ldquo;What-If&rdquo; Sprint Simulator</strong> — optimize power-to-weight ratio</span>
          </li>
        </ul>

        {errMsg && (
          <p className="text-rose-400 bg-rose-950/50 border border-rose-800 p-2 rounded-lg">{errMsg}</p>
        )}

        <button
          type="button"
          disabled={loading}
          onClick={startPayfastCheckout}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition"
        >
          <CreditCard className="w-4 h-4" />
          {loading ? 'Connecting to Payfast...' : billingCycle === 'annual' ? 'Subscribe Annual via Payfast (R1,490/yr)' : 'Subscribe Now via Payfast (R149/mo)'}
        </button>

        <div className="text-center pt-1">
          <a href={mailtoUrl} className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200">
            <Mail className="w-3 h-3" /> Need EFT / manual invoice? Email info@teamfast.co.za
          </a>
        </div>
      </div>
    </div>
  );
}
