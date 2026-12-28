import { NextResponse } from 'next/server';
import { getAllMenuItems, getCategorySlugMap } from '@/lib/menu';

export const dynamic = 'force-static';

// Paylaşım paneli fotoğrafa ürün seçtirirken bu listeyi okur (menüde görünen ürünler).
export function GET() {
  const slugs = getCategorySlugMap();
  return NextResponse.json({
    items: getAllMenuItems().map(({ slug, name, category }) => ({ slug, name, category: slugs[category] })),
  });
}
