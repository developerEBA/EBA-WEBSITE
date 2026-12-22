// Start the Sing with Loud popup at midnight on Dec 22 in Lagos (UTC+1).
export const singWithLoudStartAt = Date.UTC(2026, 11, 21, 23, 0, 0);
export const singWithLoudTransitionAt = Date.UTC(2026, 11, 22, 11, 0, 0);

export function isSingWithLoudTransitionComplete(now = new Date()) {
  return now.getTime() >= singWithLoudTransitionAt;
}

export function getLagosCalendarDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Africa/Lagos",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export function isEventDateUpcoming(lastEventDay: string, now = new Date()) {
  return getLagosCalendarDate(now) <= lastEventDay;
}

export function isSingWithLoudPopupScheduled(now = new Date()) {
  return now.getTime() >= singWithLoudStartAt && !isSingWithLoudTransitionComplete(now);
}
