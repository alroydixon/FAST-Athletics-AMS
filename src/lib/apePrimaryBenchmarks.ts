export interface PrimaryApeAnchor {
  m1000: number;
  m500: number;
  isField?: boolean;
}

export const PRIMARY_APE_BENCHMARKS: Record<
  'Boy' | 'Girl',
  Record<string, Record<string, PrimaryApeAnchor>>
> = {
  Boy: {
    U7: {
      '60m': { m1000: 8.66, m500: 11.44 },
      '80m': { m1000: 11.37, m500: 14.13 },
    },
    U8: {
      '60m': { m1000: 8.28, m500: 11.27 },
      '80m': { m1000: 10.87, m500: 13.90 },
    },
    U9: {
      '60m': { m1000: 7.94, m500: 11.10 },
      '80m': { m1000: 10.44, m500: 13.71 },
    },
    U10: {
      '80m': { m1000: 10.04, m500: 12.63 },
      '100m': { m1000: 12.17, m500: 15.55 },
      '1200m': { m1000: 197.02, m500: 256.88 },
      '70mH': { m1000: 11.47, m500: 17.31 },
      HJ: { m1000: 1.52, m500: 1.18, isField: true },
      LJ: { m1000: 4.82, m500: 3.73, isField: true },
      SP: { m1000: 13.09, m500: 6.06, isField: true },
    },
    U11: {
      '80m': { m1000: 9.70, m500: 12.20 },
      '100m': { m1000: 11.76, m500: 15.01 },
      '1200m': { m1000: 191.87, m500: 250.17 },
      '70mH': { m1000: 10.52, m500: 15.87 },
      HJ: { m1000: 1.61, m500: 1.25, isField: true },
      LJ: { m1000: 5.31, m500: 4.11, isField: true },
      SP: { m1000: 14.98, m500: 6.93, isField: true },
    },
    U12: {
      '100m': { m1000: 11.35, m500: 14.49 },
      '150m': { m1000: 16.99, m500: 22.02 },
      '1200m': { m1000: 187.79, m500: 244.85 },
      '75mH': { m1000: 11.00, m500: 16.60 },
      '150mH': { m1000: 20.69, m500: 26.57 },
      HJ: { m1000: 1.70, m500: 1.31, isField: true },
      LJ: { m1000: 5.78, m500: 4.47, isField: true },
      SP: { m1000: 15.60, m500: 7.22, isField: true },
      DT: { m1000: 47.21, m500: 20.05, isField: true },
      HT: { m1000: 47.28, m500: 13.14, isField: true },
      JT: { m1000: 48.00, m500: 27.45, isField: true },
    },
    U13: {
      '100m': { m1000: 11.11, m500: 14.18 },
      '200m': { m1000: 22.81, m500: 29.99 },
      '800m': { m1000: 122.59, m500: 148.19 },
      '1500m': { m1000: 238.54, m500: 330.03 },
      '3000m': { m1000: 521.86, m500: 799.05 },
      '80mH': { m1000: 11.00, m500: 16.60 },
      '200mH': { m1000: 26.14, m500: 33.57 },
      HJ: { m1000: 1.77, m500: 1.37, isField: true },
      PV: { m1000: 4.45, m500: 3.41, isField: true },
      LJ: { m1000: 6.24, m500: 4.82, isField: true },
      SP: { m1000: 17.59, m500: 8.14, isField: true },
      DT: { m1000: 52.01, m500: 22.09, isField: true },
      HT: { m1000: 49.34, m500: 13.71, isField: true },
      JT: { m1000: 55.89, m500: 31.96, isField: true },
    },
  },
  Girl: {
    U7: {
      '60m': { m1000: 8.78, m500: 11.44 },
      '80m': { m1000: 10.68, m500: 14.13 },
    },
    U8: {
      '60m': { m1000: 8.64, m500: 11.27 },
      '80m': { m1000: 10.51, m500: 13.90 },
    },
    U9: {
      '60m': { m1000: 8.52, m500: 11.10 },
      '80m': { m1000: 10.36, m500: 13.71 },
    },
    U10: {
      '80m': { m1000: 10.22, m500: 13.52 },
      '100m': { m1000: 12.70, m500: 17.57 },
      '1200m': { m1000: 233.13, m500: 341.90 },
      '70mH': { m1000: 11.62, m500: 19.41 },
      HJ: { m1000: 1.36, m500: 1.06, isField: true },
      LJ: { m1000: 4.47, m500: 3.45, isField: true },
      SP: { m1000: 11.58, m500: 3.96, isField: true },
    },
    U11: {
      '80m': { m1000: 10.09, m500: 13.36 },
      '100m': { m1000: 12.55, m500: 17.36 },
      '1200m': { m1000: 225.00, m500: 329.98 },
      '70mH': { m1000: 11.22, m500: 18.74 },
      HJ: { m1000: 1.50, m500: 1.16, isField: true },
      LJ: { m1000: 4.97, m500: 3.83, isField: true },
      SP: { m1000: 12.76, m500: 4.37, isField: true },
    },
    U12: {
      '100m': { m1000: 12.40, m500: 17.16 },
      '150m': { m1000: 18.60, m500: 25.73 },
      '1200m': { m1000: 219.61, m500: 322.08 },
      '75mH': { m1000: 11.36, m500: 18.99 },
      '150mH': { m1000: 20.51, m500: 35.58 },
      HJ: { m1000: 1.60, m500: 1.24, isField: true },
      LJ: { m1000: 5.36, m500: 4.13, isField: true },
      SP: { m1000: 13.53, m500: 4.63, isField: true },
      DT: { m1000: 48.19, m500: 18.75, isField: true },
      HT: { m1000: 54.95, m500: 15.78, isField: true },
      JT: { m1000: 42.01, m500: 18.85, isField: true },
    },
    U13: {
      '100m': { m1000: 12.29, m500: 17.00 },
      '200m': { m1000: 24.90, m500: 35.91 },
      '800m': { m1000: 134.36, m500: 197.04 },
      '1500m': { m1000: 268.71, m500: 394.08 },
      '75mH': { m1000: 10.99, m500: 18.37 },
      '200mH': { m1000: 26.78, m500: 46.46 },
      HJ: { m1000: 1.67, m500: 1.29, isField: true },
      LJ: { m1000: 5.65, m500: 4.36, isField: true },
      SP: { m1000: 14.14, m500: 4.84, isField: true },
      DT: { m1000: 48.53, m500: 18.89, isField: true },
      HT: { m1000: 55.21, m500: 15.86, isField: true },
      JT: { m1000: 49.00, m500: 21.98, isField: true },
    },
  },
};

