'use client';

import { useState, useEffect, useMemo } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import AthleteHeader from '@/components/AthleteHeader';
import AthleteRehabBanner from '@/components/AthleteRehabBanner';
import AthleteWellnessReminderBanner from '@/components/AthleteWellnessReminderBanner';
import AthleteDateAndTabsBar, { AthleteTab } from '@/components/AthleteDateAndTabsBar';
import AthleteRacesTab from '@/components/AthleteRacesTab';
import AthleteTrainingTab from '@/components/AthleteTrainingTab';
import AthleteTestsCard from '@/components/AthleteTestsCard';
import AthleteScTab from '@/components/AthleteScTab';
import AthleteWellnessTab from '@/components/AthleteWellnessTab';
import AthleteUpcomingMeetsCard from '@/components/AthleteUpcomingMeetsCard';
import AthleteMeetDayTab from '@/components/AthleteMeetDayTab';
import ProfileSettingsModal from '@/components/ProfileSettingsModal';

export default function AthleteDashboard() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loadError, setLoadError] = useState('');
  const [editingProfile, setEditingProfile] = useState(false);
  const [tab, setTab] = useState<AthleteTab>('races');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const [races, setRaces] = useState<any[]>([]);
  const [sessions, setSessions] = useState<any[]>([]);
  const [tests, setTests] = useState<any[]>([]);
  const [wellness, setWellness] = useState<any[]>([]);
  const [activeMedical, setActiveMedical] = useState<any[]>([]);
  const [activeBlock, setActiveBlock] = useState<any>(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return router.push('/');

    const { data: prof, error: profErr } = await supabase.from('profiles').select('*').eq('id', user.id).single();
    if (profErr || !prof) {
      setLoadError(profErr?.message || `No profile row found for user ID: ${user.id}`);
      return;
    }
    if (prof.role !== 'athlete') return router.push('/');
    setProfile(prof);

    const [
      { data: rData },
      { data: sData },
      { data: tData },
      { data: wData },
      { data: mData },
    ] = await Promise.all([
      supabase.from('race_results').select('*').eq('athlete_id', user.id).order('race_date', { ascending: true }),
      supabase.from('training_sessions').select('*').eq('athlete_id', user.id).order('session_date', { ascending: false }),
      supabase.from('fitness_tests').select('*').eq('athlete_id', user.id).order('test_date', { ascending: false }),
      supabase.from('wellness_logs').select('*').eq('athlete_id', user.id).order('log_date', { ascending: false }),
      supabase.from('medical_reports').select('*').eq('athlete_id', user.id).neq('status', 'Cleared').order('report_date', { ascending: false }),
    ]);

    setRaces(rData || []);
    setSessions(sData || []);
    setTests(tData || []);
    setWellness(wData || []);
    setActiveMedical(mData || []);

    if (prof.coach_id) {
      const today = new Date().toISOString().slice(0, 10);
      const { data: blocks } = await supabase
        .from('training_blocks')
        .select('*')
        .eq('coach_id', prof.coach_id)
        .lte('start_date', today)
        .gte('end_date', today)
        .limit(1);
      setActiveBlock(blocks && blocks.length > 0 ? blocks[0] : null);
    }
  }

  function applyQuickRange(days: number | null) {
    if (days === null) {
      setDateFrom('');
      setDateTo('');
      return;
    }
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - days);
    setDateTo(end.toISOString().slice(0, 10));
    setDateFrom(start.toISOString().slice(0, 10));
  }

  const filteredRaces = useMemo(() => {
    return races.filter((r) => (!dateFrom || r.race_date >= dateFrom) && (!dateTo || r.race_date <= dateTo));
  }, [races, dateFrom, dateTo]);

  const filteredSessions = useMemo(() => {
    return sessions.filter((s) => (!dateFrom || s.session_date >= dateFrom) && (!dateTo || s.session_date <= dateTo));
  }, [sessions, dateFrom, dateTo]);

  const filteredWellness = useMemo(() => {
    return wellness.filter((w) => (!dateFrom || w.log_date >= dateFrom) && (!dateTo || w.log_date <= dateTo));
  }, [wellness, dateFrom, dateTo]);

  if (loadError) {
    return (
      <div className="min-h-screen bg-slate-950 text-white p-8 flex items-center justify-center">
        <div className="max-w-md bg-slate-900 border border-rose-700 rounded-2xl p-6 space-y-3 text-sm">
          <h2 className="text-base font-bold text-rose-400">Athlete Profile Error</h2>
          <p className="text-slate-300">{loadError}</p>
          <button
            onClick={async () => {
              await supabase.auth.signOut();
              router.push('/');
            }}
            className="px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 font-semibold text-xs"
          >
            Back to Sign In
          </button>
        </div>
      </div>
    );
  }

  if (!profile) return <div className="min-h-screen bg-slate-950 text-white p-8">Loading Athlete Portal...</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <AthleteHeader
          profile={profile}
          races={races}
          tests={tests}
          onEditProfile={() => setEditingProfile(true)}
          onSignOut={async () => {
            await supabase.auth.signOut();
            router.push('/');
          }}
        />

        <AthleteRehabBanner activeMedical={activeMedical} />

        <AthleteWellnessReminderBanner
          wellness={wellness}
          onGoToWellness={() => setTab('wellness')}
        />

        <AthleteDateAndTabsBar
          activeBlock={activeBlock}
          dateFrom={dateFrom}
          dateTo={dateTo}
          setDateFrom={setDateFrom}
          setDateTo={setDateTo}
          applyQuickRange={applyQuickRange}
          tab={tab}
          setTab={setTab}
        />

        {tab === 'races' && (
          <AthleteRacesTab
            athleteId={profile.id}
            coachId={profile.coach_id}
            discipline={profile.coaching_discipline}
            gender={profile.gender}
            age={profile.age}
            grade={profile.grade}
            races={filteredRaces}
            onSaved={loadData}
          />
        )}

        {tab === 'training' && (
          <div className="space-y-6">
            <AthleteTrainingTab
              athleteId={profile.id}
              sessions={filteredSessions}
              onSaved={loadData}
            />
            <AthleteTestsCard
              athleteId={profile.id}
              tests={tests}
              onSaved={loadData}
            />
          </div>
        )}

        {tab === 'sc' && <AthleteScTab profile={profile} tests={tests} />}

        {tab === 'wellness' && (
          <AthleteWellnessTab
            athleteId={profile.id}
            wellness={filteredWellness}
            onSaved={loadData}
          />
        )}

        {tab === 'meetday' && (
          <div className="space-y-6">
            <AthleteUpcomingMeetsCard coachId={profile.coach_id} />
            <AthleteMeetDayTab athleteId={profile.id} />
          </div>
        )}
      </div>

      {editingProfile && (
        <ProfileSettingsModal
          profile={profile}
          onClose={() => setEditingProfile(false)}
          onSaved={(updated) => setProfile(updated)}
        />
      )}
    </div>
  );
}
