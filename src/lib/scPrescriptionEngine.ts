export type ScGoal =
  | 'max_strength'
  | 'explosive_power'
  | 'speed_strength'
  | 'muscular_endurance'
  | 'endurance';

export interface ScExerciseTemplate {
  id: string;
  name: string;
  category: 'lower_push' | 'lower_hinge' | 'upper_push' | 'upper_pull' | 'plyometric' | 'core_conditioning';
  baseBwRatio: number; // Reference working capacity relative to body_weight_kg (e.g., 1.25 for Back Squat)
  isBodyweight?: boolean;
  baseReps?: number;
}

export interface PrescribedExercise {
  name: string;
  sets: number;
  repsLabel: string;
  loadKg: number | null;
  loadNote: string;
  restLabel: string;
  tempoCue: string;
}

export const SC_GOAL_META: Record<
  ScGoal,
  {
    label: string;
    intensityPct: number;
    sets: number;
    repsRange: string;
    rest: string;
    tempo: string;
    summary: string;
  }
> = {
  max_strength: {
    label: 'Max Strength',
    intensityPct: 85,
    sets: 4,
    repsRange: '4–5 reps',
    rest: '3 min',
    tempo: 'Controlled eccentric (3s), forceful drive',
    summary: 'Heavy neural recruitment (82–88% est. capacity) to raise peak force output.',
  },
  explosive_power: {
    label: 'Explosive Power',
    intensityPct: 60,
    sets: 4,
    repsRange: '3–4 reps',
    rest: '2.5 min',
    tempo: 'Maximal bar / jump velocity every rep',
    summary: 'High-velocity ballistic & Olympic derivatives (55–65%) matched to sprint force profile.',
  },
  speed_strength: {
    label: 'Speed-Strength (Explosiveness)',
    intensityPct: 45,
    sets: 4,
    repsRange: '5–6 reps',
    rest: '2 min',
    tempo: 'Reactive, zero pause, explosive concentric',
    summary: 'Rapid rate-of-force development (40–50%) for ground-contact stiffness & acceleration.',
  },
  muscular_endurance: {
    label: 'Muscular Endurance',
    intensityPct: 65,
    sets: 3,
    repsRange: '14–18 reps',
    rest: '60 sec',
    tempo: 'Smooth rhythmic cadence (2s down / 1s up)',
    summary: 'Sustained local muscular stamina scaled directly from 1-min push-up, sit-up & squat-jump capacity.',
  },
  endurance: {
    label: 'Aerobic & Glycolytic Endurance',
    intensityPct: 50,
    sets: 4,
    repsRange: '20–25 reps / 45s work',
    rest: '45 sec',
    tempo: 'Continuous controlled metabolic pace',
    summary: 'High-density circuit & lactate-buffering intervals scaled to body weight and conditioning index.',
  },
};

export const DEFAULT_SC_EXERCISES: ScExerciseTemplate[] = [
  { id: 'sq', name: 'Back Squat / Goblet Squat', category: 'lower_push', baseBwRatio: 1.25 },
  { id: 'rdl', name: 'Trap Bar Deadlift / RDL', category: 'lower_hinge', baseBwRatio: 1.4 },
  { id: 'bp', name: 'Barbell / Dumbbell Bench Press', category: 'upper_push', baseBwRatio: 0.85 },
  { id: 'row', name: 'Chest-Supported Row / Pull-Up', category: 'upper_pull', baseBwRatio: 0.75 },
  { id: 'sj', name: 'Weighted Squat Jump / Box Jump', category: 'plyometric', baseBwRatio: 0.35 },
  { id: 'core', name: 'V-Ups / Hanging Knee Raises', category: 'core_conditioning', baseBwRatio: 0, isBodyweight: true, baseReps: 16 },
];

