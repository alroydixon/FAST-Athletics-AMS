'use client';

import { useState, useEffect, useMemo } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import CoachHeader from '@/components/CoachHeader';
import CoachNavBar, { CoachTab } from '@/components/CoachNavBar';
import CoachSquadTab from '@/components/CoachSquadTab';
import CoachWellnessTab from '@/components/CoachWellnessTab';
import MedicalHubTab from '@/components/MedicalHubTab';
import CoachPeriodizationTab from '@/components/CoachPeriodizationTab';
import CoachMeetsTab from '@/components/CoachMeetsTab';
import CoachRecordsTab from '@/components/CoachRecordsTab';
import CoachApeScoreTab from '@/components/CoachApeScoreTab';
import CoachScTab from '@/components/CoachScTab';
import CoachRelayTab from '@/components/CoachRelayTab';
import CoachImportExportTab from '@/components/CoachImportExportTab';
import CoachForcePredictorTab from '@/components/CoachForcePredictorTab';
import ProfileSettingsModal from '@/components/ProfileSettingsModal';
import WeeklyDigestModal from '@/components/WeeklyDigestModal';
import { Calendar } from 'lucide-react';

async function fetchAllRaces(ids: string[]) {
  const all: any[] = [];
  let from = 0;
  const pageSize = 1000;
  while (true) {
    const { data, error } = await supabase
      .from('race_results')
      .select('*')
      .in('athlete_id', ids)
      .order('race_date', { ascending: true })
      .range(from, from + pageSize - 1);
    if (error || !data || data.length === 0) break;
    all.push(...data);
    if (data.length < pageSize) break;
    from += pageSize;
  }
  return all;
}

export default function CoachDashboard() {
  const router = useRouter();
  const [coach, setCoach] = useState<any>(null);
  const [effectiveCoachId, setEffectiveCoachId] = useState<string>('');
  const [isAssistant, setIsAssistant] = useState<boolean>(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [showDigest, setShowDigest] = useState(false);
  const [tab, setTab] = useState<CoachTab>('squad');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const [athletes, setAthletes] = useState<any[]>([]);
  const [races, setRaces] = useState<any[]>([]);
  const [wellness, setWellness] = useState<any[]>([]);
  const [medical, setMedical] = useState<any[]>([]);
  const [blocks, setBlocks] = useState<any[]>([]);
  const [meets, setMeets] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return router.push('/');

    const { data: prof } = await supabase.from('profiles').select('*').eq('id', user.id).single();
    if (!prof || prof.role !== 'coach') return router.push('/');
    setCoach(prof);

    const squadCoachId = prof.coach_id || user.id;
    setEffectiveCoachId(squadCoachId);
    setIsAssistant(Boolean(prof.coach_id));

    const { data: squad } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'athlete')
      .eq('coach_id', squadCoachId)
      .order('full_name');
    setAthletes(squad || []);

    const ids = (squad || []).map((a) => a.id);
    if (ids.length > 0) {
      const [rData, { data: wData }, { data: mData }] = await Promise.all([
        fetchAllRaces(ids),
        supabase.from('wellness_logs').select('*').in('athlete_id', ids).order('log_date', { ascending: false }),
        supabase.from('medical_reports').select('*').in('athlete_id', ids).order('report_date', { ascending: false }),
      ]);
      setRaces(rData);
      setWellness(wData || []);
      setMedical(mData || []);
    } else {
      setRaces([]);
      setWellness([]);
      setMedical([]);
    }

    const [{ data: bData }, { data: mtData }] = await Promise.all([
      supabase.from('training_blocks').select('*').eq('coach_id', squadCoachId).order('start_date', { ascending: false }),
      supabase.from('meets').select('*').eq('coach_id', squadCoachId).order('meet_date', { ascending: true }),
    ]);
    setBlocks(bData || []);
    setMeets(mtData || []);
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

  const filteredWellness = useMemo(() => {
    return wellness.filter((w) => (!dateFrom || w.log_date >= dateFrom) && (!dateTo || w.log_date <= dateTo));
  }, [wellness, dateFrom, dateTo]);

  if (!coach) return <div className="min-h-screen bg-slate-950 text-white p-8">Loading Coach Portal...</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <CoachHeader
          coach={coach}
          effectiveCoachId={effectiveCoachId}
          isAssistant={isAssistant}
          onEditProfile={() => setEditingProfile(true)}
          onOpenDigest={() => setShowDigest(true)}
          onSignOut={async () => {
            await supabase.auth.signOut();
            router.push('/');
          }}
        />

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <Calendar className="w-4 h-4 text-emerald-400" />
          <button type="button" onClick={() => applyQuickRange(7)} className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-white">Last 7 Days</button>
          <button type="button" onClick={() => applyQuickRange(14)} className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-white">Last 14 Days</button>
          <button type="button" onClick={() => applyQuickRange(null)} className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400">All Dates</button>
          <span className="ml-1">Custom:</span>
          <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-white" />
          <span>to</span>
          <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-white" />
        </div>

        <CoachNavBar tab={tab} onChange={setTab} discipline={coach.coaching_discipline} />

        {tab === 'squad' && <CoachSquadTab coachId={effectiveCoachId} discipline={coach.coaching_discipline} athletes={athletes} races={filteredRaces} wellness={filteredWellness} medical={medical} onRefresh={loadData} />}
        {tab === 'wellness' && <CoachWellnessTab athletes={athletes} wellness={filteredWellness} medical={medical} />}
        {tab === 'medical' && <MedicalHubTab userId={coach.id} role="coach" athletes={athletes} medical={medical} onRefresh={loadData} />}
        {tab === 'season' && <CoachPeriodizationTab coachId={effectiveCoachId} blocks={blocks} onRefresh={loadData} />}
        {tab === 'meets' && <CoachMeetsTab coachId={effectiveCoachId} discipline={coach.coaching_discipline} athletes={athletes} meets={meets} races={races} onRefresh={loadData} />}
        {tab === 'records' && <CoachRecordsTab athletes={athletes} races={races} discipline={coach.coaching_discipline} />}
        {tab === 'ape' && <CoachApeScoreTab athletes={athletes} races={races} discipline={coach.coaching_discipline} />}
        {tab === 'sc' && <CoachScTab coachId={effectiveCoachId} athletes={athletes} />}
        {tab === 'force' && <CoachForcePredictorTab athletes={athletes} races={races} />}
        {tab === 'relays' && <CoachRelayTab athletes={athletes} races={races} medical={medical} wellness={wellness} />}
        {tab === 'import' && <CoachImportExportTab coachId={effectiveCoachId} discipline={coach.coaching_discipline} athletes={athletes} onRefresh={loadData} />}
      </div>

      {editingProfile && (
        <ProfileSettingsModal
          profile={coach}
          onClose={() => setEditingProfile(false)}
          onSaved={(updated) => setCoach(updated)}
        />
      )}

      {showDigest && (
        <WeeklyDigestModal
          coachName={coach.full_name}
          athletes={athletes}
          races={races}
          wellness={wellness}
          medical={medical}
          onClose={() => setShowDigest(false)}
        />
      )}
    </div>
  );
}
