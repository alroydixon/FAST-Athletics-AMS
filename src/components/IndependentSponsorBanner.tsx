'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { ExternalLink, Sparkles } from 'lucide-react';

export default function IndependentSponsorBanner({
  isIndependent,
}: {
  isIndependent: boolean;
}) {
  const [banner, setBanner] = useState<any>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!isIndependent) return;
    loadActiveBanner();
  }, [isIndependent]);

  async function loadActiveBanner() {
    const { data } = await supabase
      .from('platform_sponsor_banners')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (data && data.length > 0) {
      // Rotate randomly if multiple active campaigns exist
      const chosen = data[Math.floor(Math.random() * data.length)];
      setBanner(chosen);
      supabase.rpc('track_sponsor_banner_event', {
        p_banner_id: chosen.id,
        p_event: 'impression',
      });
    }
    setLoaded(true);
  }

  if (!isIndependent || !loaded) return null;

  if (!banner) {
    return (
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/30 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400 shrink-0">
            <Sparkles className="w-4 h-4" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <strong className="text-white">Free Independent Athlete Plan</strong>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 font-bold">
                Sponsor Space Available
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Tracking races, APE/WA scores, training &amp; wellness free. Want your brand featured here? Contact FAST Athletics AMS.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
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
      className="block bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/30 border border-amber-500/40 hover:border-amber-400 rounded-xl p-3.5 transition text-xs group"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {banner.image_url && (
            <img
              src={banner.image_url}
              alt={banner.sponsor_name}
              className="w-12 h-12 rounded-lg object-cover border border-slate-700 shrink-0"
            />
          )}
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
        </div>

        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-400 group-hover:bg-amber-300 text-slate-950 font-bold shrink-0">
          {banner.cta_label || 'Learn More'} <ExternalLink className="w-3.5 h-3.5" />
        </span>
      </div>
    </a>
  );
}
