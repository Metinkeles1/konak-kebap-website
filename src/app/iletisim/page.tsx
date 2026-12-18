import type { Metadata } from 'next';
import { Clock, CreditCard, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { SectionTitle } from '@/components/shared/section-title';
import { ContactForm } from '@/components/forms/contact-form';
import { BlurFade } from '@/components/magicui/blur-fade';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'İletişim & Konum — Sancaktepe Yenidoğan',
  description: `Sancaktar Cd. No:2B Sancaktepe. ${siteConfig.phoneDisplay}. Her gün açığız — adres, konum ve çalışma saatleri.`,
  alternates: { canonical: '/iletisim' },
};

const days = siteConfig.hours.schedule.map((s) => ({
  label: s.day,
  hours: `${s.open} — ${s.close}`,
}));

export default function IletisimPage() {
  return (
    <>
      <section className="relative page-header px-4 md:px-8 bg-grain border-b border-border">
        <div className="mx-auto max-w-360">
          <Breadcrumbs items={[{ name: 'İletişim', href: '/iletisim' }]} />
          <div className="mt-5 md:mt-8 text-center">
            <SectionTitle
              as="h1"
              kicker="İletişim"
              title="Bize Ulaşın"
              description="Sorularınız, rezervasyon ve sipariş talepleriniz için her zaman buradayız."
            />
          </div>
        </div>
      </section>

      <section className="section-head px-4 md:px-8">
        <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-2">
          {/* Info card */}
          <BlurFade inView>
            <div className="space-y-6">
              <div className="p-6 rounded-2xl border border-border bg-surface">
                <h2 className="font-display text-2xl text-foreground mb-5">Bilgiler</h2>
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gold mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Adres</p>
                      <p className="text-foreground">{siteConfig.address.full}</p>
                      <a href={siteConfig.maps.directUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-gold hover:underline">
                        Yol tarifi al
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-gold mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Telefon</p>
                      <a href={`tel:${siteConfig.phone}`} className="block text-foreground hover:text-gold text-lg transition-colors">
                        {siteConfig.phoneDisplay}
                      </a>
                      <a href={`tel:${siteConfig.phoneSecondary}`} className="block text-foreground hover:text-gold transition-colors">
                        {siteConfig.phoneSecondaryDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-gold mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">WhatsApp</p>
                      <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-gold transition-colors">
                        {siteConfig.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CreditCard className="w-5 h-5 text-gold mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Ödeme</p>
                      <p className="text-foreground">Nakit, Kredi/Banka Kartı, NFC</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {siteConfig.mealCards.map((card) => (
                          <span
                            key={card}
                            className="text-xs px-2 py-0.5 rounded-full border border-border bg-bg text-muted-foreground"
                          >
                            {card}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours table */}
              <div className="p-6 rounded-2xl border border-border bg-surface">
                <h2 className="font-display text-2xl text-foreground mb-5 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-gold" />
                  Çalışma Saatleri
                </h2>
                <ul className="space-y-2">
                  {days.map((d) => (
                    <li key={d.label} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{d.label}</span>
                      <span className="text-foreground">{d.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </BlurFade>

          {/* Contact form */}
          <BlurFade delay={0.15} inView>
            <div className="p-6 md:p-8 rounded-2xl border border-border bg-surface">
              <h2 className="font-display text-2xl text-foreground mb-5">Mesaj Gönderin</h2>
              <ContactForm />
            </div>
          </BlurFade>
        </div>

        {/* Map */}
        <div className="mx-auto max-w-6xl mt-10">
          <BlurFade delay={0.3} inView>
            <div className="rounded-2xl overflow-hidden border border-border aspect-video">
              <iframe
                src={siteConfig.maps.embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Konum"
              />
            </div>
          </BlurFade>
        </div>
      </section>
    </>
  );
}
