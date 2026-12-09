const singWithLoudLastDay = "2026-12-22";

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
  return isEventDateUpcoming(singWithLoudLastDay, now);
}
