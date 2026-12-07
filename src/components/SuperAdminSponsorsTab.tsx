'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Megaphone, Plus, Power, Trash2, ExternalLink } from 'lucide-react';

export default function SuperAdminSponsorsTab() {
  const [banners, setBanners] = useState<any[]>([]);
  const [sponsorName, setSponsorName] = useState('');
  const [headline, setHeadline] = useState('');
  const [subtext, setSubtext] = useState('');
  const [ctaLabel, setCtaLabel] = useState('Shop Offer');
  const [targetUrl, setTargetUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [badgeText, setBadgeText] = useState('Official Partner');
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    loadBanners();
  }, []);

  async function loadBanners() {
    const { data, error } = await supabase.rpc('admin_manage_sponsor_banners', {
      p_action: 'list',
    });
    if (error) setErr(error.message);
    else setBanners(data || []);
  }

  async function createBanner(e: React.FormEvent) {
    e.preventDefault();
    if (!sponsorName.trim() || !headline.trim() || !targetUrl.trim()) return;
    setSaving(true);
    setErr('');

    const { data, error } = await supabase.rpc('admin_manage_sponsor_banners', {
      p_action: 'create',
      p_sponsor_name: sponsorName.trim(),
      p_headline: headline.trim(),
      p_subtext: subtext.trim(),
      p_cta_label: ctaLabel.trim() || 'Shop Offer',
      p_target_url: targetUrl.trim(),
      p_image_url: imageUrl.trim(),
      p_badge_text: badgeText.trim() || 'Official Partner',
    });

    setSaving(false);
    if (error) {
      setErr(error.message);
      return;
    }
    setBanners(data || []);
    setSponsorName('');
    setHeadline('');
    setSubtext('');
    setTargetUrl('');
    setImageUrl('');
  }

  async function toggleBanner(id: string) {
    const { data } = await supabase.rpc('admin_manage_sponsor_banners', {
      p_action: 'toggle',
      p_banner_id: id,
    });
    if (data) setBanners(data);
  }

  async function deleteBanner(id: string) {
    const { data } = await supabase.rpc('admin_manage_sponsor_banners', {
      p_action: 'delete',
      p_banner_id: id,
    });
    if (data) setBanners(data);
  }

  return (
    <div className="space-y-3">
      <form onSubmit={createBanner} className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input
            required
            type="text"
            placeholder="Brand / Sponsor Name (e.g. Biogen SA)"
            value={sponsorName}
            onChange={(e) => setSponsorName(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-white"
          />
          <input
            required
            type="text"
            placeholder="Headline (e.g. 20% Off Sprint & Recovery Fuel)"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-white"
          />
          <input
            type="text"
            placeholder="Subtext / Promo Code (e.g. Use code FAST20 at checkout)"
            value={subtext}
            onChange={(e) => setSubtext(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-white"
          />
          <input
            required
            type="url"
            placeholder="Target URL (https://...)"
            value={targetUrl}
            onChange={(e) => setTargetUrl(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-white"
          />
          <input
            type="url"
            placeholder="Logo / Banner Image URL (Optional)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-white"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Badge (Official Partner)"
              value={badgeText}
              onChange={(e) => setBadgeText(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
            />
            <input
              type="text"
              placeholder="Button (Shop Offer)"
              value={ctaLabel}
              onChange={(e) => setCtaLabel(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[11px] text-slate-400 flex items-center gap-1">
            <Megaphone className="w-3.5 h-3.5 text-amber-400" /> Displays only on Free Independent Athlete dashboards
          </span>
          <button
            disabled={saving}
            type="submit"
            className="inline-flex items-center gap-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-3.5 py-1.5 rounded-lg"
          >
            <Plus className="w-3.5 h-3.5" /> {saving ? 'Publishing...' : 'Publish Banner'}
          </button>
        </div>
        {err && <p className="text-rose-400">{err}</p>}
      </form>

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {banners.length === 0 ? (
          <p className="text-slate-400 text-center py-4">No sponsor banners created yet.</p>
        ) : (
          banners.map((b) => {
            const imps = Number(b.impressions || 0);
            const clicks = Number(b.clicks || 0);
            const ctr = imps > 0 ? ((clicks / imps) * 100).toFixed(1) : '0.0';
            return (
              <div key={b.id} className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <strong className="text-white">{b.sponsor_name}</strong>
                    <span className="text-amber-300 font-semibold">• {b.headline}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${b.is_active ? 'bg-emerald-950 text-emerald-300' : 'bg-rose-950 text-rose-300'}`}>
                      {b.is_active ? 'Live' : 'Paused'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5 flex flex-wrap items-center gap-3">
                    <span>Views: <strong className="text-white font-mono">{imps}</strong></span>
                    <span>Clicks: <strong className="text-emerald-300 font-mono">{clicks}</strong></span>
                    <span>CTR: <strong className="text-amber-300 font-mono">{ctr}%</strong></span>
                    <a href={b.target_url} target="_blank" rel="noopener noreferrer" className="text-sky-400 inline-flex items-center gap-0.5 hover:underline">
                      Link <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => toggleBanner(b.id)} title="Pause / Resume Banner" className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300">
                    <Power className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete sponsor banner "${b.sponsor_name}"?`)) {
                        deleteBanner(b.id);
                      }
                    }}
                    title="Delete Banner"
                    className="p-1.5 rounded-lg bg-rose-950/70 hover:bg-rose-900 text-rose-300"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
