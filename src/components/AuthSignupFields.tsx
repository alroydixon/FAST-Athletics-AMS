'use client';

import { useState, useEffect } from 'react';
import { CoachingDiscipline } from '@/lib/disciplines';

export default function AuthSignupFields({
  role,
  setRole,
  discipline,
  setDiscipline,
  fullName,
  setFullName,
  grade,
  setGrade,
  age,
  setAge,
  gender,
  setGender,
  specialty,
  setSpecialty,
  coachId,
  setCoachId,
  managerId,
  setManagerId,
  inviteCode,
  setInviteCode,
  platformKey,
  setPlatformKey,
}: {
  role: 'athlete' | 'coach' | 'medical' | 'manager';
  setRole: (r: 'athlete' | 'coach' | 'medical' | 'manager') => void;
  discipline: CoachingDiscipline;
  setDiscipline: (d: CoachingDiscipline) => void;
  fullName: string;
  setFullName: (v: string) => void;
  grade: string;
  setGrade: (v: string) => void;
  age: string;
  setAge: (v: string) => void;
  gender: string;
  setGender: (v: string) => void;
  specialty: string;
  setSpecialty: (v: string) => void;
  coachId: string;
  setCoachId: (v: string) => void;
  managerId: string;
  setManagerId: (v: string) => void;
  inviteCode: string;
  setInviteCode: (v: string) => void;
  platformKey: string;
  setPlatformKey: (v: string) => void;
}) {
  const [soloAthlete, setSoloAthlete] = useState(false);

  useEffect(() => {
    if (coachId.trim()) setSoloAthlete(false);
  }, [coachId]);

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs text-slate-400 mb-1">Account Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as any)}
          className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white"
        >
          <option value="athlete">Athlete</option>
          <option value="coach">Discipline Coach</option>
          <option value="medical">Sports Medicine / Physio</option>
          <option value="manager">Program Manager (Director of Athletics)</option>
        </select>
      </div>

      <div>
        <label className="block text-xs text-slate-400 mb-1">Full Name</label>
        <input
          required
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="e.g. Liam van der Merwe"
          className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white"
        />
      </div>

      {(role === 'athlete' || role === 'coach') && (
        <div>
          <label className="block text-xs text-slate-400 mb-1">Event Group / Discipline</label>
          <select
            value={discipline}
            onChange={(e) => setDiscipline(e.target.value as CoachingDiscipline)}
            className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white"
          >
            <option value="sprints">Sprints &amp; Hurdles</option>
            <option value="distance">Middle &amp; Long Distance</option>
            <option value="jumps">Jumps (HJ, LJ, TJ, PV)</option>
            <option value="throws">Throws (SP, DT, JT, HT)</option>
          </select>
        </div>
      )}

      {role === 'athlete' && (
        <>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Grade</label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-2.5 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white"
              >
                <option value="Grade 1">Grade 1 (U7)</option>
                <option value="Grade 2">Grade 2 (U8)</option>
                <option value="Grade 3">Grade 3 (U9)</option>
                <option value="Grade 4">Grade 4 (U10)</option>
                <option value="Grade 5">Grade 5 (U11)</option>
                <option value="Grade 6">Grade 6 (U12)</option>
                <option value="Grade 7">Grade 7 (U13)</option>
                <option value="Grade 8">Grade 8 (U14)</option>
                <option value="Grade 9">Grade 9 (U15)</option>
                <option value="Grade 10">Grade 10 (U16)</option>
                <option value="Grade 11">Grade 11 (U17)</option>
                <option value="Grade 12">Grade 12 (U18/U19)</option>
                <option value="Club / Senior">Club / Senior (20+)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Age (Year)</label>
              <input
                required
                type="number"
                min="6"
                max="65"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-2.5 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Category</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-2.5 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white"
              >
                <option value="Boy">Boy / Men</option>
                <option value="Girl">Girl / Women</option>
              </select>
            </div>
          </div>

          <label className="flex items-start gap-2 bg-slate-950 border border-slate-800 rounded-lg p-2.5 cursor-pointer text-xs">
            <input
              type="checkbox"
              checked={soloAthlete}
              onChange={(e) => {
                const checked = e.target.checked;
                setSoloAthlete(checked);
                if (checked) {
                  setCoachId('');
                  setInviteCode('');
                }
              }}
              className="mt-0.5 accent-emerald-500"
            />
            <div>
              <strong className="text-emerald-300 block">My coach is not on FAST Athletics AMS yet</strong>
              <span className="text-[11px] text-slate-400">
                Sign up as an independent athlete to track your own races, APE points, training &amp; wellness.
              </span>
            </div>
          </label>

          {!soloAthlete && (
            <div className="space-y-2">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Coach ID (from Invite Link)</label>
                <input
                  required
                  type="text"
                  value={coachId}
                  onChange={(e) => setCoachId(e.target.value)}
                  placeholder="Paste Coach UUID"
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Squad Access Code</label>
                <input
                  required
                  type="text"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  placeholder="Enter Squad Code from Coach"
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white"
                />
              </div>
            </div>
          )}
        </>
      )}

      {role === 'medical' && (
        <div>
          <label className="block text-xs text-slate-400 mb-1">Medical Specialty</label>
          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white"
          >
            <option value="Sports Physician">Sports Physician</option>
            <option value="Physiotherapist">Physiotherapist</option>
            <option value="Biokineticist">Biokineticist</option>
            <option value="Sports Massage / Chiropractor">Sports Massage / Chiropractor</option>
          </select>
        </div>
      )}

      {(role === 'coach' || role === 'medical') && (
        <div className="space-y-2">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Program Manager ID (Optional)</label>
            <input
              type="text"
              value={managerId}
              onChange={(e) => setManagerId(e.target.value)}
              placeholder="Paste Manager UUID if part of a school/club"
              className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Staff Invite Code</label>
            <input
              required
              type="text"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              placeholder="Enter Coach / Medical Access Code"
              className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white"
            />
          </div>
        </div>
      )}

      {role === 'manager' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => { setManagerId(''); setInviteCode(''); }}
              className={`py-2 rounded-lg border font-semibold ${!managerId ? 'border-amber-400 bg-amber-500/15 text-amber-300' : 'border-slate-700 text-slate-400'}`}
            >
              Program Manager (New)
            </button>
            <button
              type="button"
              onClick={() => { if (!managerId) setManagerId(' '); setPlatformKey(''); }}
              className={`py-2 rounded-lg border font-semibold ${managerId ? 'border-sky-400 bg-sky-500/15 text-sky-300' : 'border-slate-700 text-slate-400'}`}
            >
              Athlete Manager (Join)
            </button>
          </div>
          {!managerId ? (
            <div>
              <label className="block text-xs text-slate-400 mb-1">Platform License Key</label>
              <input
                required
                type="password"
                value={platformKey}
                onChange={(e) => setPlatformKey(e.target.value)}
                placeholder="Enter Program Manager Key"
                className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white"
              />
            </div>
          ) : (
            <div className="space-y-2">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Program Manager ID</label>
                <input
                  required
                  type="text"
                  value={managerId.trim()}
                  onChange={(e) => setManagerId(e.target.value || ' ')}
                  placeholder="Paste Program Manager UUID"
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Program Access Code</label>
                <input
                  required
                  type="text"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  placeholder="Program Access Code (e.g. FASTPROGRAM)"
                  className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono uppercase text-white"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
