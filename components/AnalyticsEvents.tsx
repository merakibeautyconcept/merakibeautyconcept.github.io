'use client';

import { useEffect } from 'react';

// Sends conversion events to Google Analytics when a visitor taps
// a WhatsApp link or an "Agende agora" (booking) link anywhere on the site.
export default function AnalyticsEvents() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      const gtag = (window as any).gtag;
      if (typeof gtag !== 'function') return;
      if (href.includes('wa.me')) {
        gtag('event', 'whatsapp_click', { link_url: href });
      } else if (href.endsWith('#agendamento')) {
        gtag('event', 'booking_click', { link_url: href });
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  return null;
}
