'use client';

import { useSyncExternalStore } from 'react';
import { getOpenStatus } from '@/lib/opening-hours';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

const CHECK_MS = 30_000;

function subscribe(update: () => void) {
  const id = setInterval(update, CHECK_MS);
  document.addEventListener('visibilitychange', update);
  return () => {
    clearInterval(id);
    document.removeEventListener('visibilitychange', update);
  };
}
// Nesne her seferinde yeni olacağı için metin olarak karşılaştırılır
const snapshot = () => {
  const { open, time } = getOpenStatus(Date.now());
  return `${open ? 'open' : 'closed'}|${time}`;
};
const serverSnapshot = () => '';

// "Şimdi açık · Kapanış 01:00". Sayfa önbellekten geldiği için durum ziyaretçinin tarayıcısında
// hesaplanır; o ana kadar (ve JavaScript'siz) yalnızca her zaman doğru olan "Her gün açık" yazar.
export function OpenStatus({ onDark = false }: { onDark?: boolean }) {
  const [state, time] = useSyncExternalStore(subscribe, snapshot, serverSnapshot).split('|');
  const open = state === 'open';

  return (
    <span className="inline-flex items-center gap-2">
      <span className="relative flex size-2">
        {open && (
          <span className="absolute inline-flex size-full rounded-full bg-ember opacity-75 animate-ping" />
        )}
        <span
          className={cn(
            'relative inline-flex size-2 rounded-full',
            open ? 'bg-ember' : state === 'closed' ? 'bg-gold' : onDark ? 'bg-bg/50' : 'bg-muted-foreground/50'
          )}
        />
      </span>
      <span className={cn('font-medium', onDark ? 'text-bg/90' : 'text-foreground')}>
        {open ? 'Şimdi açık' : state === 'closed' ? 'Şu an kapalı' : siteConfig.hours.display}
      </span>
      {time && (
        <>
          <span>·</span>
          <span className="tabular-nums">
            {open ? 'Kapanış' : 'Açılış'} {time}
          </span>
        </>
      )}
    </span>
  );
}
