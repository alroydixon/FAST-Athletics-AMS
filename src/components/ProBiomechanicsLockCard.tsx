'use client';

import { useState } from 'react';
import IndependentProUpgradeModal from './IndependentProUpgradeModal';
import { Lock, Crown, Activity } from 'lucide-react';

export default function ProBiomechanicsLockCard({
  athleteId,
  athleteName,
  athleteEmail,
  testCount,
}: {
  athleteId?: string;
  athleteName?: string;
  athleteEmail?: string;
  testCount: number;
}) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="bg-slate-900 border border-amber-500/40 rounded-xl p-5 space-y-3 text-xs">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <span className="p-2 rounded-lg bg-amber-500/15 text-amber-400 shrink-0 mt-0.5">
              <Lock className="w-4 h-4" />
            </span>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <strong className="text-sm text-white">Force Lab &amp; Biomechanics Analytics</strong>
                <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-extrabold">
                  <Crown className="w-3 h-3" /> PRO FEATURE
                </span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                {testCount > 0
                  ? `You have ${testCount} saved fitness ${testCount === 1 ? 'test' : 'tests'}. Upgrade to Pro Independent Athlete to unlock Horizontal Force (N/kg), Peak Power (W/kg), Target 60m Paces, Biomechanics Graphs, and the Body-Mass "What-If" Sprint Simulator.`
                  : 'Log your fitness tests above anytime on the Free plan. Upgrade to Pro Independent Athlete to unlock Horizontal Force (N/kg), Peak Power (W/kg), Biomechanics Graphs, and the Body-Mass "What-If" Sprint Simulator.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shrink-0 transition"
          >
            <Activity className="w-3.5 h-3.5" /> Unlock Pro Analytics (R149/mo)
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
