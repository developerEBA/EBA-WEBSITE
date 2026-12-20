"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const MerchPopup = dynamic(() => import("@/components/shop/merch-popup"), { ssr: false });
const FounderBirthdayPopup = dynamic(() => import("@/components/shop/founder-birthday-popup"), { ssr: false });
const LoudAnnouncementPopup = dynamic(() => import("@/components/shop/loud-announcement-popup"), { ssr: false });
const WinterEffects = dynamic(
  () => import("@/components/winter-effects").then((module) => module.WinterEffects),
  { ssr: false },
);

/** Keep optional overlays and seasonal effects out of the initial route bundle. */
export function SiteExtras() {
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  if (!ready) return null;

  return <>
    <MerchPopup />
    <FounderBirthdayPopup />
    <LoudAnnouncementPopup />
    <WinterEffects />
  </>;
}
