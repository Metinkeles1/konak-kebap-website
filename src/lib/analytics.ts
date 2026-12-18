export type ConversionEvent =
  | 'phone_click'
  | 'whatsapp_click'
  | 'directions_click'
  | 'order_click'
  | 'social_click'
  | 'reservation_submit'
  | 'contact_submit';

type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  clarity?: (...args: unknown[]) => void;
};

/** Olayı GA4 ve Clarity'ye yollar. Kişisel veri (isim, telefon, mesaj) ASLA gönderme. */
export function trackEvent(name: ConversionEvent, params: Record<string, string> = {}) {
  if (typeof window === 'undefined') return;
  const w = window as AnalyticsWindow;
  w.gtag?.('event', name, params);
  w.clarity?.('event', name);
}

const HOSTS: Array<[host: string, event: ConversionEvent, platform: string]> = [
  ['wa.me', 'whatsapp_click', 'whatsapp'],
  ['maps.google.com', 'directions_click', 'google_maps'],
  ['yemeksepeti.com', 'order_click', 'yemeksepeti'],
  ['tgoyemek.com', 'order_click', 'trendyol_yemek'],
  ['migros.com.tr', 'order_click', 'migros_yemek'],
  ['getir.com', 'order_click', 'getir_yemek'],
  ['instagram.com', 'social_click', 'instagram'],
  ['facebook.com', 'social_click', 'facebook'],
];

/** Bir bağlantının hangi dönüşüm olayına karşılık geldiğini bulur; değilse null. */
export function classifyLink(href: string): { event: ConversionEvent; platform: string } | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  if (url.protocol === 'tel:') return { event: 'phone_click', platform: 'phone' };
  const match = HOSTS.find(([host]) => url.hostname === host || url.hostname.endsWith(`.${host}`));
  return match ? { event: match[1], platform: match[2] } : null;
}
