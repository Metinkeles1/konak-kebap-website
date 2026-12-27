import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { SectionTitle } from '@/components/shared/section-title';
import { GalleryGrid } from '@/components/gallery/gallery-grid';
import { staticGallery } from '@/lib/gallery';
import { getPanelPhotos } from '@/lib/panel-gallery';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Galeri — Yemek Fotoğrafları',
  description: `Sancaktepe ${siteConfig.name} yemek, mekan ve etkinlik fotoğrafları.`,
  alternates: { canonical: '/galeri' },
};

export default async function GaleriPage() {
  const items = [...(await getPanelPhotos()), ...staticGallery];

  return (
    <>
      <section className="page-header px-4 md:px-8">
        <div className="mx-auto max-w-360">
          <Breadcrumbs items={[{ name: 'Galeri', href: '/galeri' }]} />
          <div className="mt-5 md:mt-8">
            <SectionTitle
              as="h1"
              align="left"
              kicker="Galeri"
              title={<>Ocaktan <span className="italic text-gold">sofraya</span></>}
              description="Mutfağımızdan son kareler, yemeklerimiz ve mekanımız."
            />
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-14 md:pb-20">
        <div className="mx-auto max-w-360">
          <GalleryGrid items={items} />
        </div>
      </section>
    </>
  );
}
