"use client";

import { useEffect, useRef, useState } from "react";
import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { isKalinePopupScheduled } from "@/lib/event-popup-schedule";
import "./loud-teaser-popup.css";

const storageKey = "eba-loud-teaser-dismissals-v1";
const maxDismissals = 3;

export default function LoudTeaserPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [afterKaline, setAfterKaline] = useState(false);
  const dismissals = useRef(0);
  const excluded = /^\/(shop|editorial)(\/|$)/.test(pathname);

  useEffect(() => {
    const updateSchedule = () => setAfterKaline(!isKalinePopupScheduled());
    updateSchedule();
    const scheduleCheck = window.setInterval(updateSchedule, 30_000);
    return () => window.clearInterval(scheduleCheck);
  }, []);

  useEffect(() => {
    if (excluded || !afterKaline) return;
    try {
      const saved = Number(sessionStorage.getItem(storageKey));
      if (Number.isFinite(saved)) dismissals.current = Math.max(dismissals.current, saved);
    } catch { /* Keep the count in memory if storage is unavailable. */ }
    if (dismissals.current >= maxDismissals) return;

    let timer: number | undefined;
    const showAfterPoster = () => {
      if (dismissals.current >= maxDismissals) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setOpen(true), 450);
    };
    window.addEventListener("eba-loud-poster-dismissed", showAfterPoster);
    return () => {
      window.removeEventListener("eba-loud-poster-dismissed", showAfterPoster);
      window.clearTimeout(timer);
    };
  }, [afterKaline, excluded]);

  function dismiss() {
    dismissals.current += 1;
    try { sessionStorage.setItem(storageKey, String(dismissals.current)); } catch {}
    window.dispatchEvent(new Event("eba-loud-teaser-dismissed"));
    setOpen(false);
  }

  return (
    <Dialog.Root modal={false} open={open && !excluded} onOpenChange={(nextOpen) => { if (!nextOpen && open) dismiss(); }}>
      <Dialog.Portal>
        <Dialog.Content className="loud-teaser-popup" aria-describedby="loud-teaser-description">
          <Dialog.Title className="sr-only">Sing with Loud 2.0 teaser</Dialog.Title>
          <Dialog.Description id="loud-teaser-description" className="sr-only">
            Watch the Sing with Loud 2.0 event teaser.
          </Dialog.Description>
          <Dialog.Close className="loud-teaser-close" aria-label="Close video popup">
            <span>Close</span><X size={17} aria-hidden="true" />
          </Dialog.Close>
          <video
            className="loud-teaser-video"
            src="/videos/loud-teaser-iii.mp4"
            autoPlay
            muted
            controls
            playsInline
            preload="metadata"
            aria-label="Sing with Loud 2.0 event teaser"
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
