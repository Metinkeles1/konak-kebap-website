import { createHash, timingSafeEqual } from 'node:crypto';
import { revalidateTag } from 'next/cache';
import { after, NextResponse } from 'next/server';
import { GALLERY_TAG } from '@/lib/panel-gallery';

const digest = (s: string) => createHash('sha256').update(s).digest();

// Paylaşım paneli yeni fotoğraf yayınlayınca çağırır; galeri günlük okumayı beklemeden yenilenir.
export async function POST(req: Request) {
  const secret = process.env.GALLERY_REVALIDATE_SECRET;
  const given = req.headers.get('x-revalidate-secret') ?? '';
  if (!secret || secret.length < 32 || !timingSafeEqual(digest(given), digest(secret))) {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 });
  }
  revalidateTag(GALLERY_TAG, 'max');
  // İlk ziyaretçi eski sayfayı görmesin diye sayfayı hemen bir kez yenilet
  after(() => fetch(new URL('/galeri', req.url), { cache: 'no-store' }).catch(() => undefined));
  return NextResponse.json({ ok: true });
}
