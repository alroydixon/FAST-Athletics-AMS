'use client';

import { Crown, Check, X } from 'lucide-react';

export default function IndependentProUpgradeModal({
  athleteName,
  onClose,
}: {
  athleteName?: string;
  onClose: () => void;
}) {
  const mailtoUrl = "mailto:info@teamfast.co.za?subject=" + encodeURIComponent("Pro Independent Athlete Upgrade Request") + "&body=" + encodeURIComponent("Hi Team FAST,\n\nI would like to upgrade my independent athlete account (" + (athleteName || "Athlete") + ") to Pro Athlete (Ad-Free + Force Lab & Biomechanics).\n\nPlease send payment / activation details.\n\nThanks!");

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

        <div className="bg-emerald-950/30 border border-emerald-700/50 rounded-xl p-3.5 flex items-baseline justify-between">
          <div>
            <strong className="text-sm text-emerald-300 block">Pro Athlete Membership</strong>
            <span className="text-[11px] text-slate-400">Cancel anytime • Instant activation</span>
          </div>
          <div className="text-right">
            <strong className="text-xl font-extrabold text-white">R79</strong>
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

        <a
          href={mailtoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition"
        >
          Request Pro Activation via Email
        </a>
      </div>
    </div>
  );
}
