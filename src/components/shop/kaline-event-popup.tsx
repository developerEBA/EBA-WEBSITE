"use client";

import { useEffect, useRef, useState } from "react";
import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { isKalinePopupScheduled } from "@/lib/event-popup-schedule";
import Image from "next/image";
import "./kaline-event-popup.css";

const storageKey = "eba-kaline-event-dismissals-v1";
const maxDismissals = 3;
const ticketUrl = "https://kaline.cirquu.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAaeSQZSUciZy_AzgBE6ixRM2U8rdSsBWotApzvAnvRajQESuKN1TZO9G9q9FMg_aem_DBi21YiI_T2ewSN_JbuOFQto";

export default function KalineEventPopup() {
  const pathname = usePathname();
  const [scheduled, setScheduled] = useState(false);
  const [open, setOpen] = useState(false);
  const dismissals = useRef(0);
  const excluded = /^\/(shop|editorial)(\/|$)/.test(pathname);

  useEffect(() => {
    const updateSchedule = () => {
      const isScheduled = isKalinePopupScheduled();
      setScheduled(isScheduled);
      if (!isScheduled) setOpen(false);
    };
    updateSchedule();
    const scheduleCheck = window.setInterval(updateSchedule, 30_000);
    return () => window.clearInterval(scheduleCheck);
  }, []);

  useEffect(() => {
    if (!scheduled || excluded || open) return;
    try {
      const saved = Number(sessionStorage.getItem(storageKey));
      if (Number.isFinite(saved)) dismissals.current = Math.max(dismissals.current, saved);
    } catch { /* Keep the count in memory if storage is unavailable. */ }
    if (dismissals.current >= maxDismissals) return;
    const timer = window.setTimeout(() => setOpen(true), 8000);
    return () => window.clearTimeout(timer);
  }, [excluded, open, scheduled]);

  function dismiss() {
    dismissals.current += 1;
    try { sessionStorage.setItem(storageKey, String(dismissals.current)); } catch {}
    setOpen(false);
  }

  return <Dialog.Root modal={false} open={open && scheduled && !excluded} onOpenChange={(nextOpen) => { if (!nextOpen && open) dismiss(); }}>
    <Dialog.Portal>
      <Dialog.Content className="kaline-event-popup" aria-describedby="kaline-event-description">
        <Dialog.Close className="kaline-event-close" aria-label="Close Kaline event announcement"><span>Close</span><X size={17} aria-hidden="true"/></Dialog.Close>
        <Dialog.Title className="sr-only">Christmas with Kaliné — December 3, 2026</Dialog.Title>
        <Dialog.Description id="kaline-event-description" className="sr-only">Kaliné featuring the AfroSymphonic Orchestra at Terra Kulture, Lagos. Doors open at 6 PM and the show starts at 7 PM. Get tickets.</Dialog.Description>
        <a className="kaline-event-poster-link" href={ticketUrl} target="_blank" rel="noopener noreferrer" aria-label="View Christmas with Kaliné tickets and event details">
          <Image className="kaline-event-poster" src="/images/events/kaline-christmas-2026.webp" alt="Christmas with Kaliné featuring the AfroSymphonic Orchestra, December 3, 2026 at Terra Kulture, Lagos. Doors 6 PM, show 7 PM. Tickets from ₦50,000." width={1170} height={1560} priority />
        </a>
        <a className="kaline-event-tickets" href={ticketUrl} target="_blank" rel="noopener noreferrer">Get tickets <span aria-hidden="true">↗</span></a>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}
