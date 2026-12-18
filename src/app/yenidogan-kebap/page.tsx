import type { Metadata } from 'next';
import { LocalLanding } from '@/components/sections/local-landing';
import { getMenuItemBySlug, visibleMenuData } from '@/lib/menu';
import { siteConfig } from '@/lib/site';
import type { MenuItem } from '@/types/menu';

const price = (slug: string) => `${getMenuItemBySlug(slug)?.price} ₺`;
const pick = (slugs: string[]) =>
  slugs.map((slug) => getMenuItemBySlug(slug)).filter((i): i is MenuItem & { category: string } => Boolean(i));

export const metadata: Metadata = {
  title: 'Yenidoğan Kebap ve Dürüm Siparişi',
  description: `Yenidoğan'a komşu kebapçı: Adana kebap ${price('adana-kebap')}, Adana dürüm ${price('adana-durum')}. Aile salonu ve paket servis. Sipariş: ${siteConfig.phoneDisplay}.`,
  alternates: { canonical: '/yenidogan-kebap' },
};

const p = 'mt-3 leading-relaxed text-muted-foreground';
const h2 = 'font-display text-2xl md:text-3xl text-foreground';

const faqs = [
  {
    q: 'Yenidoğan’a kebap siparişi veriyor musunuz?',
    a: `Evet, Yenidoğan’a paket servisimiz var. ${siteConfig.phoneDisplay} numarasından, WhatsApp’tan veya Yemeksepeti, Trendyol Yemek ve Migros Yemek üzerinden sipariş verebilirsiniz.`,
  },
  {
    q: 'Restoran Yenidoğan’ın neresinde?',
    a: `Yenidoğan’a komşu Safa Mahallesi’ndeyiz: ${siteConfig.address.full}.`,
  },
  {
    q: 'Ailece oturup yemek yiyebilir miyiz?',
    a: 'Evet, aile salonumuz ve mama sandalyemiz var. Kalabalık gelecekseniz önceden rezervasyon yaptırabilirsiniz.',
  },
];

export default function YenidoganKebapPage() {
  return (
    <LocalLanding
      path="/yenidogan-kebap"
      breadcrumb="Yenidoğan Kebap"
      kicker="Sancaktepe · Yenidoğan"
      title="Yenidoğan'da Kebap"
      description="Közde Adana, Urfa ve dürüm çeşitleri. Yenidoğan'a komşu restoranımızda ya da kapınızda."
      image={{ src: '/images/blog/sancaktepe-yenidogan-kebap.webp', alt: 'Yenidoğan kebap - Konak Kebap Efendi Usta' }}
      whatsappMessage="Merhaba, Yenidoğan'a kebap siparişi vermek istiyorum."
      priceGroups={[
        {
          title: 'Kebap fiyatları',
          items: pick(['adana-kebap', 'urfa-kebap', 'tavuk-sis', 'kanat', 'beyti', 'ciger', 'konak-kebap-spesiyali']),
        },
        { title: 'Dürüm fiyatları', items: visibleMenuData['Dürümler'] },
      ]}
      faqs={faqs}
      related={[
        { href: '/sancaktepe-lahmacun', label: 'Sancaktepe lahmacun ve pide' },
        { href: '/paket-servis', label: 'Paket servis' },
        { href: '/rezervasyon', label: 'Rezervasyon' },
      ]}
    >
      <div>
        <h2 className={h2}>Kebaplarımız nasıl hazırlanıyor?</h2>
        <p className={p}>
          Kıymayı günlük hazırlıyor, kebapları közde pişiriyoruz. Acı sevenler için Adana, acısız isteyenler için Urfa
          var. İkisini de porsiyon ya da lavaşa sarılı dürüm olarak söyleyebilirsiniz.
        </p>
      </div>
      <div>
        <h2 className={h2}>İlk kez geliyorsanız</h2>
        <p className={p}>
          Restorana adını veren Konak Kebap Spesiyali, Efendi Usta&apos;nın kendi baharat karışımıyla hazırladığı imza
          tabağımız. Kalabalık sofralar için Adana, Urfa, tavuk şiş ve köfteyi bir araya getiren karışık kebap da var.
        </p>
      </div>
    </LocalLanding>
  );
}
