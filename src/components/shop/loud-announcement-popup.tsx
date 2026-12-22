"use client";

import { useEffect, useRef, useState } from "react";
import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { isSingWithLoudPopupScheduled, singWithLoudStartAt, singWithLoudTransitionAt } from "@/lib/event-schedule";
import "./loud-announcement-popup.css";

const storageKey = "eba-loud-announcement-dismissals-v4";
const maxDismissals = 3;

export default function LoudAnnouncementPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scheduled, setScheduled] = useState(false);
  const [nextDelay, setNextDelay] = useState(8000);
  const dismissals = useRef(0);
  const excluded = /^\/(shop|editorial)(\/|$)/.test(pathname);

  useEffect(() => {
    let scheduleCheck = 0;
    const scheduleNextChange = () => {
      window.clearTimeout(scheduleCheck);
      const now = Date.now();
      const nextChange = now < singWithLoudStartAt ? singWithLoudStartAt : singWithLoudTransitionAt;
      if (nextChange > now) scheduleCheck = window.setTimeout(updateSchedule, nextChange - now);
    };
    const updateSchedule = () => {
      const active = isSingWithLoudPopupScheduled();
      setScheduled(active);
      if (!active) setOpen(false);
      scheduleNextChange();
    };
    updateSchedule();
    window.addEventListener("focus", updateSchedule);
    document.addEventListener("visibilitychange", updateSchedule);
    return () => {
      window.clearTimeout(scheduleCheck);
      window.removeEventListener("focus", updateSchedule);
      document.removeEventListener("visibilitychange", updateSchedule);
    };
  }, []);

  useEffect(() => {
    if (excluded || open || !scheduled) return;
    try {
      const saved = Number(sessionStorage.getItem(storageKey));
      if (Number.isFinite(saved)) dismissals.current = Math.max(dismissals.current, saved);
    } catch { /* Keep the count in memory if storage is unavailable. */ }
    if (dismissals.current >= maxDismissals) return;
    const flyerWarmup = window.setTimeout(() => {
      const flyer = new window.Image();
      flyer.decoding = "async";
      flyer.src = "/images/shop/loud-december-22-2026.webp";
    }, Math.max(0, nextDelay - 4_000));
    const timer = window.setTimeout(() => {
      setOpen(true);
    }, nextDelay);
    return () => {
      window.clearTimeout(flyerWarmup);
      window.clearTimeout(timer);
    };
  }, [excluded, nextDelay, open, scheduled]);

  function dismiss() {
    dismissals.current += 1;
    try { sessionStorage.setItem(storageKey, String(dismissals.current)); } catch {}
    setNextDelay(15_000);
    setOpen(false);
  }

  return (
    <Dialog.Root modal={false} open={open && !excluded} onOpenChange={(nextOpen) => { if (nextOpen) setOpen(true); }}>
      <Dialog.Portal>
        <Dialog.Content className="loud-announcement-popup" aria-describedby="loud-announcement-description" onEscapeKeyDown={dismiss}>
          <Dialog.Title className="sr-only">Sing with Loud 2.0</Dialog.Title>
          <Dialog.Description id="loud-announcement-description" className="sr-only">
            Sing with Loud 2.0 live in concert December 22 at 7 PM at The Podium, Lekki.
          </Dialog.Description>
          <button type="button" className="loud-announcement-close" aria-label="Close announcement popup" onClick={dismiss}>
            <span>Close</span><X size={17} aria-hidden="true" />
          </button>
          <Image
            className="loud-announcement-image"
            unoptimized
            priority
            src="/images/shop/loud-december-22-2026.webp"
            alt="Sing with Loud 2.0 live in concert December 22 at 7 PM at The Podium, Lekki."
            width={1200}
            height={1500}
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
