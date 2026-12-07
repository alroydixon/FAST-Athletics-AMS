'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { ExternalLink, Sparkles, Crown, Check, X } from 'lucide-react';

export default function IndependentSponsorBanner({
  isIndependent,
  isPro = false,
  athleteName = '',
}: {
  isIndependent: boolean;
  isPro?: boolean;
  athleteName?: string;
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

  // Hide all sponsor banners for squad athletes or Pro Independent Athletes
  if (!isIndependent || isPro || !loaded) return null;

  const whatsappUrl = `https://wa.me{encodeURIComponent(
    `Hi FAST Athletics AMS! I'm ${athleteName || 'an independent athlete'} and I'd like to upgrade to Pro Athlete (Ad-Free + Force Lab & Biomechanics).`
  )}`;

  return (
    <>
      <div className="space-y-1.5">
        {!banner ? (
          <div className="bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/30 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400 shrink-0">
                <Sparkles className="w-4 h-4" />
              </span>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <strong className="text-white">Free Independent Athlete Plan</strong>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 font-bold">
                    Sponsor Space Available
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Tracking races, APE/WA scores, training &amp; wellness free.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowProModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 font-bold text-[11px] transition shrink-0"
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
              <span className="text-slate-400">Free Independent Athlete Tier</span>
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
      </div>

      {showProModal && (
        <div
          onClick={() => setShowProModal(false)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-emerald-500/40 rounded-2xl max-w-md w-full p-5 space-y-4 text-xs shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Crown className="w-4 h-4 text-amber-400" /> Pro Independent Athlete
              </h3>
              <button
                type="button"
                onClick={() => setShowProModal(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300"
              >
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
                <span><strong>Force Lab &amp; Biomechanics Graphs</strong> — horizontal force, peak power &amp; target split modeling</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>Body-Mass &ldquo;What-If&rdquo; Sprint Simulator</strong> — optimize power-to-weight ratio</span>
              </li>
            </ul>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition"
            >
              Request Pro Activation via WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
}
