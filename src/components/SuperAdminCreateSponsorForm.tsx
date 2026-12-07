'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Megaphone, Plus, ImagePlus } from 'lucide-react';

export default function SuperAdminCreateSponsorForm({
  err,
  saving,
  onCreateBanner,
}: {
  err: string;
  saving: boolean;
  onCreateBanner: (payload: {
    sponsorName: string;
    headline: string;
    subtext: string;
    ctaLabel: string;
    targetUrl: string;
    imageUrl: string;
    badgeText: string;
  }) => Promise<boolean>;
}) {
  const [sponsorName, setSponsorName] = useState('');
  const [headline, setHeadline] = useState('');
  const [subtext, setSubtext] = useState('');
  const [ctaLabel, setCtaLabel] = useState('Shop Offer');
  const [targetUrl, setTargetUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [badgeText, setBadgeText] = useState('Official Partner');
  const [uploadingImg, setUploadingImg] = useState(false);
  const [uploadErr, setUploadErr] = useState('');

  async function handleBannerImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    setUploadErr('');

    const ext = file.name.split('.').pop() || 'png';
    const path = `sponsors/banner-${Date.now()}.${ext}`;

    const { error } = await supabase.storage
      .from('avatars')
      .upload(path, file, { upsert: true });

    if (error) {
      setUploadErr(`Image upload failed: ${error.message}`);
    } else {
      const { data } = supabase.storage.from('avatars').getPublicUrl(path);
      setImageUrl(data.publicUrl);
    }
    setUploadingImg(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!sponsorName.trim() || !headline.trim() || !targetUrl.trim()) return;
    const ok = await onCreateBanner({
      sponsorName,
      headline,
      subtext,
      ctaLabel,
      targetUrl,
      imageUrl,
      badgeText,
    });
    if (ok) {
      setSponsorName('');
      setHeadline('');
      setSubtext('');
      setTargetUrl('');
      setImageUrl('');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input
          required
          type="text"
          placeholder="Brand / Sponsor Name (e.g. TeamFAST)"
          value={sponsorName}
          onChange={(e) => setSponsorName(e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-white"
        />
        <input
          required
          type="text"
          placeholder="Headline (e.g. Get Your Testing Done!!)"
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-white"
        />
        <input
          type="text"
          placeholder="Subtext / Promo Code (e.g. Promo code AMS20)"
          value={subtext}
          onChange={(e) => setSubtext(e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-white"
        />
        <input
          required
          type="url"
          placeholder="Destination Link (https://...)"
          value={targetUrl}
          onChange={(e) => setTargetUrl(e.target.value)}
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-white"
        />

        <div className="flex items-center gap-2">
          <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-bold shrink-0">
            <ImagePlus className="w-3.5 h-3.5" />
            {uploadingImg ? 'Uploading...' : 'Upload Banner Image'}
            <input type="file" accept="image/*" onChange={handleBannerImageUpload} className="hidden" />
          </label>
          <input
            type="text"
            placeholder="Or paste direct .png/.jpg URL"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="flex-1 min-w-0 bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white text-[11px]"
          />
        </div>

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

      {imageUrl && (
        <div className="rounded-lg overflow-hidden border border-slate-700 bg-slate-900 p-1.5 flex items-center justify-between gap-2">
          <img src={imageUrl} alt="Banner preview" className="h-14 w-auto max-w-[260px] object-contain rounded" />
          <button type="button" onClick={() => setImageUrl('')} className="text-[11px] text-rose-400 hover:underline px-2">
            Remove Image
          </button>
        </div>
      )}

      <div className="flex items-center justify-between">
        <span className="text-[11px] text-slate-400 flex items-center gap-1">
          <Megaphone className="w-3.5 h-3.5 text-amber-400" /> Recommended banner size: 1200×240px
        </span>
        <button disabled={saving || uploadingImg} type="submit" className="inline-flex items-center gap-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-3.5 py-1.5 rounded-lg">
          <Plus className="w-3.5 h-3.5" /> {saving ? 'Publishing...' : 'Publish Banner'}
        </button>
      </div>
      {(uploadErr || err) && <p className="text-rose-400">{uploadErr || err}</p>}
    </form>
  );
}
