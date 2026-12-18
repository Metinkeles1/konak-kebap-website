import type { Metadata } from 'next';
import { LocalLanding } from '@/components/sections/local-landing';
import { getMenuItemBySlug, isMenuItemIndexable, visibleMenuData } from '@/lib/menu';
import { siteConfig } from '@/lib/site';

const price = (slug: string) => `${getMenuItemBySlug(slug)?.price} ₺`;
const pides = visibleMenuData['Pideler'].filter((i) => isMenuItemIndexable({ ...i, category: 'Pideler' }));

export const metadata: Metadata = {
  title: 'Sancaktepe Lahmacun ve Pide Siparişi',
  description: `El açması lahmacun ${price('lahmacun')}, fındık lahmacun ${price('findik-lahmacun')}. Yenidoğan, Sarıgazi ve tüm Sancaktepe'ye paket servis. Sipariş: ${siteConfig.phoneDisplay}.`,
  alternates: { canonical: '/sancaktepe-lahmacun' },
};

const p = 'mt-3 leading-relaxed text-muted-foreground';
const h2 = 'font-display text-2xl md:text-3xl text-foreground';

const faqs = [
  {
    q: 'Sancaktepe’de lahmacun siparişi nasıl verebilirim?',
    a: `${siteConfig.phoneDisplay} numarasını arayabilir, WhatsApp’tan yazabilir veya Yemeksepeti, Trendyol Yemek ve Migros Yemek üzerinden sipariş verebilirsiniz.`,
  },
  {
    q: 'Lahmacun fiyatı ne kadar?',
    a: `Restoran menümüzde lahmacun ${price('lahmacun')}, kaşarlı lahmacun ${price('kasarli-lahmacun')}, fındık lahmacun ${price('findik-lahmacun')}. Yemek uygulamalarındaki fiyatlar farklı olabilir.`,
  },
  {
    q: 'Yenidoğan ve Sarıgazi’ye lahmacun gönderiyor musunuz?',
    a: 'Evet. Yenidoğan ve Sarıgazi dahil Sancaktepe’nin tüm mahallelerine paket servis yapıyoruz.',
  },
];

export default function SancaktepeLahmacunPage() {
  return (
    <LocalLanding
      path="/sancaktepe-lahmacun"
      breadcrumb="Sancaktepe Lahmacun"
      kicker="Lahmacun & Pide"
      title="Sancaktepe'de El Açması Lahmacun"
      description="Yenidoğan'a komşu fırınımızdan sıcak lahmacun ve pide. Gelin yiyin ya da kapınıza getirelim."
      image={{ src: '/images/blog/lahmacun-cesitleri.webp', alt: 'Sancaktepe lahmacun çeşitleri' }}
      whatsappMessage="Merhaba, lahmacun siparişi vermek istiyorum."
      priceGroups={[
        { title: 'Lahmacun fiyatları', items: visibleMenuData['Lahmacun'] },
        { title: 'Pide fiyatları', items: pides },
      ]}
      faqs={faqs}
      related={[
        { href: '/yenidogan-kebap', label: 'Yenidoğan kebap' },
        { href: '/paket-servis', label: 'Paket servis' },
        { href: '/blog/lahmacun-cesitleri', label: 'Lahmacun çeşitleri ve farkları' },
      ]}
    >
      <div>
        <h2 className={h2}>Lahmacunumuz nasıl hazırlanıyor?</h2>
        <p className={p}>
          Hamuru elde ince açıyor, üzerine günlük kıymayla hazırladığımız baharatlı harcı sürüp taş fırında
          pişiriyoruz.
        </p>
      </div>
      <div>
        <h2 className={h2}>Hangisini seçmeli?</h2>
        <p className={p}>
          Klasik tadı sevenler için lahmacun, daha doyurucu bir şey isteyenler için kaşarlı lahmacun var. Fındık
          lahmacun ise küçük boyuyla çocuklar ve paylaşmak isteyen kalabalık sofralar için uygun. Pidelerde
          karar veremezseniz karışık pidede kıyma, kuşbaşı ve kaşar bir arada.
        </p>
      </div>
    </LocalLanding>
  );
}
