export const FREE_TRIAL_DAYS = 14;

export interface IndependentTrialStatus {
  isIndependentFree: boolean;
  daysUsed: number;
  daysRemaining: number;
  isTrialExpired: boolean;
}

export function getIndependentTrialStatus(profile: any): IndependentTrialStatus {
  const isIndependentFree = Boolean(profile && !profile.coach_id && !profile.is_pro);
  if (!isIndependentFree) {
    return {
      isIndependentFree: false,
      daysUsed: 0,
      daysRemaining: FREE_TRIAL_DAYS,
      isTrialExpired: false,
    };
  }

  const createdRaw = profile.created_at || profile.auth_created_at;
  if (!createdRaw) {
    return {
      isIndependentFree: true,
      daysUsed: 0,
      daysRemaining: FREE_TRIAL_DAYS,
      isTrialExpired: false,
    };
  }

  const createdMs = Date.parse(createdRaw);
  const elapsedMs = Math.max(0, Date.now() - createdMs);
  const daysUsed = Math.floor(elapsedMs / (1000 * 60 * 60 * 24));
  const daysRemaining = Math.max(0, FREE_TRIAL_DAYS - daysUsed);

  return {
    isIndependentFree: true,
    daysUsed,
    daysRemaining,
    isTrialExpired: daysRemaining === 0,
  };
}

export function getIndependentCoachTrialStatus(profile: any, isAssistant = false): IndependentTrialStatus {
  const isIndependentCoach = Boolean(
    profile &&
    profile.role === 'coach' &&
    !isAssistant &&
    !profile.program_manager_id &&
    !profile.is_pro &&
    !profile.license_key_used
  );
  if (!isIndependentCoach) {
    return { isIndependentFree: false, daysUsed: 0, daysRemaining: FREE_TRIAL_DAYS, isTrialExpired: false };
  }
  const createdRaw = profile.created_at || profile.auth_created_at;
  if (!createdRaw) {
    return { isIndependentFree: true, daysUsed: 0, daysRemaining: FREE_TRIAL_DAYS, isTrialExpired: false };
  }
  const createdMs = Date.parse(createdRaw);
  const elapsedMs = Math.max(0, Date.now() - createdMs);
  const daysUsed = Math.floor(elapsedMs / (1000 * 60 * 60 * 24));
  const daysRemaining = Math.max(0, FREE_TRIAL_DAYS - daysUsed);
  return {
    isIndependentFree: true,
    daysUsed,
    daysRemaining,
    isTrialExpired: daysRemaining === 0,
  };
}
