"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

const snowflakes = Array.from({ length: 20 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  animationDuration: `${12 + (index * 7) % 13}s`,
  animationDelay: `${-((index * 11) % 25)}s`,
  opacity: 0.45 + ((index * 13) % 50) / 100,
  "--snow-drift": `${(index * 19) % 120 - 60}px`,
  "--snow-size": `${6 + (index * 5) % 7}px`,
} as CSSProperties));

export function WinterEffects() {
  const dustLayer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = dustLayer.current;
    if (!layer) return;

    let lastParticleAt = 0;
    const addPixelDust = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || document.hidden) return;
      const now = performance.now();
      if (now - lastParticleAt < 130) return;
      lastParticleAt = now;

      for (let index = 0; index < 1; index += 1) {
        const particle = document.createElement("span");
        particle.className = "winter-cursor-pixel";
        particle.style.left = `${event.clientX + (Math.random() - 0.5) * 10}px`;
        particle.style.top = `${event.clientY + (Math.random() - 0.5) * 10}px`;
        particle.style.setProperty("--pixel-size", `${2 + Math.random() * 2}px`);
        particle.style.setProperty("--pixel-drift", `${(Math.random() - 0.5) * 24}px`);
        layer.appendChild(particle);
        window.setTimeout(() => particle.remove(), 700);
      }
    };

    window.addEventListener("pointermove", addPixelDust, { passive: true });
    return () => {
      window.removeEventListener("pointermove", addPixelDust);
      layer.replaceChildren();
    };
  }, []);

  return <>
    <div className="winter-cold-wash" aria-hidden="true" />
    <div className="winter-snowfall" aria-hidden="true">
      {snowflakes.map((flake, index) => <span className="winter-snowflake" key={index} style={flake}>❄︎</span>)}
    </div>
    <div className="winter-cursor-dust" ref={dustLayer} aria-hidden="true" />
  </>;
}