export function prescribeWorkoutForAthlete(
  athlete: any,
  latestTest: any | null,
  goal: ScGoal,
  exercises: ScExerciseTemplate[]
): {
  prescribed: PrescribedExercise[];
  basisSummary: string;
  bodyWeightKg: number;
} {
  const meta = SC_GOAL_META[goal];
  const age = Number(athlete?.age) || 17;
  const isFemale =
    (athlete?.gender || '').toLowerCase().startsWith('g') ||
    (athlete?.gender || '').toLowerCase().startsWith('f');

  const bodyWeightKg = Number(latestTest?.body_weight_kg) || (age <= 13 ? 45 : isFemale ? 56 : 65);
  const pushups = Number(latestTest?.pushups_1min_reps) || 0;
  const situps = Number(latestTest?.situps_1min_reps) || 0;
  const squatJumps = Number(latestTest?.squat_jumps_1min_reps) || 0;
  const t20 = Number(latestTest?.time_20m_sec) || 0;
  const t40 = Number(latestTest?.time_40m_sec) || 0;

  // Performance readiness multiplier derived from latest fitness & biomechanics test
  let perfFactor = isFemale ? 0.86 : 1.0;
  if (age <= 13) perfFactor *= 0.65; // Youth safety cap for Primary U7-U13
  else if (age <= 15) perfFactor *= 0.82; // Adolescent safety scaling

  if (squatJumps > 0) perfFactor *= Math.max(0.85, Math.min(1.22, squatJumps / 38));
  if (pushups > 0 && (goal === 'muscular_endurance' || goal === 'endurance')) {
    perfFactor *= Math.max(0.85, Math.min(1.2, pushups / 35));
  }
  // Faster 20m/40m sprint velocity increases explosive power & speed-strength readiness
  if (t20 > 0 && (goal === 'explosive_power' || goal === 'speed_strength')) {
    const v20 = 20 / t20; // m/s
    perfFactor *= Math.max(0.9, Math.min(1.18, v20 / 6.6));
  }

  // Rep scaling for endurance / bodyweight movements from latest 1-min test scores
  const enduranceRatio =
    squatJumps > 0 || pushups > 0 || situps > 0
      ? Math.max(0.75, Math.min(1.35, ((squatJumps || 35) + (pushups || 32) + (situps || 38)) / 105))
      : 1.0;

  const prescribed: PrescribedExercise[] = exercises.map((ex) => {
    if (ex.isBodyweight || ex.baseBwRatio <= 0) {
      const base = ex.baseReps || (goal === 'muscular_endurance' || goal === 'endurance' ? 20 : 12);
      const reps = Math.max(8, Math.round(base * enduranceRatio));
      return {
        name: ex.name,
        sets: meta.sets,
        repsLabel: `${reps} reps`,
        loadKg: null,
        loadNote: 'Bodyweight (scaled to 1-min core/endurance test)',
        restLabel: meta.rest,
        tempoCue: meta.tempo,
      };
    }

    const estCapacityKg = bodyWeightKg * ex.baseBwRatio * perfFactor;
    const rawKg = estCapacityKg * (meta.intensityPct / 100);
    // Round cleanly to nearest 2.5 kg gym plate increment (minimum 5 kg)
    const loadKg = Math.max(5, Math.round(rawKg / 2.5) * 2.5);

    let repsLabel = meta.repsRange;
    if (goal === 'muscular_endurance') {
      repsLabel = `${Math.max(12, Math.round(15 * enduranceRatio))} reps`;
    } else if (goal === 'endurance') {
      repsLabel = `${Math.max(16, Math.round(22 * enduranceRatio))} reps`;
    }

    return {
      name: ex.name,
      sets: meta.sets,
      repsLabel,
      loadKg,
      loadNote: `${meta.intensityPct}% target • BW ${bodyWeightKg}kg`,
      restLabel: meta.rest,
      tempoCue: meta.tempo,
    };
  });

  const basisParts = [`BW: ${bodyWeightKg}kg`];
  if (squatJumps > 0) basisParts.push(`Squat Jumps: ${squatJumps}/min`);
  if (pushups > 0) basisParts.push(`Push-Ups: ${pushups}/min`);
  if (t20 > 0) basisParts.push(`20m: ${t20}s`);
  if (t40 > 0) basisParts.push(`40m: ${t40}s`);

  return {
    prescribed,
    basisSummary: latestTest
      ? `Calibrated from ${latestTest.test_date} test (${basisParts.join(' • ')})`
      : `Baseline profile estimate (${bodyWeightKg}kg • Age ${age}) — log a Fitness Test to auto-calibrate`,
    bodyWeightKg,
  };
}
