'use client';

import { useState } from 'react';
import { BlurFade } from '@/components/magicui/blur-fade';
import { GalleryMedia } from '@/components/gallery/gallery-media';
import { GalleryViewer } from '@/components/gallery/gallery-viewer';
import { ALL, galleryCategories, type GalleryItem } from '@/lib/gallery';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/lib/site';

const VIDEOS = 'videolar';

// sizes, kartın genişliği değil fotoğrafın kesilmeden önceki genişliğidir: yatay fotoğraf kareye
// sığdırılırken yükseklik belirler. Kart genişliği yazılırsa küçük dosya iner ve bulanık görünür.
const tiles = {
  small: { span: '', sizes: '(min-width: 1024px) 540px, 90vw' },
  wide: { span: 'col-span-2', sizes: '(min-width: 1024px) 690px, 100vw' },
  big: { span: 'col-span-2 row-span-2', sizes: '(min-width: 1024px) 1090px, 180vw' },
};
type Tile = keyof typeof tiles;

// Her blok 4 (mobilde 2) sütunu boşluksuz doldurur
const blocks: Tile[][] = [
  ['big', 'small', 'small', 'wide'],
  ['small', 'small', 'small', 'small'],
  ['small', 'small', 'big', 'wide'],
];
const tails: Tile[][] = [[], ['wide'], ['wide', 'wide'], ['small', 'small', 'wide']];

function layout(count: number): Tile[] {
  const full = Math.floor(count / 4);
  return [...Array.from({ length: full }, (_, i) => blocks[i % blocks.length]), tails[count % 4]].flat();
}

export function GalleryGrid({ items: all }: { items: GalleryItem[] }) {
  // Sıra ayrı tutulur: kapanış animasyonu sürerken görüntüleyicinin içi boşalmasın
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState(ALL);

  const matching = (slug: string) =>
    slug === ALL ? all : slug === VIDEOS ? all.filter((i) => i.video) : all.filter((i) => i.category === slug);
  const filters = [{ slug: ALL, label: 'Tümü' }, { slug: VIDEOS, label: 'Videolar' }, ...galleryCategories]
    .map((f) => ({ ...f, count: matching(f.slug).length }))
    .filter((f) => f.count > 0);
  const items = matching(active);
  const spans = layout(items.length);

  return (
    <>
      <div className="sticky top-16 md:top-20 z-20 -mx-4 md:-mx-8 bg-bg px-4 md:px-8 py-3">
        <div role="group" aria-label="Galeri kategorisi" className="flex gap-2 overflow-x-auto scrollbar-none scroll-fade-x">
          {filters.map((f) => (
            <button
              key={f.slug}
              type="button"
              aria-pressed={active === f.slug}
              onClick={() => {
                setActive(f.slug);
                setIndex(0);
              }}
              className={cn(
                'shrink-0 min-h-11 px-5 rounded-full border text-sm font-semibold whitespace-nowrap transition-colors',
                active === f.slug
                  ? 'bg-foreground border-foreground text-bg'
                  : 'bg-surface border-border text-foreground hover:border-foreground'
              )}
            >
              {f.label} <span className="ml-1 font-medium opacity-70 tabular-nums">{f.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-flow-dense grid-cols-2 lg:grid-cols-4 auto-rows-[56vw] lg:auto-rows-[22rem] gap-2 sm:gap-3 lg:gap-4">
        {items.map((item, i) => (
          <BlurFade
            key={`${active}-${item.src}`}
            delay={Math.min(i * 0.03, 0.25)}
            duration={0.3}
            inView
            className={tiles[spans[i]].span}
          >
            <button
              type="button"
              onClick={() => {
                setIndex(i);
                setOpen(true);
              }}
              aria-label={`${item.alt} - ${siteConfig.name} Sancaktepe`}
              className="group relative block size-full rounded-xl overflow-hidden bg-surface"
            >
              <GalleryMedia
                item={item}
                priority={i === 0}
                large={spans[i] === 'big'}
                sizes={tiles[spans[i]].sizes}
              />
            </button>
          </BlurFade>
        ))}
      </div>

      <GalleryViewer items={items} index={index} open={open} onOpenChange={setOpen} onIndexChange={setIndex} />
    </>
  );
}
