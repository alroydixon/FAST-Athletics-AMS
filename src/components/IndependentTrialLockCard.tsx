'use client';

import { useState } from 'react';
import IndependentProUpgradeModal from './IndependentProUpgradeModal';
import { FREE_TRIAL_DAYS } from '@/lib/independentTrial';
import { Lock, Crown, HeartPulse } from 'lucide-react';

export default function IndependentTrialLockCard({
  featureName,
  athleteId,
  athleteName,
  athleteEmail,
  onGoToWellness,
}: {
  featureName: string;
  athleteId?: string;
  athleteName?: string;
  athleteEmail?: string;
  onGoToWellness: () => void;
}) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="bg-slate-900 border border-amber-500/40 rounded-2xl p-6 space-y-4 text-xs text-center max-w-xl mx-auto">
        <div className="w-12 h-12 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-400 flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>

        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1 text-[10px] px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 font-extrabold">
            <Crown className="w-3 h-3" /> {FREE_TRIAL_DAYS}-DAY FREE TRIAL ENDED
          </span>
          <h3 className="text-base font-bold text-white">
            {featureName} Requires Pro Independent Athlete
          </h3>
          <p className="text-slate-300 leading-relaxed">
            Your {FREE_TRIAL_DAYS}-day free trial of Performance, Training &amp; Tests, Force Lab, and Meet Day has ended. All your saved records are safely stored—upgrade to <strong>Pro Independent Athlete (R149/mo)</strong> to unlock full access &amp; go 100% ad-free, or continue using <strong>Daily Wellness</strong> free forever.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition"
          >
            <Crown className="w-4 h-4" /> Upgrade to Pro Athlete (R149/mo)
          </button>
          <button
            type="button"
            onClick={onGoToWellness}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition"
          >
            <HeartPulse className="w-4 h-4 text-emerald-400" /> Open Free Daily Wellness
          </button>
        </div>
      </div>

      {showModal && (
        <IndependentProUpgradeModal
          athleteId={athleteId}
          athleteName={athleteName}
          athleteEmail={athleteEmail}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
