import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

function num(v: any): number | null {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export async function POST(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const body = await req.json().catch(() => ({}));

    const token =
      url.searchParams.get('token') ||
      req.headers.get('x-sync-token') ||
      body.token ||
      '';

    if (!token) {
      return NextResponse.json({ error: 'Missing sync token' }, { status: 401 });
    }

    // Support direct JSON, Apple Shortcuts, Android Health Connect, or Health Auto Export payload
    const metrics: any[] = body?.data?.metrics || [];
    const workouts: any[] = body?.data?.workouts || [];

    const findMetric = (names: string[]) => {
      const m = metrics.find((x) => names.includes((x.name || '').toLowerCase()));
      return m?.data?.[0]?.qty ?? m?.qty ?? null;
    };

    const sleepHours =
      num(body.sleep_hours) ??
      num(body.sleepHours) ??
      num(findMetric(['sleep_analysis', 'sleep', 'asleep']));

    const restingHr =
      num(body.resting_hr) ??
      num(body.restingHeartRate) ??
      num(findMetric(['resting_heart_rate', 'restingheartrate']));

    const hrvMs =
      num(body.hrv_ms) ??
      num(body.hrv) ??
      num(findMetric(['heart_rate_variability', 'hrv_sdnn', 'hrv_rmssd']));

    const recoveryScore = num(body.recovery_score) ?? num(body.recoveryScore);

    const firstWorkout = workouts[0] || body.workout || {};
    const workoutTitle =
      body.workout_title ||
      body.workoutTitle ||
      firstWorkout.name ||
      firstWorkout.type ||
      null;

    const workoutMins =
      num(body.workout_mins) ??
      num(body.duration_mins) ??
      (num(firstWorkout.duration) ? Math.round(Number(firstWorkout.duration) / 60) : null);

    const workoutDistM =
      num(body.workout_distance_m) ??
      num(body.distance_m) ??
      (num(firstWorkout.distance) ? Math.round(Number(firstWorkout.distance) * 1000) : null);

    const workoutAvgHr =
      num(body.workout_avg_hr) ??
      num(body.avg_hr) ??
      num(firstWorkout.avgHeartRate?.qty ?? firstWorkout.avgHeartRate);

    const source =
      body.source ||
      url.searchParams.get('source') ||
      (metrics.length || workouts.length ? 'Apple Health' : 'Mobile Health');

    const logDate =
      (body.date || body.log_date || new Date().toISOString().slice(0, 10)).slice(0, 10);

    const { data, error } = await supabase.rpc('ingest_apple_android_health_sync', {
      p_token: token,
      p_source: source,
      p_log_date: logDate,
      p_sleep_hours: sleepHours,
      p_resting_hr: restingHr ? Math.round(restingHr) : null,
      p_hrv_ms: hrvMs ? Math.round(hrvMs) : null,
      p_recovery_score: recoveryScore ? Math.round(recoveryScore) : null,
      p_workout_title: workoutTitle,
      p_workout_mins: workoutMins ? Math.round(workoutMins) : null,
      p_workout_distance_m: workoutDistM,
      p_workout_avg_hr: workoutAvgHr ? Math.round(workoutAvgHr) : null,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ status: 'synced', ...data });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Sync error' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    endpoint: 'FAST Athletics AMS Apple Health & Android Health Connect Webhook',
  });
}
