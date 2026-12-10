'use client';

import { useMemo } from 'react';
import { formatMark, isFieldDiscipline } from '@/lib/disciplines';
import { calculateApePoints } from '@/lib/apeScoring';

export default function AthletePassportChronologicalLog({
  athlete,
  discipline = 'sprints',
  races,
  tests,
  wellness,
  medical,
}: {
  athlete: any;
  discipline?: string | null;
  races: any[];
  tests: any[];
  wellness: any[];
  medical: any[];
}) {
  const latestTest = tests.at(-1);
  const avgWellness =
    wellness.length > 0
      ? +(wellness.reduce((s, w) => s + Number(w.composite_score || 0), 0) / wellness.length).toFixed(1)
      : null;

  const groupedByYear = useMemo(() => {
    const sorted = [...races].sort((a, b) => (a.race_date || '').localeCompare(b.race_date || ''));
    const map = new Map<string, any[]>();
    sorted.forEach((r) => {
      const yr = (r.race_date || 'Unknown').slice(0, 4);
      const list = map.get(yr) || [];
      list.push(r);
      map.set(yr, list);
    });
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [races]);

  return (
    <div className="space-y-4">
      <div className="bg-slate-950 print:bg-slate-50 border border-slate-800 print:border-slate-300 rounded-xl p-4 space-y-2 text-xs">
        <h3 className="font-bold text-sm text-emerald-400 print:text-emerald-800">
          3. Wellness, Physical Testing &amp; Load Resilience Audit
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-300 print:text-slate-800">
          <div>
            <strong className="text-white print:text-slate-950 block">Physical &amp; Anthropometric Baseline:</strong>
            {latestTest ? (
              <span>
                Weight: <strong>{latestTest.body_weight_kg} kg</strong>
                {Number(latestTest.height_cm) > 0 ? ` • Height: ${latestTest.height_cm} cm` : ''}
                {latestTest.sprint_20m_sec ? ` • 20m: ${latestTest.sprint_20m_sec}s` : ''}
                {latestTest.sprint_40m_sec ? ` • 40m: ${latestTest.sprint_40m_sec}s` : ''}
                {latestTest.sprint_60m_sec ? ` • 60m: ${latestTest.sprint_60m_sec}s` : ''}
                {` (Tested ${latestTest.test_date})`}
              </span>
            ) : (
              <span>No physical testing baseline recorded in this window.</span>
            )}
          </div>
          <div>
            <strong className="text-white print:text-slate-950 block">Readiness &amp; Injury Availability:</strong>
            <span>
              {avgWellness !== null
                ? `Avg Readiness: ${avgWellness}/50 (${wellness.length} check-ins)`
                : 'No subjective wellness check-ins logged'}
              {' • '}
              {medical.length === 0
                ? 'Zero injury records logged (100% available)'
                : `${medical.length} clinical ${medical.length === 1 ? 'record' : 'records'} (${medical.filter((m) => !m.is_cleared).length} active rehab)`}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-slate-950 print:bg-white border border-slate-800 print:border-slate-300 rounded-xl p-4 space-y-4 overflow-x-auto">
        <h3 className="font-bold text-sm text-emerald-400 print:text-emerald-800">
          4. Complete Chronological Competition Log ({races.length} Starts)
        </h3>

        {groupedByYear.length === 0 ? (
          <p className="text-slate-400 print:text-slate-600 text-xs">No competition results recorded in the selected date window.</p>
        ) : (
          groupedByYear.map(([yr, yrRaces]) => (
            <div key={yr} className="space-y-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 print:text-emerald-900 border-b border-slate-800 print:border-slate-300 pb-1">
                {yr} Season ({yrRaces.length} {yrRaces.length === 1 ? 'start' : 'starts'})
              </h4>
              <table className="w-full text-left text-xs">
                <thead className="text-slate-400 print:text-slate-700 border-b border-slate-800 print:border-slate-300">
                  <tr>
                    <th className="py-1.5">Date</th>
                    <th>Meeting</th>
                    <th>Event</th>
                    <th>Mark / Time</th>
                    <th>Wind</th>
                    <th>APE / WA Pts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 print:divide-slate-200">
                  {yrRaces.map((r) => {
                    const evDisc = isFieldDiscipline(r.event) ? 'jumps' : discipline;
                    const ape = calculateApePoints(athlete.gender, athlete.age, athlete.grade, r.event, Number(r.time_seconds));
                    return (
                      <tr key={r.id}>
                        <td className="py-1.5 font-mono text-slate-300 print:text-slate-800">{r.race_date}</td>
                        <td className="text-white print:text-slate-950 font-medium">{r.meet_name || 'Club / League Meet'}</td>
                        <td className="font-bold text-emerald-400 print:text-emerald-800">{r.event}</td>
                        <td className="font-mono font-bold text-white print:text-slate-950">{formatMark(Number(r.time_seconds), evDisc)}</td>
                        <td className="text-slate-400 print:text-slate-600">
                          {r.wind_ms !== null && r.wind_ms !== undefined ? `${r.wind_ms} m/s` : '—'}
                        </td>
                        <td className="font-mono font-semibold text-amber-300 print:text-amber-800">
                          {ape ? `${ape.points} pts (${ape.standardBadge})` : '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ))
        )}

        <p className="text-[10px] text-slate-500 print:text-slate-600 pt-2 border-t border-slate-800 print:border-slate-300">
          Note: This report is generated for athletic coaching, school selection, and performance tracking purposes only. For clinical medical advice or diagnosis, consult a qualified healthcare practitioner.
        </p>
      </div>
    </div>
  );
}
