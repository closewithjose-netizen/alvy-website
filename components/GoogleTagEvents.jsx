'use client';

import { useEffect } from 'react';

// Sends a GA4/Google Ads event when someone taps a phone or email link,
// or a guide checkout button.
export default function GoogleTagEvents() {
  useEffect(() => {
    function onClick(e) {
      const buy = e.target.closest && e.target.closest('a[data-event="guide_checkout"]');
      if (buy && window.gtag) {
        window.gtag('event', 'begin_checkout', {
          item_id: buy.getAttribute('data-guide'),
          page_path: window.location.pathname
        });
        return;
      }
      const a = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
      if (!a || !window.gtag) return;
      const isPhone = a.getAttribute('href').startsWith('tel:');
      window.gtag('event', isPhone ? 'phone_click' : 'email_click', {
        link_url: a.getAttribute('href'),
        page_path: window.location.pathname
      });
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
