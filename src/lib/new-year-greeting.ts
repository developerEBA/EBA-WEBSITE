// All bounds are absolute Lagos time (UTC+1); no server or visitor timezone assumptions.
// The existing holiday greeting ends at this same midnight, then the New Year
// experience runs through January 10. Outside the window the homepage is untouched.
export const newYearGreetingStartsAt = Date.UTC(2026, 11, 31, 23);
export const newYearGreetingEndsAt = Date.UTC(2027, 0, 10, 23);
export const newYearGreetingMaxAppearances = 4;
export const newYearGreetingInitialDelay = 1800;
export const newYearGreetingRepeatDelays = [45_000, 120_000, 300_000] as const;
export const newYearGreetingSessionKey = "eba-new-year-gate-2027-v1";

export type NewYearGreetingSession = { shown: number; nextAt: number };

export function isNewYearGreetingActive(now = Date.now()) {
  return now >= newYearGreetingStartsAt && now < newYearGreetingEndsAt;
}

export function nextNewYearGreetingChange(now = Date.now()) {
  if (now < newYearGreetingStartsAt) return newYearGreetingStartsAt;
  if (now < newYearGreetingEndsAt) return newYearGreetingEndsAt;
  return null;
}

export function readNewYearGreetingSession(raw: string | null, now = Date.now()): NewYearGreetingSession {
  try {
    if (raw) {
      const { shown, nextAt } = JSON.parse(raw);
      if (Number.isInteger(shown) && shown >= 0 && shown <= newYearGreetingMaxAppearances &&
          Number.isFinite(nextAt) && nextAt >= 0) return { shown, nextAt };
    }
  } catch { /* Invalid storage restarts the schedule. */ }
  return { shown: 0, nextAt: now + newYearGreetingInitialDelay };
}

export function canShowNewYearGreeting(session: NewYearGreetingSession, now = Date.now()) {
  return isNewYearGreetingActive(now) && session.shown < newYearGreetingMaxAppearances && now >= session.nextAt;
}

export function deferNewYearGreeting(session: NewYearGreetingSession, now = Date.now()): NewYearGreetingSession {
  const wait = newYearGreetingRepeatDelays[session.shown - 1];
  return { ...session, nextAt: wait === undefined ? newYearGreetingEndsAt : now + wait };
}

export function recordNewYearGreetingAppearance(session: NewYearGreetingSession, now = Date.now()): NewYearGreetingSession {
  if (!canShowNewYearGreeting(session, now)) return session;
  return deferNewYearGreeting({ ...session, shown: session.shown + 1 }, now);
}
