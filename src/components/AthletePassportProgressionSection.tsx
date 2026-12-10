'use client';

import React from 'react';

import { useMemo } from 'react';
import { formatMark, isFieldDiscipline, isBetterMark } from '@/lib/disciplines';
import AthletePassportProgressionChart from "./AthletePassportProgressionChart";
import { calculateApePoints } from '@/lib/apeScoring';

export default function AthletePassportProgressionSection({
  athlete,
  discipline = 'sprints',
  races,
}: {
  athlete: any;
  discipline?: string | null;
  races: any[];
}) {
  const { primaryEvents, headlineCards, yearlyRows } = useMemo(() => {
    const sorted = [...races].sort((a, b) => (a.race_date || '').localeCompare(b.race_date || ''));
    const byEvent = new Map<string, any[]>();
    sorted.forEach((r) => {
      const list = byEvent.get(r.event) || [];
      list.push(r);
      byEvent.set(r.event, list);
    });

    const rankedEvents = Array.from(byEvent.entries())
      .sort((a, b) => b[1].length - a[1].length)
      .map(([ev]) => ev);

    const topTwo = rankedEvents.slice(0, 2);

    const cards = topTwo.map((ev) => {
      const evRaces = byEvent.get(ev) || [];
      const evDisc = isFieldDiscipline(ev) ? 'jumps' : discipline;
      const isField = isFieldDiscipline(ev) || isFieldDiscipline(discipline);
      const firstMark = Number(evRaces[0].time_seconds);
      let bestMark = firstMark;
      evRaces.forEach((r) => {
        const m = Number(r.time_seconds);
        if (isBetterMark(m, bestMark, evDisc)) bestMark = m;
      });
      const diff = isField ? bestMark - firstMark : firstMark - bestMark;
      const pct = firstMark > 0 ? ((diff / firstMark) * 100).toFixed(2) : '0.00';
      return {
        event: ev,
        bestFormatted: formatMark(bestMark, evDisc),
        firstFormatted: formatMark(firstMark, evDisc),
        deltaText:
          evRaces.length > 1 && diff > 0
            ? `From ${formatMark(firstMark, evDisc)} (${isField ? '+' : '-'}${diff.toFixed(2)}${isField ? 'm' : 's'} / ${pct}% ${isField ? 'further' : 'faster'})`
            : `${evRaces.length} recorded ${evRaces.length === 1 ? 'mark' : 'marks'}`,
      };
    });

    const years = Array.from(new Set(sorted.map((r) => (r.race_date || '').slice(0, 4)).filter(Boolean))).sort();

    const rows = years.map((yr) => {
      const yrRaces = sorted.filter((r) => (r.race_date || '').startsWith(yr));
      const evSummaries = topTwo.map((ev) => {
        const evYr = yrRaces.filter((r) => r.event === ev);
        if (evYr.length === 0) return { event: ev, best: null, avg: null, count: 0, bestLabel: '—' };
        const evDisc = isFieldDiscipline(ev) ? 'jumps' : discipline;
        let best = Number(evYr[0].time_seconds);
        let sum = 0;
        evYr.forEach((r) => {
          const m = Number(r.time_seconds);
          sum += m;
          if (isBetterMark(m, best, evDisc)) best = m;
        });
        const avg = sum / evYr.length;
        return {
          event: ev,
          best,
          avg,
          count: evYr.length,
          bestLabel: `${formatMark(best, evDisc)} (Avg: ${formatMark(+avg.toFixed(2), evDisc)} | ${evYr.length})`,
        };
      });

      const meets = new Set(yrRaces.map((r) => `${r.race_date}_${r.meet_name || ''}`)).size;
      let topMeetNote = `${meets} ${meets === 1 ? 'meet' : 'meets'} logged`;
      let topPts = -1;
      yrRaces.forEach((r) => {
        const sc = calculateApePoints(athlete.gender, athlete.age, athlete.grade, r.event, Number(r.time_seconds));
        if (sc && sc.points > topPts && r.meet_name) {
          topPts = sc.points;
          topMeetNote = `${r.meet_name} (${r.event}: ${formatMark(Number(r.time_seconds), isFieldDiscipline(r.event) ? 'jumps' : discipline)} • ${sc.points} pts)`;
        }
      });

      return { year: yr, evSummaries, topMeetNote };
    });

    return { primaryEvents: topTwo, headlineCards: cards, yearlyRows: rows };
  }, [races, athlete, discipline]);

  const uniqueMeets = new Set(races.map((r) => `${r.race_date}_${r.meet_name || ''}`)).size;
  let peakLevel = 'Development';
  let peakPts = 0;
  races.forEach((r) => {
    const sc = calculateApePoints(athlete.gender, athlete.age, athlete.grade, r.event, Number(r.time_seconds));
    if (sc && sc.points > peakPts) {
      peakPts = sc.points;
      peakLevel = sc.standardBadge;
    }
  });

  if (races.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
        {headlineCards.map((c) => (
          <div key={c.event} className="bg-slate-950 print:bg-slate-50 border border-slate-800 print:border-slate-300 rounded-xl p-3">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 print:text-slate-600 font-bold block">{c.event} WINDOW PB</span>
            <strong className="text-lg font-extrabold text-emerald-400 print:text-emerald-800 font-mono block">{c.bestFormatted}</strong>
            <span className="text-[10px] text-slate-400 print:text-slate-600 block mt-0.5">{c.deltaText}</span>
          </div>
        ))}
        <div className="bg-slate-950 print:bg-slate-50 border border-slate-800 print:border-slate-300 rounded-xl p-3">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 print:text-slate-600 font-bold block">COMPETITION VOLUME</span>
          <strong className="text-lg font-extrabold text-white print:text-slate-950 font-mono block">{uniqueMeets} Meets</strong>
          <span className="text-[10px] text-slate-400 print:text-slate-600 block mt-0.5">{races.length} total starts</span>
        </div>
        <div className="bg-slate-950 print:bg-slate-50 border border-slate-800 print:border-slate-300 rounded-xl p-3">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 print:text-slate-600 font-bold block">HIGHEST STANDARD</span>
          <strong className="text-lg font-extrabold text-amber-400 print:text-amber-700 block">{peakLevel}</strong>
          <span className="text-[10px] text-slate-400 print:text-slate-600 block mt-0.5">{peakPts > 0 ? `Peak ${peakPts} APE/WA pts` : 'APE Benchmark'}</span>
        </div>
      </div>

      {React.createElement(AthletePassportProgressionChart, { primaryEvents, yearlyRows, discipline })}
      {yearlyRows.length > 0 && primaryEvents.length > 0 && (
        <div className="bg-slate-950 print:bg-white border border-slate-800 print:border-slate-300 rounded-xl p-4 overflow-x-auto">
          <h3 className="font-bold text-sm text-emerald-400 print:text-emerald-800 mb-2">
            1. Year-on-Year Seasonal Progression (Season Best &amp; Average)
          </h3>
          <table className="w-full text-left text-xs">
            <thead className="text-slate-400 print:text-slate-700 border-b border-slate-800 print:border-slate-300">
              <tr>
                <th className="py-2">Season</th>
                {primaryEvents.map((ev) => (
                  <th key={ev}>{ev} Best (Season Avg)</th>
                ))}
                <th>Key Milestones &amp; Top Meet</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 print:divide-slate-200">
              {yearlyRows.map((row) => (
                <tr key={row.year}>
                  <td className="py-2 font-bold text-white print:text-slate-950">{row.year}</td>
                  {row.evSummaries.map((s) => (
                    <td key={s.event} className="font-mono text-emerald-300 print:text-emerald-800 font-semibold">
                      {s.bestLabel}
                    </td>
                  ))}
                  <td className="text-slate-300 print:text-slate-700">{row.topMeetNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
