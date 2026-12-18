import { useSyncExternalStore } from 'react';
import { siteConfig } from './site';

export type Consent = 'granted' | 'denied' | null;

const KEY = 'cerez-onayi';
const listeners = new Set<() => void>();
// localStorage kapalıysa tercih yalnızca bu ziyaret boyunca bellekte kalır.
let memory: Consent = null;

/** Çerez kullanan bir ölçüm aracı tanımlı mı? Değilse onay sormaya gerek yok. */
export const usesTrackingCookies = Boolean(
  siteConfig.gaId || process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID
);

function read(): Consent {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'granted' || value === 'denied' ? value : memory;
  } catch {
    return memory;
  }
}

export function setConsent(value: Consent) {
  memory = value;
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {}
  listeners.forEach((notify) => notify());
}

/** Onayı geri alır: ölçüm çerezlerini siler, yüklü script'leri durdurmak için sayfayı yeniler. */
export function resetConsent() {
  const wasGranted = read() === 'granted';
  setConsent(null);
  if (!wasGranted) return;
  const rootDomain = location.hostname.replace(/^www\./, '');
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (!/^(_ga|_clck|_clsk)/.test(name)) continue;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${rootDomain}`;
  }
  location.reload();
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

/** Sunucuda ve hydration sırasında `undefined` (henüz bilinmiyor) döner. */
export function useConsent(): Consent | undefined {
  return useSyncExternalStore<Consent | undefined>(subscribe, read, () => undefined);
}
