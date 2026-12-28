import 'server-only';
import { z } from 'zod';
import { galleryCategories, type GalleryItem } from '@/lib/gallery';
import { getMenuItemBySlug, type MenuPhotos } from '@/lib/menu';

export const GALLERY_TAG = 'gallery';
const PANEL = process.env.GALLERY_PANEL_URL || 'https://paylasim.konakkebap.com';

const blobUrl = z.url({ protocol: /^https$/, hostname: /\.public\.blob\.vercel-storage\.com$/ });

const schema = z.object({
  items: z.array(
    z.object({
      category: z.string(),
      caption: z.string(),
      image: blobUrl,
      products: z.array(z.string()).catch([]), // fotoğraftaki ürünlerin menüdeki kodları
      createdAt: z.iso.datetime().optional().catch(undefined),
      // Panel videoyu henüz göndermiyor; gönderdiğinde site kendiliğinden oynatır
      video: z.object({ url: blobUrl }).optional().catch(undefined),
    })
  ),
  menu: z.record(z.string(), blobUrl).catch({}), // panelden menü için seçilen fotoğraflar: ürün kodu → adres
});

// Tek ürün: adı, fiyatı ve menü bağlantısı görünür. Birden fazlaysa yalnızca adları (tek fiyat yanıltır).
function withProducts(caption: string, products: string[]): Partial<GalleryItem> {
  const dishes = products.flatMap((slug) => getMenuItemBySlug(slug) ?? []);
  if (!dishes.length) return {};
  const [dish] = dishes;
  if (dishes.length === 1) {
    return { alt: dish.name, caption: undefined, dish: { slug: dish.slug, desc: caption || dish.desc, price: dish.price } };
  }
  const names = dishes.map((d) => d.name).join(', ');
  return { alt: names, caption: caption ? `${names} — ${caption}` : names };
}

async function readPanel(): Promise<z.infer<typeof schema>> {
  try {
    const res = await fetch(`${PANEL}/api/public/gallery`, {
      // Panel her değişiklikte /api/galeri-yenile ile haber verir; günlük okuma yalnızca haber ulaşmazsa diye
      next: { revalidate: 86400, tags: [GALLERY_TAG] },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Panel yanıtı: ${res.status}`);
    return schema.parse(await res.json());
  } catch (e) {
    console.error('Panel galerisi okunamadı:', e);
    // Canlıda hata fırlatılırsa Next.js sayfanın son sağlam halini göstermeye devam eder.
    // Derlemede ve geliştirmede son hal yoktur: yalnızca projedeki fotoğraflar gösterilir.
    if (process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build') throw e;
    return { items: [], menu: {} };
  }
}

// Paylaşım panelinden "Web sitesi" seçilerek yayınlanan fotoğraflar (yeniden eskiye).
export async function getPanelPhotos(): Promise<GalleryItem[]> {
  return (await readPanel()).items.map(({ category, caption, image, products, createdAt, video }) => ({
    src: image,
    alt:
      caption.replace(/\s+/g, ' ').trim().slice(0, 100) ||
      (galleryCategories.find((c) => c.slug === category)?.label ?? 'Yemek fotoğrafı'),
    category,
    caption: caption.trim() || undefined,
    date: createdAt,
    video: video?.url,
    ...withProducts(caption.trim(), products),
  }));
}

// Panelden menü için seçilen fotoğraflar. Seçilmeyen ürün projedeki fotoğrafını kullanır.
export const getMenuPhotos = async (): Promise<MenuPhotos> => (await readPanel()).menu;
