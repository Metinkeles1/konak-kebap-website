import type { Metadata } from 'next';
import { MenuTabs } from '@/components/menu/menu-tabs';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { OrderPlatforms } from '@/components/sections/order-platforms';
import { SectionTitle } from '@/components/shared/section-title';
import { JsonLd } from '@/components/shared/json-ld';
import { getFullMenuSchema } from '@/lib/schema';
import { getMenuPhotos } from '@/lib/panel-gallery';
import { getMenuItemBySlug, menuItemCountRounded } from '@/lib/menu';

const price = (slug: string) => `${getMenuItemBySlug(slug)?.price} ₺`;

export const metadata: Metadata = {
  title: 'Menü ve Fiyatlar — Sancaktepe Kebap, Lahmacun',
  description:
    `Güncel fiyatlar: lahmacun ${price('lahmacun')}, Adana dürüm ${price('adana-durum')}, Adana kebap ${price('adana-kebap')}. Tüm kebap, pide ve tatlılar. Sancaktepe'ye paket servis.`,
  alternates: {
    canonical: '/menu',
  },
};

export default async function MenuPage() {
  const photos = await getMenuPhotos();
  return (
    <>
      <JsonLd data={getFullMenuSchema(photos)} />
      {/* Small hero */}
      <section className="relative page-header px-4 md:px-8 bg-grain border-b border-border">
        <div className="mx-auto max-w-360">
          <Breadcrumbs items={[{ name: 'Menü', href: '/menu' }]} />
          <div className="mt-5 md:mt-8 text-center">
            <SectionTitle
              as="h1"
              kicker="Menümüz"
              title="Konak Kebap Menü ve Fiyatlar"
              description={`${menuItemCountRounded}+ çeşit ile damak çıtanıza uygun lezzetler. Kategorilere göre filtreleyin.`}
            />
          </div>
        </div>
      </section>

      <section className="section-head px-4 md:px-8">
        <div className="mx-auto max-w-6xl">
          <MenuTabs photos={photos} />
        </div>
      </section>

      <OrderPlatforms />
    </>
  );
}