function mapPrimaryEventKey(ev: string): string {
  const low = ev.trim().toLowerCase().replace(/\s+/g, '');
  if (low === 'highjump' || low === 'hj') return 'HJ';
  if (low === 'polevault' || low === 'pv') return 'PV';
  if (low === 'longjump' || low === 'lj') return 'LJ';
  if (low === 'shotput' || low === 'sp') return 'SP';
  if (low === 'discus' || low === 'discusthrow' || low === 'dt') return 'DT';
  if (low === 'hammer' || low === 'hammerthrow' || low === 'ht') return 'HT';
  if (low === 'javelin' || low === 'javelinthrow' || low === 'jt') return 'JT';
  return ev.trim().replace(/\s+/g, '');
}

export function calculatePrimaryApePoints(
  gender: string | null | undefined,
  age: number,
  eventName: string,
  markValue: number
): { points: number; ageGroup: string; isField: boolean } | null {
  if (!markValue || markValue <= 0 || age > 13) return null;
  const g: 'Boy' | 'Girl' =
    (gender || '').toLowerCase().startsWith('g') ||
    (gender || '').toLowerCase().startsWith('f')
      ? 'Girl'
      : 'Boy';

  const clampedAge = Math.max(7, Math.min(13, Math.round(age)));
  const ageGroup = `U${clampedAge}`;
  const key = mapPrimaryEventKey(eventName);
  const anchor = PRIMARY_APE_BENCHMARKS[g]?.[ageGroup]?.[key];
  if (!anchor) return null;

  const rawPoints = anchor.isField
    ? 1000 - ((anchor.m1000 - markValue) / (anchor.m1000 - anchor.m500)) * 500
    : 1000 - ((markValue - anchor.m1000) / (anchor.m500 - anchor.m1000)) * 500;

  return {
    points: Math.max(0, Math.min(1000, Math.round(rawPoints))),
    ageGroup,
    isField: Boolean(anchor.isField),
  };
}
