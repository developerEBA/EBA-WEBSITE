const kalineLastDay = "2026-12-03";

/** Use Lagos calendar dates so the campaign switches at local midnight. */
export function isKalinePopupScheduled(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Africa/Lagos",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const datePart = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const lagosDate = `${datePart("year")}-${datePart("month")}-${datePart("day")}`;

  return lagosDate <= kalineLastDay;
}
