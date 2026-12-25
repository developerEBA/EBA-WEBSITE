"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { Heart, X } from "lucide-react";
import {
  canShowChristmasGreeting, christmasGreetingEndsAt, christmasGreetingMaxAppearances,
  christmasGreetingSessionKey, deferChristmasGreeting, isChristmasGreetingActive,
  readChristmasGreetingSession, recordChristmasGreetingAppearance, type ChristmasGreetingSession,
} from "@/lib/christmas-greeting";
import "./christmas-greeting.css";

const artworkUrls = ["/images/eba-christmas-card.webp", "/images/eba-christmas-inside.webp"];
const flakes = Array.from({ length: 10 }, (_, i) => ({
  left: `${(i * 37 + 4) % 100}%`,
  "--flake-size": `${3 + (i * 7) % 5}px`,
  "--flake-drift": `${(i * 13) % 50 - 25}px`,
  animationDuration: `${7 + (i * 3) % 7}s`,
  animationDelay: `${-((i * 11) % 12)}s`,
} as CSSProperties));

function CardLogo() {
  return <span className="christmas-card-logo" aria-label="EBA">eba<span>.</span></span>;
}

export default function ChristmasGreeting() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [opened, setOpened] = useState(false);
  const sessionRef = useRef<ChristmasGreetingSession | null>(null);
  const artworkPromise = useRef<Promise<unknown> | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const excluded = /^\/editorial(\/|$)/.test(pathname);

  useEffect(() => {
    if (excluded || visible || !isChristmasGreetingActive()) return;
    if (!sessionRef.current) {
      let raw: string | null = null;
      try { raw = sessionStorage.getItem(christmasGreetingSessionKey); } catch { /* memory fallback */ }
      sessionRef.current = readChristmasGreetingSession(raw);
    }
    const session = sessionRef.current;
    if (session.shown >= christmasGreetingMaxAppearances || session.nextAt >= christmasGreetingEndsAt) return;

    let cancelled = false;
    let committed = false;
    let artworkReady = false;
    let timer = 0;
    function schedule() {
      window.clearTimeout(timer);
      if (cancelled || committed || document.hidden || !isChristmasGreetingActive()) return;
      const now = Date.now();
      if (session.nextAt > now) {
        timer = window.setTimeout(schedule, session.nextAt - now);
        return;
      }
      if (!artworkReady || !canShowChristmasGreeting(session, now)) return;
      committed = true;
      const next = recordChristmasGreetingAppearance(session, now);
      sessionRef.current = next;
      try { sessionStorage.setItem(christmasGreetingSessionKey, JSON.stringify(next)); } catch { /* memory fallback */ }
      setOpened(false);
      setVisible(true);
    }

    // Decode once per component and keep the lightweight artwork cached
    // between appearances. Do not delay the initial page load.
    artworkPromise.current ??= Promise.allSettled(artworkUrls.map(url => {
      const art = new window.Image();
      art.fetchPriority = "low";
      art.decoding = "async";
      art.src = url;
      return art.decode();
    }));
    void artworkPromise.current.then(() => { artworkReady = true; schedule(); });
    const fallback = window.setTimeout(() => { artworkReady = true; schedule(); }, 5000);
    document.addEventListener("visibilitychange", schedule);
    window.addEventListener("focus", schedule);
    timer = window.setTimeout(schedule, Math.max(0, session.nextAt - Date.now()));
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.clearTimeout(fallback);
      document.removeEventListener("visibilitychange", schedule);
      window.removeEventListener("focus", schedule);
    };
  }, [excluded, visible]);

  function dismiss() {
    if (!visible || !sessionRef.current) return;
    const next = deferChristmasGreeting(sessionRef.current);
    sessionRef.current = next;
    try { sessionStorage.setItem(christmasGreetingSessionKey, JSON.stringify(next)); } catch { /* memory fallback */ }
    setVisible(false);
  }

  function openCard() {
    setOpened(true);
    closeButton.current?.focus({ preventScroll: true });
  }

  return <Dialog.Root open={visible && !excluded} onOpenChange={next => { if (!next) dismiss(); }}>
    <Dialog.Portal>
      <Dialog.Overlay className="christmas-card-overlay" />
      <Dialog.Content className="christmas-card-dialog" data-card-open={opened} onOpenAutoFocus={event => { event.preventDefault(); openButton.current?.focus({ preventScroll: true }); }}>
        <Dialog.Title className="sr-only">A Christmas card from Eni Brand Architect</Dialog.Title>
        <Dialog.Description className="sr-only">Open the card to read our Christmas wishes, or close it to return to the website.</Dialog.Description>
        <div className="christmas-card-book">
          <Dialog.Close ref={closeButton} className="christmas-card-close" aria-label="Close Christmas card"><X size={20} aria-hidden="true" /></Dialog.Close>
          <div className="christmas-card-pages">
            <div className="christmas-card-paper" aria-hidden={!opened}>
              <div className="christmas-card-mobile-art" aria-hidden="true"><CardLogo /></div>
              <div className="christmas-card-message" aria-live={opened ? "polite" : "off"}>
                <h2><span>Merry</span><em>Christmas!</em></h2>
                <span className="christmas-card-flourish" aria-hidden="true"><Heart size={18} /></span>
                <p>May the magic of Christmas fill your home with love, your heart with peace, and your days with reasons to smile.</p>
                <p className="christmas-card-wish">Here’s to beautiful memories and brighter beginnings.</p>
                <span className="christmas-card-divider" aria-hidden="true">✦</span>
                <p className="christmas-card-signoff"><span>With love &amp; festive cheer,</span><strong>The EBA Family</strong><small>Eni Brand Architect</small></p>
              </div>
            </div>
            <div className="christmas-card-inside" aria-hidden="true"><CardLogo /></div>
            <div className="christmas-card-flap">
              <div className="christmas-card-cover" aria-hidden={opened}>
                <CardLogo />
                <div className="christmas-card-invitation">
                  <h2>A little Christmas magic<br /><em>just for you</em></h2>
                  <button ref={openButton} className="christmas-card-open" type="button" onClick={openCard} aria-expanded={opened} disabled={opened}>Click me <Heart size={17} fill="currentColor" aria-hidden="true" /></button>
                </div>
                <span className="christmas-card-twinkle twinkle-one" aria-hidden="true">✦</span>
                <span className="christmas-card-twinkle twinkle-two" aria-hidden="true">✧</span>
              </div>
            </div>
            <div className="christmas-card-snow" aria-hidden="true">{flakes.map((style, index) => <i key={index} style={style} />)}</div>
          </div>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}
