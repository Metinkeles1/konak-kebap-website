'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import type { GalleryItem } from '@/lib/gallery';
import { cn } from '@/lib/utils';

const dayMonth = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', timeZone: 'Europe/Istanbul' });
export const formatDate = (iso: string) => dayMonth.format(new Date(iso));

// Sessiz video yalnızca ekrandayken yüklenir ve oynar. Açılmazsa altındaki kapak fotoğrafı kalır.
export function VideoClip({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.5 }
    );
    obs.observe(video);
    return () => obs.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      onError={() => setPlaying(false)}
      className={cn('absolute inset-0 size-full object-cover transition-opacity', playing ? 'opacity-100' : 'opacity-0')}
    />
  );
}

interface GalleryMediaProps {
  item: GalleryItem;
  sizes: string;
  priority?: boolean;
  large?: boolean;
}

// Galeri kartının içi: fotoğraf/video, tarih ve her zaman okunan başlık.
export function GalleryMedia({ item, sizes, priority, large }: GalleryMediaProps) {
  return (
    <>
      <Image
        src={item.src}
        alt=""
        fill
        priority={priority}
        quality={88}
        sizes={sizes}
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
      {item.video && <VideoClip src={item.video} />}
      <span className="absolute top-3 left-3 flex gap-1.5 text-xs font-semibold text-white">
        {item.date && <span className="rounded-full bg-black/70 px-2.5 py-1">{formatDate(item.date)}</span>}
        {item.video && (
          <span className="inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1">
            <Play className="size-3 fill-current" /> Video
          </span>
        )}
      </span>
      <span
        className={cn(
          'absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/55 to-transparent pt-14 text-left text-white',
          large ? 'p-4 sm:p-6' : 'p-3 sm:p-4'
        )}
      >
        <span
          className={cn(
            'line-clamp-2',
            large ? 'font-display text-xl sm:text-3xl leading-tight' : 'text-sm sm:text-base font-semibold leading-snug'
          )}
        >
          {item.alt}
        </span>
      </span>
    </>
  );
}
