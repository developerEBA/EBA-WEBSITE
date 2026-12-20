"use client";

import Link from "next/link";
import Image from "next/image";
import type { ComponentProps } from "react";

type BrandLogoProps = Omit<ComponentProps<typeof Link>, "href" | "children">;

let clickSound: HTMLAudioElement | undefined;
// Turn this off to remove the seasonal decoration without changing the logo.
const SHOW_CHRISTMAS_HAT = true;

export function BrandLogo({ className = "", onClick, ...props }: BrandLogoProps) {
  return <Link {...props} href="/#site-top" scroll className={`logo ${className}`.trim()} aria-label="EBA home" onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    clickSound ??= new Audio("/audio/eba-click.wav");
    clickSound.volume = 0.45;
    clickSound.currentTime = 0;
    void clickSound.play().catch(() => {});
  }}><span className="logo-word"><span className="logo-e">e{SHOW_CHRISTMAS_HAT && <Image className="logo-christmas-hat" src="/images/eba-santa-hat.png" alt="" width={1181} height={915} priority />}</span>ba<span>.</span></span></Link>;
}
