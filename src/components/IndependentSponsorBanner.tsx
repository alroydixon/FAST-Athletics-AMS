'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import IndependentProUpgradeModal from './IndependentProUpgradeModal';
import { ExternalLink, Sparkles, Crown } from 'lucide-react';

export default function IndependentSponsorBanner({
  isIndependent,
  isPro = false,
  athleteId = '',
  athleteName = '',
  athleteEmail = '',
  trialDaysRemaining = 14,
  trialExpired = false,
}: {
  isIndependent: boolean;
  isPro?: boolean;
  athleteId?: string;
  athleteName?: string;
  athleteEmail?: string;
  trialDaysRemaining?: number;
  trialExpired?: boolean;
}) {
  const [banner, setBanner] = useState<any>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [showProModal, setShowProModal] = useState(false);

  useEffect(() => {
    if (!isIndependent || isPro) return;
    loadActiveBanner();
  }, [isIndependent, isPro]);

  async function loadActiveBanner() {
    const { data } = await supabase
      .from('platform_sponsor_banners')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (data && data.length > 0) {
      const chosen = data[Math.floor(Math.random() * data.length)];
      setBanner(chosen);
      setImgFailed(false);
      supabase.rpc('track_sponsor_banner_event', {
        p_banner_id: chosen.id,
        p_event: 'impression',
      });
    }
    setLoaded(true);
  }

  if (!isIndependent || isPro || !loaded) return null;

  return (
    <>
      {!banner ? (
        <div className="bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/30 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400 shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap"><strong className="text-white">Free Independent Athlete Plan</strong><span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${trialExpired ? "bg-rose-500/20 border border-rose-500/40 text-rose-300" : "bg-amber-500/20 border border-amber-500/40 text-amber-300"}`}>{trialExpired ? "14-Day Free Trial Ended • Wellness Only" : `${trialDaysRemaining} ${trialDaysRemaining === 1 ? "day" : "days"} left in free trial`}</span></div>
              <p className="text-[11px] text-slate-400">
                Tracking races, APE/WA scores, training &amp; wellness free.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowProModal(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 font-bold text-[11px] text-center leading-snug transition"
          >
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            Upgrade to Pro Athlete (Ad-Free + Force Lab &amp; Biomechanics)
          </button>
        </div>
      ) : (
        <div className="overflow-hidden bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/30 border border-amber-500/40 hover:border-amber-400 rounded-xl transition text-xs">
          <a
            href={banner.target_url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              supabase.rpc('track_sponsor_banner_event', {
                p_banner_id: banner.id,
                p_event: 'click',
              })
            }
            className="block group"
          >
            {Boolean(banner.image_url) && !imgFailed && (
              <div className="w-full max-h-36 overflow-hidden bg-slate-950 border-b border-slate-800/80">
                <img
                  src={banner.image_url}
                  alt={banner.sponsor_name}
                  onError={() => setImgFailed(true)}
                  className="w-full h-28 sm:h-36 object-cover group-hover:scale-[1.01] transition-transform duration-300"
                />
              </div>
            )}

            <div className="p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded bg-amber-400 text-slate-950">
                    {banner.badge_text || 'Official Partner'} • {banner.sponsor_name}
                  </span>
                  <strong className="text-sm text-white group-hover:text-amber-300 transition">
                    {banner.headline}
                  </strong>
                </div>
                {banner.subtext && (
                  <p className="text-[11px] text-slate-300 mt-0.5">{banner.subtext}</p>
                )}
              </div>

              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-400 group-hover:bg-amber-300 text-slate-950 font-bold shrink-0">
                {banner.cta_label || 'Learn More'} <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>

          <div className="px-3.5 py-2 bg-slate-950/80 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="text-slate-300 font-semibold">{trialExpired ? "14-Day Free Trial Ended • Daily Wellness Active" : `Free Trial: ${trialDaysRemaining} ${trialDaysRemaining === 1 ? "day" : "days"} remaining`}</span>
            <button
              type="button"
              onClick={() => setShowProModal(true)}
              className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200 font-semibold"
            >
              <Crown className="w-3 h-3 text-amber-400" />
              Upgrade to Pro Athlete (Ad-Free + Force Lab &amp; Biomechanics)
            </button>
          </div>
        </div>
      )}

      {showProModal && (
        <IndependentProUpgradeModal
          athleteId={athleteId}
          athleteName={athleteName}
          athleteEmail={athleteEmail}
          onClose={() => setShowProModal(false)}
        />
      )}
    </>
  );
}
