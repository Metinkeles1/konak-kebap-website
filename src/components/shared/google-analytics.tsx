'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { classifyLink, trackEvent } from '@/lib/analytics';
import { siteConfig } from '@/lib/site';

/**
 * GA4 + dönüşüm takibi. Tüm sayfalardaki telefon / WhatsApp / yol tarifi / sipariş
 * bağlantılarını tek dinleyiciyle yakalar; yeni bağlantılara ayrıca kod eklemek gerekmez.
 */
export function GoogleAnalytics() {
  const { gaId } = siteConfig;

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href]') : null;
      const match = link && classifyLink(link.href);
      if (match) trackEvent(match.event, { platform: match.platform });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  if (!gaId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', { allow_google_signals: false, allow_ad_personalization_signals: false });
        `}
      </Script>
    </>
  );
}
