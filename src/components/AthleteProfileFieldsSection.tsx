'use client';

import { Link2 } from 'lucide-react';

export default function AthleteProfileFieldsSection({
  discipline,
  setDiscipline,
  clubName,
  setClubName,
  grade,
  setGrade,
  age,
  setAge,
  gender,
  setGender,
  showLinkCoach,
  linkCoachId,
  setLinkCoachId,
  linkInviteCode,
  setLinkInviteCode,
  linkErr,
}: {
  discipline: string;
  setDiscipline: (v: string) => void;
  clubName: string;
  setClubName: (v: string) => void;
  grade: string;
  setGrade: (v: string) => void;
  age: string;
  setAge: (v: string) => void;
  gender: string;
  setGender: (v: string) => void;
  showLinkCoach: boolean;
  linkCoachId: string;
  setLinkCoachId: (v: string) => void;
  linkInviteCode: string;
  setLinkInviteCode: (v: string) => void;
  linkErr: string;
}) {
  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-slate-400 mb-1">Event Group</label>
          <select value={discipline} onChange={(e) => setDiscipline(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white">
            <option value="sprints">Sprints &amp; Hurdles</option>
            <option value="distance">Middle &amp; Long Distance</option>
            <option value="jumps">Jumps</option>
            <option value="throws">Throws</option>
          </select>
        </div>
        <div>
          <label className="block text-slate-400 mb-1">Club / School (Optional)</label>
          <input type="text" placeholder="e.g. Maties AC" value={clubName} onChange={(e) => setClubName(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className="block text-slate-400 mb-1">Category / Grade</label>
          <select value={grade} onChange={(e) => setGrade(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white">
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
          <label className="block text-slate-400 mb-1">Age</label>
          <input type="number" min="6" max="75" value={age} onChange={(e) => setAge(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white" />
        </div>
        <div>
          <label className="block text-slate-400 mb-1">Division</label>
          <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white">
            <option value="Boy">Boy / Men</option>
            <option value="Girl">Girl / Women</option>
          </select>
        </div>
      </div>

      {showLinkCoach && (
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2">
          <span className="text-[11px] font-bold text-sky-300 flex items-center gap-1">
            <Link2 className="w-3.5 h-3.5" /> Join a Coach Squad Later (Optional)
          </span>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Paste Coach ID"
              value={linkCoachId}
              onChange={(e) => setLinkCoachId(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg p-2 font-mono text-[11px] text-white"
            />
            <input
              type="text"
              placeholder="Squad Access Code"
              value={linkInviteCode}
              onChange={(e) => setLinkInviteCode(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg p-2 text-[11px] text-white"
            />
          </div>
          {linkErr && <p className="text-rose-400 text-[11px]">{linkErr}</p>}
        </div>
      )}
    </>
  );
}
