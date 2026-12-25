import 'server-only';
import { z } from 'zod';
import { galleryCategories, type GalleryItem } from '@/lib/gallery';

export const GALLERY_TAG = 'gallery';
const PANEL = process.env.GALLERY_PANEL_URL || 'https://konak-kebap-publisher.vercel.app';

const schema = z.object({
  items: z.array(
    z.object({
      category: z.string(),
      caption: z.string(),
      image: z.url({ protocol: /^https$/, hostname: /\.public\.blob\.vercel-storage\.com$/ }),
    })
  ),
});

// Paylaşım panelinden "Web sitesi" seçilerek yayınlanan fotoğraflar (yeniden eskiye).
export async function getPanelPhotos(): Promise<GalleryItem[]> {
  try {
    const res = await fetch(`${PANEL}/api/public/gallery`, {
      next: { revalidate: 300, tags: [GALLERY_TAG] },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Panel yanıtı: ${res.status}`);
    return schema.parse(await res.json()).items.map(({ category, caption, image }) => ({
      src: image,
      alt:
        caption.replace(/\s+/g, ' ').trim().slice(0, 100) ||
        (galleryCategories.find((c) => c.slug === category)?.label ?? 'Yemek fotoğrafı'),
      category,
      fromPanel: true,
    }));
  } catch (e) {
    console.error('Panel galerisi okunamadı:', e);
    // Canlıda hata fırlatılırsa Next.js sayfanın son sağlam halini göstermeye devam eder.
    // Derlemede ve geliştirmede son hal yoktur: yalnızca sabit galeri gösterilir.
    if (process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build') throw e;
    return [];
  }
}
