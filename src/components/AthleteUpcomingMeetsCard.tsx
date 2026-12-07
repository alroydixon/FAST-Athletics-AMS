'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Calendar, MapPin, CheckCircle2, Plus, Trash2 } from 'lucide-react';

export default function AthleteUpcomingMeetsCard({
  athleteId,
  coachId,
}: {
  athleteId: string;
  coachId?: string | null;
}) {
  const [meets, setMeets] = useState<any[]>([]);
  const [myEntries, setMyEntries] = useState<Map<string, any>>(new Map());
  const [loading, setLoading] = useState(true);

  const [showAdd, setShowAdd] = useState(false);
  const [meetName, setMeetName] = useState('');
  const [meetDate, setMeetDate] = useState('');
  const [venue, setVenue] = useState('');
  const [federation, setFederation] = useState('ASA / Club');
  const [eventsText, setEventsText] = useState('');
  const [saving, setSaving] = useState(false);
  const [errMsg, setErrMsg] = useState('');

  const effectiveOwnerId = coachId || athleteId;

  useEffect(() => {
    if (!effectiveOwnerId) {
      setLoading(false);
      return;
    }
    loadCalendar();
  }, [athleteId, effectiveOwnerId]);

  async function loadCalendar() {
    setLoading(true);
    const today = new Date().toISOString().slice(0, 10);

    const [{ data: mData }, { data: eData }] = await Promise.all([
      supabase
        .from('meets')
        .select('*')
        .eq('coach_id', effectiveOwnerId)
        .gte('meet_date', today)
        .order('meet_date', { ascending: true }),
      supabase.from('meet_entries').select('*').eq('athlete_id', athleteId),
    ]);

    setMeets(mData || []);
    const map = new Map<string, any>();
    (eData || []).forEach((en) => map.set(en.meet_id, en));
    setMyEntries(map);
    setLoading(false);
  }

  async function addPersonalMeet(e: React.FormEvent) {
    e.preventDefault();
    if (!meetName.trim() || !meetDate) return;
    setSaving(true);
    setErrMsg('');

    const { data: createdMeet, error } = await supabase
      .from('meets')
      .insert({
        coach_id: athleteId,
        meet_name: meetName.trim(),
        meet_date: meetDate,
        venue: venue.trim() || null,
        federation: federation.trim() || 'ASA / Club',
      })
      .select()
      .single();

    if (error || !createdMeet) {
      setErrMsg(error?.message || 'Could not save competition.');
      setSaving(false);
      return;
    }

    const evList = eventsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (evList.length > 0) {
      await supabase.from('meet_entries').insert({
        meet_id: createdMeet.id,
        athlete_id: athleteId,
        events: evList,
      });
    }

    setMeetName('');
    setMeetDate('');
    setVenue('');
    setEventsText('');
    setShowAdd(false);
    setSaving(false);
    await loadCalendar();
  }

  async function deletePersonalMeet(meetId: string) {
    await supabase.from('meets').delete().eq('id', meetId).eq('coach_id', athleteId);
    loadCalendar();
  }

  if (loading) return null;
  if (coachId && meets.length === 0) return null;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3 text-xs">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <h3 className="font-bold text-sm text-emerald-400 flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-amber-400" />
          {coachId ? 'Squad Competition Calendar & My Entries' : 'My Upcoming Competitions'}
        </h3>
        {!coachId ? (
          <button
            type="button"
            onClick={() => setShowAdd(!showAdd)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold"
          >
            <Plus className="w-3.5 h-3.5" /> {showAdd ? 'Close' : 'Add Next Competition'}
          </button>
        ) : (
          <span className="text-[11px] text-slate-400">Assigned by Coach</span>
        )}
      </div>

      {!coachId && showAdd && (
        <form onSubmit={addPersonalMeet} className="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              required
              type="text"
              placeholder="Competition Name (e.g. WPA League 3)"
              value={meetName}
              onChange={(e) => setMeetName(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
            />
            <input
              required
              type="date"
              value={meetDate}
              onChange={(e) => setMeetDate(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
            />
            <input
              type="text"
              placeholder="Venue / Stadium (e.g. Coetzenburg)"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
            />
            <input
              type="text"
              placeholder="Target Events (e.g. 100m, 200m)"
              value={eventsText}
              onChange={(e) => setEventsText(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
            />
          </div>
          {errMsg && <p className="text-rose-400 text-[11px]">{errMsg}</p>}
          <button disabled={saving} type="submit" className="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold">
            {saving ? 'Saving...' : 'Save Competition'}
          </button>
        </form>
      )}

      {meets.length === 0 ? (
        <p className="text-slate-400">
          No upcoming competitions added yet. Click <strong>Add Next Competition</strong> above to load your next race meet.
        </p>
      ) : (
        <div className="space-y-2.5">
          {meets.map((m) => {
            const entry = myEntries.get(m.id);
            const isEntered = Boolean(entry && entry.events?.length > 0);

            return (
              <div
                key={m.id}
                className={`rounded-xl p-3 border ${
                  isEntered ? 'bg-emerald-950/30 border-emerald-500/50' : 'bg-slate-950 border-slate-800'
                }`}
              >
                <div className="flex flex-wrap justify-between items-start gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <strong className="text-sm text-white">{m.meet_name}</strong>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 font-semibold">
                        {m.federation}
                      </span>
                      {isEntered && (
                        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-bold">
                          <CheckCircle2 className="w-3 h-3" /> Entered
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 mt-1">
                      <span>📅 {m.meet_date}</span>
                      {m.venue && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-amber-400" /> {m.venue}
                        </span>
                      )}
                    </div>
                  </div>

                  {!coachId && (
                    <button
                      type="button"
                      onClick={() => deletePersonalMeet(m.id)}
                      className="p-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300"
                      title="Remove Competition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {isEntered && (
                  <div className="mt-2.5 pt-2 border-t border-emerald-500/20 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[11px] text-slate-300 font-semibold">Your Events:</span>
                      {entry.events.map((ev: string) => (
                        <span key={ev} className="px-2.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 font-bold text-xs">
                          {ev}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
