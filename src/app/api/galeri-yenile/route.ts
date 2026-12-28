import { createHash, timingSafeEqual } from 'node:crypto';
import { revalidateTag } from 'next/cache';
import { after, NextResponse } from 'next/server';
import { GALLERY_TAG, getMenuPhotos } from '@/lib/panel-gallery';

const digest = (s: string) => createHash('sha256').update(s).digest();

const productPages = async () => Object.keys(await getMenuPhotos().catch(() => ({}))).map((slug) => `/menu/${slug}`);

// Paylaşım paneli yeni fotoğraf yayınlayınca çağırır; galeri ve menü günlük okumayı beklemeden yenilenir.
export async function POST(req: Request) {
  const secret = process.env.GALLERY_REVALIDATE_SECRET;
  const given = req.headers.get('x-revalidate-secret') ?? '';
  if (!secret || secret.length < 32 || !timingSafeEqual(digest(given), digest(secret))) {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 });
  }
  const before = await productPages(); // menüden kaldırılan fotoğrafın sayfası da yenilensin
  revalidateTag(GALLERY_TAG, 'max');
  const visit = (paths: string[]) =>
    Promise.all(paths.map((p) => fetch(new URL(p, req.url), { cache: 'no-store' }).catch(() => undefined)));
  // İlk ziyaretçi eski sayfayı görmesin diye fotoğrafların çıktığı sayfaları hemen bir kez yenilet
  after(async () => {
    await visit(['/galeri', '/', '/menu', '/qr', ...before]);
    await visit((await productPages()).filter((p) => !before.includes(p)));
  });
  return NextResponse.json({ ok: true });
}
