'use client';

import { useEffect } from 'react';

// Sends a GA4/Google Ads event whenever someone taps a phone or email link.
export default function GoogleTagEvents() {
  useEffect(() => {
    function onClick(e) {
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
