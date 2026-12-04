"use client";

import { useEffect, useRef, useState } from "react";
import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { isKalinePopupScheduled } from "@/lib/event-popup-schedule";
import "./loud-announcement-popup.css";

const storageKey = "eba-loud-announcement-dismissals-v2";
const maxDismissals = 3;

export default function LoudAnnouncementPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [afterKaline, setAfterKaline] = useState(false);
  const [waitingForVideo, setWaitingForVideo] = useState(false);
  const [nextDelay, setNextDelay] = useState(8000);
  const dismissals = useRef(0);
  const excluded = /^\/(shop|editorial)(\/|$)/.test(pathname);

  useEffect(() => {
    const updateSchedule = () => setAfterKaline(!isKalinePopupScheduled());
    updateSchedule();
    const scheduleCheck = window.setInterval(updateSchedule, 30_000);
    return () => window.clearInterval(scheduleCheck);
  }, []);

  useEffect(() => {
    const waitForVideo = () => setWaitingForVideo(true);
    const resumeAfterVideo = () => {
      setNextDelay(15_000);
      setWaitingForVideo(false);
    };
    window.addEventListener("eba-loud-poster-dismissed", waitForVideo);
    window.addEventListener("eba-loud-teaser-dismissed", resumeAfterVideo);
    return () => {
      window.removeEventListener("eba-loud-poster-dismissed", waitForVideo);
      window.removeEventListener("eba-loud-teaser-dismissed", resumeAfterVideo);
    };
  }, []);

  useEffect(() => {
    if (excluded || open || !afterKaline || waitingForVideo) return;
    try {
      const saved = Number(sessionStorage.getItem(storageKey));
      if (Number.isFinite(saved)) dismissals.current = Math.max(dismissals.current, saved);
    } catch { /* Keep the count in memory if storage is unavailable. */ }
    if (dismissals.current >= maxDismissals) return;
    const timer = window.setTimeout(() => {
      setOpen(true);
      setNextDelay(8000);
    }, nextDelay);
    return () => window.clearTimeout(timer);
  }, [afterKaline, excluded, nextDelay, open, waitingForVideo]);

  function dismiss() {
    dismissals.current += 1;
    try { sessionStorage.setItem(storageKey, String(dismissals.current)); } catch {}
    window.dispatchEvent(new Event("eba-loud-poster-dismissed"));
    setOpen(false);
  }

  return (
    <Dialog.Root modal={false} open={open && !excluded} onOpenChange={(nextOpen) => { if (!nextOpen && open) dismiss(); }}>
      <Dialog.Portal>
        <Dialog.Content className="loud-announcement-popup" aria-describedby="loud-announcement-description">
          <Dialog.Title className="sr-only">Sing with Loud 2.0</Dialog.Title>
          <Dialog.Description id="loud-announcement-description" className="sr-only">
            Sing with Loud 2.0 live in concert December 22 at 7 PM at The Podium, Lekki.
          </Dialog.Description>
          <Dialog.Close className="loud-announcement-close" aria-label="Close announcement popup">
            <span>Close</span><X size={17} aria-hidden="true" />
          </Dialog.Close>
          <img
            className="loud-announcement-image"
            src="/images/shop/loud-december-22-2026.jpg"
            alt="Sing with Loud 2.0 live in concert December 22 at 7 PM at The Podium, Lekki."
            width={2160}
            height={2700}
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
