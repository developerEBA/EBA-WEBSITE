// Christmas (December 25–31, 2026) in Lagos (WAT, UTC+1). New Year takes over at midnight. Keep the greeting separate from
// the website's general festive decorations so it can expire independently.
export const christmasGreetingStartsAt = Date.UTC(2026, 11, 24, 23);
export const christmasGreetingEndsAt = Date.UTC(2026, 11, 31, 23);

export function isChristmasGreetingActive(now = Date.now()) {
  return now >= christmasGreetingStartsAt && now < christmasGreetingEndsAt;
}

export function nextChristmasGreetingChange(now = Date.now()) {
  if (now < christmasGreetingStartsAt) return christmasGreetingStartsAt;
  if (now < christmasGreetingEndsAt) return christmasGreetingEndsAt;
  return null;
}

export const christmasGreetingMaxAppearances = 4;
export const christmasGreetingInitialDelay = 1800;
export const christmasGreetingRepeatDelays = [45_000, 120_000, 300_000] as const;
export const christmasGreetingSessionKey = "eba-christmas-greeting-appearances-2026-v2";

export type ChristmasGreetingSession = { shown: number; nextAt: number };

export function readChristmasGreetingSession(raw: string | null, now = Date.now()): ChristmasGreetingSession {
  if (raw) {
    try {
      const { shown, nextAt } = JSON.parse(raw);
      if (Number.isInteger(shown) && shown >= 0 && shown <= christmasGreetingMaxAppearances &&
          Number.isFinite(nextAt) && nextAt >= 0) return { shown, nextAt };
    } catch { /* Invalid or legacy storage starts a new schedule. */ }
  }
  return { shown: 0, nextAt: now + christmasGreetingInitialDelay };
}

export function canShowChristmasGreeting(session: ChristmasGreetingSession, now = Date.now()) {
  return isChristmasGreetingActive(now) && session.shown < christmasGreetingMaxAppearances && now >= session.nextAt;
}

// Store a fallback deadline at appearance time so refreshing an open card
// cannot bypass the four-appearance limit. Dismissing it starts the full wait.
export function deferChristmasGreeting(session: ChristmasGreetingSession, now = Date.now()): ChristmasGreetingSession {
  const wait = christmasGreetingRepeatDelays[session.shown - 1];
  return { ...session, nextAt: wait === undefined ? christmasGreetingEndsAt : now + wait };
}

export function recordChristmasGreetingAppearance(session: ChristmasGreetingSession, now = Date.now()): ChristmasGreetingSession {
  if (!canShowChristmasGreeting(session, now)) return session;
  return deferChristmasGreeting({ ...session, shown: session.shown + 1 }, now);
}
