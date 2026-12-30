"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { greetingSeason, subscribeToGreetingSeason, serverGreetingSeason } from "@/lib/seasonal-greetings";

const MerchPopup = dynamic(() => import("@/components/shop/merch-popup"), { ssr: false });
const LoudAnnouncementPopup = dynamic(() => import("@/components/shop/loud-announcement-popup"), { ssr: false });
const ChristmasGreeting = dynamic(() => import("@/components/christmas-greeting"), { ssr: false });
const WinterEffects = dynamic(
  () => import("@/components/winter-effects").then((module) => module.WinterEffects),
  { ssr: false },
);

/** Keep optional overlays and seasonal effects out of the initial route bundle. */
export function SiteExtras() {
  const season = useSyncExternalStore(subscribeToGreetingSeason, greetingSeason, serverGreetingSeason);
  return <>
    {season === "christmas" ? <ChristmasGreeting /> : season === "none" ? <><MerchPopup /><LoudAnnouncementPopup /></> : null}
    {season !== "new-year" && <WinterEffects />}
  </>;
}
