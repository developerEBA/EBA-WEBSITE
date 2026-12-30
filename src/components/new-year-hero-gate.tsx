"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { X, ArrowRight } from "lucide-react";
import {
  canShowNewYearGreeting, deferNewYearGreeting, isNewYearGreetingActive,
  newYearGreetingEndsAt, newYearGreetingMaxAppearances, newYearGreetingSessionKey,
  readNewYearGreetingSession, recordNewYearGreetingAppearance, type NewYearGreetingSession,
} from "@/lib/new-year-greeting";
import "./new-year-hero-gate.css";

const closedArtwork = "/images/new-year-2027/eba-gate.webp";
const yearArtwork = "/images/new-year-2027/eba-kinetic-year.svg";
const tileColumns = 16;
const tileRows = 6;
const tiles = Array.from({ length: tileColumns * tileRows }, (_, index) => ({
  index,
  column: index % tileColumns,
  row: Math.floor(index / tileColumns),
}));

function KineticWall({ fallback }: { fallback: boolean }) {
  return <div className={"new-year-kinetic-wall" + (fallback ? " is-fallback" : "")} aria-hidden="true">
    {fallback && <span className="new-year-kinetic-fallback">2027</span>}
    {tiles.map(({ index, column, row }) => <span key={index} className="new-year-kinetic-cell">
      <span className="new-year-kinetic-tile" style={{
        "--tile-x": `${column / (tileColumns - 1) * 100}%`,
        "--tile-y": `${row / (tileRows - 1) * 100}%`,
        "--tile-delay": `${440 + (column + row) * 48}ms`,
        "--tile-tone": ["#124936", "#0c3c2d", "#15503a", "#103f30", "#0b3629"][(column * 3 + row * 2) % 5],
      } as CSSProperties} />
    </span>)}
  </div>;
}

function persist(session: NewYearGreetingSession) {
  try { sessionStorage.setItem(newYearGreetingSessionKey, JSON.stringify(session)); } catch { /* Memory still caps appearances in this mount. */ }
}

