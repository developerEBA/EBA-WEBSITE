"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { greetingSeason, subscribeToGreetingSeason, serverGreetingSeason } from "@/lib/seasonal-greetings";

const MerchPopup = dynamic(() => import("@/components/shop/merch-popup"), { ssr: false });
const LoudAnnouncementPopup = dynamic(() => import("@/components/shop/loud-announcement-popup"), { ssr: false });
const WinterEffects = dynamic(
  () => import("@/components/winter-effects").then((module) => module.WinterEffects),
  { ssr: false },
);

/** Keep optional overlays and seasonal effects out of the initial route bundle. */
export function SiteExtras() {
  const season = useSyncExternalStore(subscribeToGreetingSeason, greetingSeason, serverGreetingSeason);
  return <>
    {season === "none" && <><MerchPopup /><LoudAnnouncementPopup /></>}
    {season !== "new-year" && <WinterEffects />}
  </>;
}
