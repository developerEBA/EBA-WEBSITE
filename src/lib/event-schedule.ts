// Keep the founder birthday popup active through midnight at the end of Dec 21 in Lagos (UTC+1).
export const founderBirthdayPopupExpiryAt = Date.UTC(2026, 11, 21, 23, 0, 0);
export const singWithLoudTransitionAt = Date.UTC(2026, 11, 22, 11, 0, 0);

export function isSingWithLoudTransitionComplete(now = new Date()) {
  return now.getTime() >= singWithLoudTransitionAt;
}

export function isFounderBirthdayPopupScheduled(now = new Date()) {
  return now.getTime() < founderBirthdayPopupExpiryAt;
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
  return now.getTime() >= founderBirthdayPopupExpiryAt && !isSingWithLoudTransitionComplete(now);
}
