"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { Heart, X } from "lucide-react";
import { isChristmasGreetingActive } from "@/lib/christmas-greeting";
import "./christmas-greeting.css";

const storageKey = "eba-christmas-greeting-dismissed-2026";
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
  const dismissed = useRef(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const excluded = /^\/editorial(\/|$)/.test(pathname);

  useEffect(() => {
    if (excluded || dismissed.current || !isChristmasGreetingActive()) return;
    try { if (sessionStorage.getItem(storageKey)) return; } catch { /* memory fallback */ }
    let cancelled = false;
    let delayElapsed = false;
    let artworkReady = false;
    const reveal = () => {
      if (!cancelled && delayElapsed && artworkReady && isChristmasGreetingActive() && !dismissed.current) {
        setVisible(true);
      }
    };
    // Fetch after hydration at low priority, and let the actual image decode
    // finish before showing the card. A timeout still allows the paper fallback.
    const artwork = artworkUrls.map(url => {
      const art = new window.Image();
      art.fetchPriority = "low";
      art.decoding = "async";
      art.src = url;
      return art.decode();
    });
    void Promise.allSettled(artwork).then(() => { artworkReady = true; reveal(); });
    const timer = window.setTimeout(() => { delayElapsed = true; reveal(); }, 1800);
    const fallback = window.setTimeout(() => { artworkReady = true; reveal(); }, 5000);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.clearTimeout(fallback);
    };
  }, [excluded]);

  function dismiss() {
    dismissed.current = true;
    try { sessionStorage.setItem(storageKey, "1"); } catch { /* memory fallback */ }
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
