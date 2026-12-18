import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';
import { getAllMenuItems, isMenuItemIndexable } from '@/lib/menu';
import { getAllBlogPosts } from '@/lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/menu', '/hakkimizda', '/galeri', '/iletisim', '/rezervasyon', '/paket-servis', '/sancaktepe-lahmacun', '/yenidogan-kebap', '/blog'];
  const menuItems = getAllMenuItems().filter(isMenuItemIndexable);
  const blogPosts = getAllBlogPosts();
  const now = new Date();

  return [
    ...routes.map((r) => ({
      url: `${siteConfig.url}${r}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: r === '' ? 1.0 : 0.8,
    })),
    ...menuItems.map((item) => ({
      url: `${siteConfig.url}/menu/${item.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...blogPosts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
