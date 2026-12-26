'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { BlurFade } from '@/components/magicui/blur-fade';
import { ALL, galleryCategories, type GalleryItem } from '@/lib/gallery';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/lib/site';

export function GalleryGrid({ items: all }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<GalleryItem | null>(null);
  const [active, setActive] = useState(ALL);

  const filters = [
    { slug: ALL, label: 'Tümü' },
    ...galleryCategories.filter((c) => all.some((i) => i.category === c.slug)),
  ];
  const items = active === ALL ? all : all.filter((i) => i.category === active);

  return (
    <>
      <div role="group" aria-label="Fotoğraf kategorisi" className="flex gap-2 overflow-x-auto scrollbar-none scroll-fade-x">
        {filters.map((f) => (
          <button
            key={f.slug}
            type="button"
            aria-pressed={active === f.slug}
            onClick={() => setActive(f.slug)}
            className={cn(
              'shrink-0 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors',
              active === f.slug ? 'bg-gold text-bg' : 'text-muted-foreground hover:text-gold hover:bg-surface'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 mt-8 [column-fill:balance]">
        {items.map((item, i) => (
          <BlurFade key={`${active}-${i}`} delay={Math.min(i * 0.03, 0.25)} duration={0.3} inView>
            <button
              type="button"
              onClick={() => setOpen(item)}
              aria-label={`${item.alt} - ${siteConfig.name} Sancaktepe`}
              className={cn(
                'group relative block w-full mb-4 rounded-xl overflow-hidden border border-border hover:border-gold/40 transition-all',
                i % 3 === 0 ? 'aspect-square' : i % 3 === 1 ? 'aspect-3/4' : 'aspect-4/5'
              )}
            >
              <Image
                src={item.src}
                alt={`${item.alt} - ${siteConfig.name} Sancaktepe`}
                fill
                priority={i === 0}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 inset-x-0 p-3 bg-linear-to-t from-bg/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-foreground text-sm font-display text-left line-clamp-2">{item.alt}</p>
              </div>
            </button>
          </BlurFade>
        ))}
      </div>

      <Dialog open={Boolean(open)} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent showCloseButton={false} className="sm:max-w-3xl bg-surface border-border p-2">
          <DialogTitle className="sr-only">{open?.alt}</DialogTitle>
          {/* Her fotoğraf aynı çerçevede, kesilmeden açılır; boş kenarları kendi bulanık hali doldurur */}
          {open && (
            <div className="relative h-[65dvh] sm:h-[80dvh] w-full rounded-md overflow-hidden">
              <Image src={open.src} alt="" aria-hidden fill sizes="64px" className="object-cover scale-110 blur-2xl brightness-50" />
              <Image
                key={open.src}
                src={open.src}
                alt={open.alt}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />
            </div>
          )}
          <DialogClose
            aria-label="Kapat"
            className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
          >
            <X className="size-5" />
          </DialogClose>
        </DialogContent>
      </Dialog>
    </>
  );
}
