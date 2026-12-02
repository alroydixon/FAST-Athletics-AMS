import { BOY_APE_BENCHMARKS } from './apeBoyBenchmarks';
import { GIRL_APE_BENCHMARKS } from './apeGirlBenchmarks';
import { SENIOR_WA_BENCHMARKS } from './apeSeniorBenchmarks';
import { calculatePrimaryApePoints } from './apePrimaryBenchmarks';

export interface ApeResult {
  points: number;
  ageGroup: string;
  standard: string;
}

function normalizeEvent(ev: string): string {
  const low = ev.trim().toLowerCase().replace(/\s+/g, '');
  if (low === 'highjump' || low === 'hj') return 'HJ';
  if (low === 'polevault' || low === 'pv') return 'PV';
  if (low === 'longjump' || low === 'lj') return 'LJ';
  if (low === 'triplejump' || low === 'tj') return 'TJ';
  if (low === 'shotput' || low === 'sp') return 'SP';
  if (low === 'discus' || low === 'discusthrow' || low === 'dt') return 'DT';
  if (low === 'hammer' || low === 'hammerthrow' || low === 'ht') return 'HT';
  if (low === 'javelin' || low === 'javelinthrow' || low === 'jt') return 'JT';
  return ev.trim().replace(/\s+/g, '');
}

export function calculateApePoints(
  gender: string | null | undefined,
  age: number | null | undefined,
  eventName: string,
  markValue: number
): ApeResult | null {
  if (!markValue || markValue <= 0 || isNaN(markValue)) return null;

  const cleanEvent = normalizeEvent(eventName);
  const numericAge = Number(age) || 17;

  // 1. Primary Schools APE (2024–2027 ASA / SASA Tables: U7 – U13)
  if (numericAge <= 13) {
    const primary = calculatePrimaryApePoints(gender, numericAge, cleanEvent, markValue);
    if (primary) {
      return {
        points: primary.points,
        ageGroup: primary.ageGroup,
        standard: 'ASA/SASA Primary APE (2024–2027)',
      };
    }
  }

  const isFemale =
    (gender || '').toLowerCase().startsWith('g') ||
    (gender || '').toLowerCase().startsWith('f');

  // 2. Senior / University / Club (20+ uses World Athletics Senior Benchmarks)
  if (numericAge >= 20) {
    const sexKey = isFemale ? 'Women' : 'Men';
    const seniorBench = SENIOR_WA_BENCHMARKS[sexKey]?.[cleanEvent];
    if (!seniorBench) return null;

    const pts = seniorBench.isField
      ? 1000 - ((seniorBench.m1000 - markValue) / (seniorBench.m1000 - seniorBench.m500)) * 500
      : 1000 - ((markValue - seniorBench.m1000) / (seniorBench.m500 - seniorBench.m1000)) * 500;

    return {
      points: Math.max(0, Math.round(pts)),
      ageGroup: 'Senior',
      standard: 'World Athletics Senior Scoring',
    };
  }

  // 3. High Schools APE (2024–2027 ASA / SASA Tables: U14 – U19)
  const clampedHighSchoolAge = Math.max(14, Math.min(19, Math.round(numericAge)));
  const ageGroup = `U${clampedHighSchoolAge}`;
  const table = isFemale ? GIRL_APE_BENCHMARKS : BOY_APE_BENCHMARKS;
  const anchor = table[ageGroup]?.[cleanEvent];
  if (!anchor) return null;

  const points = anchor.isField
    ? 1000 - ((anchor.m1000 - markValue) / (anchor.m1000 - anchor.m500)) * 500
    : 1000 - ((markValue - anchor.m1000) / (anchor.m500 - anchor.m1000)) * 500;

  return {
    points: Math.max(0, Math.round(points)),
    ageGroup,
    standard: 'ASA/SASA High School APE (2024–2027)',
  };
}
