import { isChristmasGreetingActive, nextChristmasGreetingChange } from "@/lib/christmas-greeting";
import { isNewYearGreetingActive, nextNewYearGreetingChange } from "@/lib/new-year-greeting";

export type GreetingSeason = "christmas" | "new-year" | "none";

export function greetingSeason(now = Date.now()): GreetingSeason {
  if (isNewYearGreetingActive(now)) return "new-year";
  if (isChristmasGreetingActive(now)) return "christmas";
  return "none";
}

export function nextGreetingChange(now = Date.now()) {
  const upcoming = [nextChristmasGreetingChange(now), nextNewYearGreetingChange(now)].filter((time): time is number => time !== null && time > now);
  return upcoming.length ? Math.min(...upcoming) : null;
}

/** Wake both the homepage gate and optional site extras at midnight, including an already open tab. */
export function subscribeToGreetingSeason(notify: () => void) {
  let timer = 0;
  const update = () => {
    window.clearTimeout(timer);
    notify();
    const now = Date.now();
    const next = nextGreetingChange(now);
    if (next !== null) timer = window.setTimeout(update, Math.min(next - now, 2_147_483_647));
  };
  update();
  window.addEventListener("focus", update);
  document.addEventListener("visibilitychange", update);
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener("focus", update);
    document.removeEventListener("visibilitychange", update);
  };
}

export const serverGreetingSeason = (): GreetingSeason => "none";
