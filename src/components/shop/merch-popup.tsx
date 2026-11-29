"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import "./merch-popup.css";

const storageKey = "eba-merch-popup-views";
const maxDismissals = 2;

export default function MerchPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dismissals = useRef(0);
  const excluded = /^\/(shop|editorial)(\/|$)/.test(pathname);

  useEffect(() => {
    if (excluded || open) return;
    try {
      const saved = Number(sessionStorage.getItem(storageKey));
      if (Number.isFinite(saved)) dismissals.current = Math.max(dismissals.current, saved);
    } catch { /* Keep the limit in memory if browser storage is unavailable. */ }
    if (dismissals.current >= maxDismissals) return;

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 2500);
    return () => window.clearTimeout(timer);
  }, [excluded, open]);

  function explore() {
    setOpen(false);
  }

  function dismiss() {
    dismissals.current += 1;
    try { sessionStorage.setItem(storageKey, String(dismissals.current)); } catch {}
    setOpen(false);
  }

  return (
    <Dialog.Root modal={false} open={open && !excluded} onOpenChange={(nextOpen) => { if (!nextOpen && open) dismiss(); }}>
      <Dialog.Portal>
        <Dialog.Content className="merch-popup" aria-describedby="merch-popup-description">
          <Dialog.Title className="sr-only">Get your EBA merch</Dialog.Title>
          <Dialog.Description id="merch-popup-description" className="sr-only">
            Wear the culture. Explore EBA clothing, cups and accessories in our company shop.
          </Dialog.Description>
          <Dialog.Close className="merch-popup-close" aria-label="Exit merchandise popup">
            <X size={18} aria-hidden="true" />
          </Dialog.Close>
          <Link href="/shop" onClick={explore} className="merch-popup-art" aria-label="Shop now — explore the EBA company shop">
            <img src="/images/shop/merch-popup.webp" alt="Get your EBA merch. EBA hoodies, T-shirts, caps, bags, cups and accessories. Shop now." width={1536} height={1024} />
          </Link>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
