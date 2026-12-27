'use client';

import { useEffect, useRef, type KeyboardEvent, type TouchEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { formatDate } from '@/components/gallery/gallery-media';
import { galleryCategories, type GalleryItem } from '@/lib/gallery';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

const STAGE_SIZES = '(min-width: 1024px) calc(100vw - 24rem), 100vw';
const SWIPE_PX = 50;
const roundButton =
  'grid size-11 place-items-center rounded-full bg-black/60 text-white hover:bg-gold-dim transition-colors';

interface GalleryViewerProps {
  items: GalleryItem[];
  index: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onIndexChange: (index: number) => void;
}

// Tam ekran görüntüleyici: fotoğraf kesilmeden sahnede, bilgisi yanında (mobilde altında), bütün kareler şeritte.
// Arka planda bulanıklık (CSS blur) kullanma: zayıf bilgisayarlarda açılış ve kapanışı kastırıyor.
export function GalleryViewer({ items, index, open, onOpenChange, onIndexChange }: GalleryViewerProps) {
  const activeThumb = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const item = items[index];

  useEffect(() => {
    if (open) activeThumb.current?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [index, open]);

  if (!item) return null;

  const at = (by: number) => (index + by + items.length) % items.length;
  const step = (by: number) => onIndexChange(at(by));
  const onKeyDown = (e: KeyboardEvent) => {
    // Videonun kendi ok tuşları (ileri/geri sarma) bozulmasın
    if (e.target instanceof HTMLVideoElement) return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const moved = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(moved) > SWIPE_PX) step(moved < 0 ? 1 : -1);
  };

  const category = galleryCategories.find((c) => c.slug === item.category)?.label;
  const neighbours = [...new Set([at(1), at(-1)])].filter((i) => i !== index);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        onKeyDown={onKeyDown}
        className="top-0 left-0 h-dvh w-screen max-w-none sm:max-w-none translate-none gap-0 rounded-none bg-foreground p-0 text-bg ring-0 data-open:zoom-in-100 data-closed:zoom-out-100 grid-rows-[minmax(0,1fr)_auto_auto] lg:grid-cols-[minmax(0,1fr)_24rem] lg:grid-rows-[minmax(0,1fr)_auto]"
      >
        <div
          className="relative overflow-hidden touch-pan-y"
          onTouchStart={(e) => {
            touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
          }}
          onTouchEnd={onTouchEnd}
        >
          <div key={item.src} className="absolute inset-0 lg:inset-6 animate-in fade-in-0 duration-200">
            <Image src={item.src} alt={item.alt} fill quality={88} sizes={STAGE_SIZES} className="object-contain" />
            {item.video && open && (
              <video
                src={item.video}
                poster={item.src}
                controls
                autoPlay
                loop
                playsInline
                className="absolute inset-0 size-full object-contain"
                onError={(e) => {
                  e.currentTarget.hidden = true;
                }}
              />
            )}
          </div>
          {/* Yanındaki kareler önceden iner; geçişte boş ekran görünmez */}
          {open &&
            neighbours.map((i) => (
              <div key={items[i].src} aria-hidden className="absolute inset-0 invisible">
                <Image src={items[i].src} alt="" fill loading="eager" quality={88} sizes={STAGE_SIZES} className="object-contain" />
              </div>
            ))}
          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Önceki"
                onClick={() => step(-1)}
                className={cn(roundButton, 'absolute left-3 lg:left-6 top-1/2 -translate-y-1/2')}
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Sonraki"
                onClick={() => step(1)}
                className={cn(roundButton, 'absolute right-3 lg:right-6 top-1/2 -translate-y-1/2')}
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-col px-5 py-4 lg:row-span-2 lg:justify-center lg:border-l lg:border-bg/15 lg:px-8">
          <p className="text-sm text-bg/75">
            {[category, item.date && formatDate(item.date)].filter(Boolean).join(' · ')}
          </p>
          <DialogTitle
            className={cn(
              'mt-1 lg:mt-3 font-display leading-tight text-bg line-clamp-3 lg:line-clamp-none',
              item.caption ? 'text-lg lg:text-2xl' : 'text-2xl lg:text-4xl'
            )}
          >
            {item.caption ?? item.alt}
          </DialogTitle>
          {item.dish && (
            <>
              <p className="hidden lg:block mt-4 text-base leading-relaxed text-bg/80">{item.dish.desc}</p>
              <p className="mt-1 lg:mt-5 font-display text-lg lg:text-2xl text-bg">{item.dish.price} ₺</p>
            </>
          )}
          <div className="mt-3 lg:mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gold px-5 text-sm font-semibold text-white hover:bg-gold-dim transition-colors"
            >
              <MessageCircle className="size-4" />
              Sipariş ver
            </a>
            {item.dish && (
              <Link
                href={`/menu/${item.dish.slug}`}
                className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-bg hover:underline underline-offset-4"
              >
                Menüde gör
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto scrollbar-none px-4 pb-4 lg:px-6 lg:pb-6">
          {items.map((thumb, i) => (
            <button
              key={thumb.src}
              ref={i === index ? activeThumb : undefined}
              type="button"
              aria-label={thumb.alt}
              aria-current={i === index}
              onClick={() => onIndexChange(i)}
              className={cn(
                'relative size-14 lg:size-18 shrink-0 overflow-hidden rounded-lg border-2 transition-opacity',
                i === index ? 'border-bg' : 'border-transparent opacity-55 hover:opacity-100'
              )}
            >
              <Image src={thumb.src} alt="" fill sizes="128px" className="object-cover" />
            </button>
          ))}
        </div>

        <div className="absolute top-3 left-3 right-3 lg:top-6 lg:left-6 lg:right-6 flex items-center justify-between pointer-events-none">
          <span className="rounded-full bg-black/60 px-3 py-1.5 text-sm font-medium tabular-nums text-white">
            {index + 1} / {items.length}
          </span>
          <DialogClose aria-label="Kapat" className={cn(roundButton, 'pointer-events-auto')}>
            <X className="size-5" />
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
