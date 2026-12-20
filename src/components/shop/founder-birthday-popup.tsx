'use client';

import { useEffect, useState } from 'react';
import { Dialog } from 'radix-ui';
import { X } from 'lucide-react';
import Image from 'next/image';
import { founderBirthdayPopupExpiryAt, isFounderBirthdayPopupScheduled } from '@/lib/event-schedule';
import './founder-birthday-popup.css';

const dismissedKey = 'eba-founder-birthday-dismissed-2026';

export default function FounderBirthdayPopup() {
  const [scheduled, setScheduled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let timer = 0;
    const update = () => {
      const active = isFounderBirthdayPopupScheduled();
      setScheduled(active);
      if (!active) setOpen(false);
    };
    update();
    const remaining = founderBirthdayPopupExpiryAt - Date.now();
    if (remaining > 0) timer = window.setTimeout(update, remaining);
    window.addEventListener('focus', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('focus', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    if (!scheduled) return;
    try {
      if (sessionStorage.getItem(dismissedKey) === '1') return;
    } catch { /* Continue without persistence when browser storage is unavailable. */ }
    const image = new window.Image();
    image.decoding = 'async';
    image.src = '/images/founder-birthday-2026.webp';
    const timer = window.setTimeout(() => setOpen(true), 1800);
    return () => window.clearTimeout(timer);
  }, [scheduled]);

  function dismiss() {
    try { sessionStorage.setItem(dismissedKey, '1'); } catch {}
    setOpen(false);
  }

  return <Dialog.Root modal={false} open={open && scheduled} onOpenChange={next => { if (!next && open) dismiss(); }}>
    <Dialog.Portal>
      <Dialog.Overlay className="founder-birthday-overlay" />
      <Dialog.Content className="founder-birthday-popup" aria-describedby="founder-birthday-description">
        <Dialog.Title className="sr-only">Happy birthday, Eniivy</Dialog.Title>
        <Dialog.Description id="founder-birthday-description" className="sr-only">A birthday message from EBA to its founder.</Dialog.Description>
        <Dialog.Close className="founder-birthday-close" aria-label="Close birthday message"><span>Close</span><X size={16} aria-hidden="true" /></Dialog.Close>
        <Image src="/images/founder-birthday-2026.webp" alt="Happy birthday, Eniivy! Founder, Eni Brand Architect." width={1200} height={1500} sizes="(max-width: 520px) 92vw, 460px" priority unoptimized />
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}
