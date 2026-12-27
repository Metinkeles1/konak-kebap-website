import { siteConfig } from '@/lib/site';

const MINUTE = 60_000;
const DAY = 24 * 60;
const WEEK = 7 * DAY;
const ISTANBUL_MS = 3 * 60 * MINUTE; // Türkiye yıl boyunca UTC+3
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const toMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

// Pazar 00:00'dan itibaren dakika. Kapanış açılıştan küçükse ertesi güne sarkar (10:00 - 01:00).
const shifts = siteConfig.hours.schedule.map((s) => {
  const start = WEEKDAYS.indexOf(s.dow) * DAY + toMinutes(s.open);
  const length = (toMinutes(s.close) - toMinutes(s.open) + DAY) % DAY || DAY;
  return { ...s, start, length };
});

export interface OpenStatus {
  open: boolean;
  time: string; // açıksa kapanış, kapalıysa bir sonraki açılış saati
}

// Saatler yalnızca site.ts'teki siteConfig.hours.schedule'dan okunur.
export function getOpenStatus(now: number): OpenStatus {
  const local = new Date(now + ISTANBUL_MS);
  const minute = local.getUTCDay() * DAY + local.getUTCHours() * 60 + local.getUTCMinutes();

  const current = shifts.find((s) => (minute - s.start + WEEK) % WEEK < s.length);
  if (current) return { open: true, time: current.close };

  const next = shifts.reduce((a, b) =>
    (a.start - minute + WEEK) % WEEK <= (b.start - minute + WEEK) % WEEK ? a : b
  );
  return { open: false, time: next.open };
}
