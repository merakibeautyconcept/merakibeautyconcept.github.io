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
      const fbq = (window as any).fbq;
      if (href.includes('wa.me')) {
        if (typeof gtag === 'function') gtag('event', 'whatsapp_click', { link_url: href });
        if (typeof fbq === 'function') fbq('track', 'Contact');
      } else if (href.endsWith('#agendamento')) {
        if (typeof gtag === 'function') gtag('event', 'booking_click', { link_url: href });
        if (typeof fbq === 'function') fbq('track', 'Lead');
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  return null;
}
