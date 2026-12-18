import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { JsonLd } from '@/components/shared/json-ld';
import { SectionTitle } from '@/components/shared/section-title';
import { OrderPlatforms } from '@/components/sections/order-platforms';
import { buttonVariants } from '@/components/ui/button';
import { getFAQSchema } from '@/lib/schema';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';
import type { MenuItem } from '@/types/menu';

interface LocalLandingProps {
  path: string;
  breadcrumb: string;
  kicker: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
  whatsappMessage: string;
  priceGroups: Array<{ title: string; items: MenuItem[] }>;
  faqs: Array<{ q: string; a: string }>;
  related: Array<{ href: string; label: string }>;
  /** Sayfaya özgü anlatım. */
  children: React.ReactNode;
}

/** Bölge + ürün aramaları için sayfa şablonu: önce sipariş ve fiyat, sonra bilgi. */
export function LocalLanding(props: LocalLandingProps) {
  const heading = 'font-display text-2xl md:text-3xl text-foreground';

  return (
    <>
      <JsonLd data={getFAQSchema(props.faqs)} />

      <section className="relative page-header px-4 md:px-8 bg-grain border-b border-border">
        <div className="mx-auto max-w-360">
          <Breadcrumbs items={[{ name: props.breadcrumb, href: props.path }]} />
          <div className="mt-5 md:mt-8 text-center">
            <SectionTitle as="h1" kicker={props.kicker} title={props.title} description={props.description} />
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${siteConfig.phone}`}
                className={cn(buttonVariants({ size: 'lg' }), 'bg-gold text-bg hover:bg-gold-light gap-2')}
              >
                <Phone className="w-4 h-4" />
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={`${siteConfig.whatsapp}?text=${encodeURIComponent(props.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ size: 'lg' }), 'bg-[#25D366] hover:bg-[#1ebe5d] text-[#052e16] gap-2')}
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp&apos;tan Sipariş
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-head px-4 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          <div className="space-y-8">
            {props.priceGroups.map((group) => (
              <div key={group.title}>
                <h2 className={heading}>{group.title}</h2>
                <ul className="mt-4 divide-y divide-border rounded-2xl border border-border bg-surface px-5">
                  {group.items.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/menu/${item.slug}`} className="group flex items-center justify-between gap-4 py-4">
                        <span>
                          <span className="block font-display text-lg text-foreground transition-colors group-hover:text-gold">
                            {item.name}
                          </span>
                          <span className="mt-0.5 block text-sm text-muted-foreground">{item.desc}</span>
                        </span>
                        <span className="shrink-0 font-semibold text-gold tabular-nums">{item.price} ₺</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link href="/menu" className="inline-flex items-center gap-1.5 text-gold hover:underline">
              Tüm menü ve fiyatlar
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-6">
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-border">
              <Image
                src={props.image.src}
                alt={props.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-display text-xl text-foreground">Neredeyiz?</h2>
              <p className="mt-3 text-foreground">{siteConfig.address.full}</p>
              <p className="mt-1 text-sm text-muted-foreground">Yenidoğan&apos;a komşu · {siteConfig.hours.display}</p>
              <a
                href={siteConfig.maps.directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-gold hover:underline"
              >
                <MapPin className="w-4 h-4" />
                Yol tarifi al
              </a>
              <h3 className="mt-6 font-display text-lg text-foreground">Paket servis mahalleleri</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {`${siteConfig.deliveryNeighborhoods.join(', ')} ve Sancaktepe'nin diğer mahalleleri.`}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-head px-4 md:px-8">
        <div className="mx-auto max-w-3xl space-y-10">
          {props.children}

          <div>
            <h2 className={heading}>Sık sorulan sorular</h2>
            <dl className="mt-5 space-y-5">
              {props.faqs.map((faq) => (
                <div key={faq.q}>
                  <dt className="font-semibold text-foreground">{faq.q}</dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </div>

          <nav aria-label="İlgili sayfalar" className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6">
            {props.related.map((link) => (
              <Link key={link.href} href={link.href} className="text-gold hover:underline">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <OrderPlatforms />
    </>
  );
}