export default function NewYearHeroGate() {
  const anchor = useRef<HTMLSpanElement>(null);
  const gate = useRef<HTMLElement>(null);
  const greeting = useRef<HTMLHeadingElement>(null);
  const session = useRef<NewYearGreetingSession | null>(null);
  const [visible, setVisible] = useState(false);
  const [opened, setOpened] = useState(false);
  const [yearFallback, setYearFallback] = useState(false);
  const returnFocus = useRef(false);

  useEffect(() => {
    if (visible || !isNewYearGreetingActive()) return;
    if (!session.current) {
      let raw: string | null = null;
      try { raw = sessionStorage.getItem(newYearGreetingSessionKey); } catch {}
      session.current = readNewYearGreetingSession(raw);
      persist(session.current);
    }
    if (session.current.shown >= newYearGreetingMaxAppearances) return;
    let cancelled = false;
    let shown = false;
    let timer = 0;
    // Ready artwork before opening; do not wait indefinitely on a weak connection.
    const art = [closedArtwork, yearArtwork].map(src => {
      const image = new window.Image();
      image.decoding = "async";
      image.fetchPriority = "low";
      image.src = src;
      return image;
    });
    const start = Date.now();
    const check = () => {
      window.clearTimeout(timer);
      const state = session.current;
      const now = Date.now();
      if (cancelled || shown || !state || !isNewYearGreetingActive(now) || state.shown >= newYearGreetingMaxAppearances) return;
      const hero = anchor.current?.closest(".hero");
      const heading = hero?.querySelector("h1");
      const headingRect = heading?.getBoundingClientRect();
      const heroRect = hero?.getBoundingClientRect();
      const artworkReady = art.every(image => image.complete && image.naturalWidth > 0);
      const visibleHero = Boolean(headingRect && heroRect && headingRect.top >= 0 && headingRect.top < window.innerHeight * .7 && heroRect.bottom > headingRect.top + 220);
      // Never pop up over a user already working with the original hero buttons.
      const heroFocused = Boolean(hero?.contains(document.activeElement) && document.activeElement?.matches(":focus-visible"));
      if (document.hidden || !visibleHero || heroFocused || (!artworkReady && now - start < 4500)) {
        timer = window.setTimeout(check, 700);
        return;
      }
      if (!canShowNewYearGreeting(state, now)) {
        timer = window.setTimeout(check, Math.min(Math.max(50, state.nextAt - now), 30_000));
        return;
      }
      shown = true;
      const next = recordNewYearGreetingAppearance(state, now);
      if (next.shown === state.shown) return;
      session.current = next;
      persist(next);
      setOpened(false);
      setYearFallback(!(art[1].complete && art[1].naturalWidth > 0));
      setVisible(true);
    };
    timer = window.setTimeout(check, Math.min(Math.max(0, session.current.nextAt - Date.now()), 1800));
    document.addEventListener("visibilitychange", check);
    window.addEventListener("focus", check);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("focus", check);
    };
  }, [visible]);

  // Anchor precisely to the original hero's title, not to the top of the screen.
  // The navbar is never enclosed, covered or made inert by the greeting.
  useLayoutEffect(() => {
    if (!visible || !gate.current) return;
    const node = gate.current;
    const hero = node.closest<HTMLElement>(".hero");
    const title = hero?.querySelector<HTMLElement>(".hero-content h1");
    if (!hero || !title) return;
    const measure = () => {
      const outer = hero.getBoundingClientRect();
      const inner = title.getBoundingClientRect();
      const header = document.querySelector(".site-header")?.getBoundingClientRect();
      const left = Math.max(12, inner.left - outer.left);
      const top = Math.max(0, inner.top - outer.top, header && outer.top >= -10 ? header.bottom - outer.top + 12 : 0);
      node.style.setProperty("--gate-left", left + "px");
      node.style.setProperty("--gate-top", top + "px");
      node.style.setProperty("--gate-bottom", Math.min(18, Math.max(8, outer.height - top - 240)) + "px");
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(hero);
    observer.observe(title);
    window.addEventListener("resize", measure);
    // Block only the hero content covered by the gate. Other sections, navbar and
    // page scrolling remain available, and the original DOM resumes on close.
    const covered = Array.from(hero.querySelectorAll<HTMLElement>(".hero-content, .hero-signature, .video-control"));
    const previous = covered.map(element => ({ element, inert: element.inert, visibility: element.style.visibility }));
    covered.forEach(element => { element.inert = true; element.style.visibility = "hidden"; });
    const video = hero.querySelector<HTMLVideoElement>("video.hero-video");
    const resumeVideo = Boolean(video && !video.paused);
    const keepVideoPaused = () => video?.pause();
    video?.addEventListener("play", keepVideoPaused);
    video?.pause();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      previous.forEach(({ element, inert, visibility }) => { element.inert = inert; element.style.visibility = visibility; });
      video?.removeEventListener("play", keepVideoPaused);
      const bounds = hero.getBoundingClientRect();
      if (resumeVideo && video && !document.hidden && bounds.bottom > 0 && bounds.top < window.innerHeight) {
        void video.play().catch(() => {});
      }
      if (returnFocus.current) {
        returnFocus.current = false;
        hero.querySelector<HTMLElement>(".hero-buttons a")?.focus({ preventScroll: true });
      }
    };
  }, [visible]);

  const dismiss = useCallback(() => {
    if (gate.current?.contains(document.activeElement)) returnFocus.current = true;
    if (session.current) {
      session.current = deferNewYearGreeting(session.current);
      persist(session.current);
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && gate.current?.contains(document.activeElement)) dismiss();
    };
    const expire = () => { if (!isNewYearGreetingActive()) dismiss(); };
    const timer = window.setTimeout(expire, Math.max(0, newYearGreetingEndsAt - Date.now()));
    document.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", expire);
    window.addEventListener("focus", expire);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", expire);
      window.removeEventListener("focus", expire);
    };
  }, [visible, dismiss]);

  useEffect(() => {
    if (visible && opened) greeting.current?.focus({ preventScroll: true });
  }, [visible, opened]);

  return <>
    <span ref={anchor} hidden aria-hidden="true" />
    {visible && <section ref={gate} className={"new-year-gate" + (opened ? " is-open" : "")} aria-label="EBA New Year greeting" data-new-year-gate data-stage={opened ? "greeting" : "closed"}>
      <div className="new-year-gate-reveal" aria-hidden={!opened} inert={!opened}>
        <div className="new-year-gate-scrim" />
        <div className="new-year-gate-copy">
          <h2 ref={greeting} tabIndex={-1} className="new-year-kinetic-title"><span className="new-year-gate-wish">Happy New Year<span className="sr-only"> 2027</span></span></h2>
          <KineticWall fallback={yearFallback} />
          <div className="new-year-gate-message">
            <span className="new-year-gate-line" aria-hidden="true" />
            <p>Thank you for being part of our journey. Here’s to another year of building remarkable brands, creating meaningful connections and making lasting impact.</p>
            <span className="new-year-gate-signoff">From all of us at Eni Brand Architect</span>
          </div>
        </div>
      </div>
      <div className="new-year-gate-doors" aria-hidden="true">
        <div className="new-year-gate-door new-year-gate-door-left" />
        <div className="new-year-gate-door new-year-gate-door-right" />
        <div className="new-year-gate-glow" />
      </div>
      {!opened && <button type="button" className="new-year-gate-open" onClick={() => setOpened(true)} aria-label="Open the door to 2027">
        <span className="new-year-gate-seal" aria-hidden="true">eba<span>.</span></span>
        <span className="new-year-gate-invitation">A new chapter awaits</span>
        <span className="new-year-gate-action">Open the gate <ArrowRight size={18} aria-hidden="true" /></span>
      </button>}
      <button type="button" aria-label="Close New Year greeting" className="new-year-gate-close" onClick={dismiss}><X size={21} strokeWidth={1.8} aria-hidden="true" /></button>
    </section>}
  </>;
}
