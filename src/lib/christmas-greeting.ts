// Christmas week (December 25–31, 2026) in Lagos (WAT, UTC+1). Keep the greeting separate from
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
