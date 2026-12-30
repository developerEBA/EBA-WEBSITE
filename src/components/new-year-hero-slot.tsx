"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { greetingSeason, serverGreetingSeason, subscribeToGreetingSeason } from "@/lib/seasonal-greetings";

const NewYearHeroGate = dynamic(() => import("./new-year-hero-gate"), { ssr: false });

/** No gate script, artwork or CSS is needed outside its seasonal window. */
export function NewYearHeroSlot() {
  const season = useSyncExternalStore(subscribeToGreetingSeason, greetingSeason, serverGreetingSeason);
  return season === "new-year" ? <NewYearHeroGate /> : null;
}
