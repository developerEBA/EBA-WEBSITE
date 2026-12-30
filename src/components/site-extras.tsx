"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { isChristmasGreetingActive, nextChristmasGreetingChange } from "@/lib/christmas-greeting";

const MerchPopup = dynamic(() => import("@/components/shop/merch-popup"), { ssr: false });
const LoudAnnouncementPopup = dynamic(() => import("@/components/shop/loud-announcement-popup"), { ssr: false });
const ChristmasGreeting = dynamic(() => import("@/components/christmas-greeting"), { ssr: false });
const WinterEffects = dynamic(
  () => import("@/components/winter-effects").then((module) => module.WinterEffects),
  { ssr: false },
);

function subscribeToChristmas(notify: () => void) {
  let timer = 0;
  const update = () => {
    window.clearTimeout(timer);
    notify();
    const now = Date.now();
    const next = nextChristmasGreetingChange(now);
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

/** Keep optional overlays and seasonal effects out of the initial route bundle. */
export function SiteExtras() {
  const christmas = useSyncExternalStore(subscribeToChristmas, isChristmasGreetingActive, () => false);
  return <>
    {christmas ? <ChristmasGreeting /> : <><MerchPopup /><LoudAnnouncementPopup /></>}
    <WinterEffects />
  </>;
}
