import { getAllMenuItems, getCategorySlugMap } from '@/lib/menu';

export interface GalleryItem {
  src: string;
  alt: string;
  category: string;
  /** Paylaşım panelinden gelen fotoğraf (oranı değişken, açıklaması uzun olabilir) */
  fromPanel?: boolean;
}

export const ALL = 'tumu';

// Filtre sırası ve adları. Kategori kodları paylaşım panelindekiyle aynı olmalı
// (konak-kebap-publisher/src/lib/db/types.ts). Listede olmayan kod yalnızca "Tümü"nde görünür.
const slugs = getCategorySlugMap();
export const galleryCategories = [
  ...['Kebaplar', 'Dürümler', 'Lahmacun', 'Pideler', 'Pizzalar', 'Kilo İşi', 'Çorba & Salata', 'Tatlılar', 'İçecekler'].map(
    (label) => ({ slug: slugs[label], label })
  ),
  { slug: 'mekan', label: 'Mekan' },
  { slug: 'etkinlikler', label: 'Etkinlikler' },
];

// Yemek fotoğrafları menü ürünlerinden otomatik dolar (içecekler hariç, görseli olanlar).
export const staticGallery: GalleryItem[] = [
  ...getAllMenuItems().flatMap((item) =>
    item.image && item.category !== 'İçecekler'
      ? [{ alt: item.name, category: slugs[item.category], src: item.image }]
      : []
  ),
  { alt: 'İç Mekan', category: 'mekan', src: '/images/mekan/ic-mekan.jpg' },
  { alt: 'Restoran Atmosferi', category: 'mekan', src: '/images/mekan/restoran-atmosferi.jpg' },
  { alt: 'Masa Düzeni', category: 'mekan', src: '/images/mekan/masa-duzeni.jpg' },
  { alt: 'Bar Bölümü', category: 'mekan', src: '/images/mekan/bar-bolumu.jpg' },
  { alt: 'Aile Yemekleri', category: 'etkinlikler', src: '/images/etkinlikler/aile-yemekleri.jpg' },
  { alt: 'Catering Hizmeti', category: 'etkinlikler', src: '/images/etkinlikler/catering.jpg' },
  { alt: 'Toplu Sipariş', category: 'etkinlikler', src: '/images/etkinlikler/toplu-siparis.jpg' },
];
