"use client";

import Link from "next/link";
import Image from "next/image";
import type { ComponentProps } from "react";
import { CHRISTMAS_DECORATIONS_ENABLED } from "@/lib/christmas-config";

type BrandLogoProps = Omit<ComponentProps<typeof Link>, "href" | "children">;

let clickSound: HTMLAudioElement | undefined;

export function BrandLogo({ className = "", onClick, ...props }: BrandLogoProps) {
  return <Link {...props} href="/#site-top" scroll className={`logo ${className}`.trim()} aria-label="EBA home" onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    clickSound ??= new Audio("/audio/eba-click.wav");
    clickSound.volume = 0.45;
    clickSound.currentTime = 0;
    void clickSound.play().catch(() => {});
  }}>{CHRISTMAS_DECORATIONS_ENABLED ? <Image className="logo-image" src="/images/eba-logo-festive.webp" alt="EBA" width={600} height={253} sizes="(max-width: 600px) 100px, 160px" priority unoptimized /> : <span className="logo-word">eba<span>.</span></span>}</Link>;
}
