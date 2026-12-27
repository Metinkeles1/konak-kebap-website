import { getAllMenuItems, getCategorySlugMap } from '@/lib/menu';

export interface GalleryItem {
  src: string;
  alt: string;
  category: string;
  caption?: string; // panelde yazılan metnin tamamı
  date?: string; // ISO; yalnızca panel paylaşımlarında
  video?: string; // MP4 adresi; src kapak karesidir
  dish?: { slug: string; desc: string; price: number }; // menüdeki ürün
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

// Menüde küçük kartta yeterli ama galeride bulanık kalan görseller (kısa kenarı 700 pikselden az).
// Fotoğraf büyük haliyle (en az 1200 px) değiştirilince adı buradan silinir.
const LOW_RES = [
  'patlicanli-kebap', 'konak-kebap-spesiyali', 'sucuklu-kasarli-pide', 'suzme-mercimek-corbasi', 'tam-tavuk-ekmek',
  'adana-i-skender', 'alti-ezmeli-kebap', 'yogurtlu-kebap', 'ali-nazik-kebabi', 'katmer', 'az-mercimek',
  'suzme-mercimek', 'domatesli-kebap', 'karisik-kebap', 'pizza-buyuk-boy', 'ciger', 'et-sis', 'tavuk-sis',
  'firin-durum', 'kiymali-kasarli-pide', 'kilo-kofte-500-gr', 'kilo-kofte', 'kilo-pirzola', 'tavuk-gogus', 'yumurta',
  'kanat', 'sutlac', 'beyti', 'kofte', 'cigkofte-porsiyon',
];
// Başka bir ürünün fotoğrafıyla birebir aynı dosyalar
const DUPLICATE = ['konak-kofte', 'kanat-yaprak', 'firin-beyti', 'urfa-kebap', 'urfa-durum', 'kanat-500gr'];
const hidden = new Set([...LOW_RES, ...DUPLICATE]);
const fileName = (src: string) => src.split('/').pop()!.replace(/\.\w+$/, '');

// Yemek fotoğrafları menü ürünlerinden otomatik dolar (içecekler hariç, görseli olanlar).
export const staticGallery: GalleryItem[] = [
  ...getAllMenuItems().flatMap((item) =>
    item.image && item.category !== 'İçecekler' && !hidden.has(fileName(item.image))
      ? [{ alt: item.name, category: slugs[item.category], src: item.image, dish: { slug: item.slug, desc: item.desc, price: item.price } }]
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
