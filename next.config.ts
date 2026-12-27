import type { NextConfig } from 'next';
import createMDX from '@next/mdx';
import { siteConfig } from './src/lib/site';

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
  async redirects() {
    return [
      // Alan adındaki eski siteden kalan adres (Search Console'da 404)
      { source: '/index.html', destination: '/', permanent: true },
      // Blog yazısı, fiyat ve sipariş içeren sayfaya dönüştürüldü
      { source: '/blog/sancaktepe-yenidogan-kebap', destination: '/yenidogan-kebap', permanent: true },
      { source: '/blog/sancaktepe-kebap-rehberi', destination: '/blog/sancaktepe-en-iyi-kebap', permanent: true },
      // Fiş, masa kartı ve mesajlarda kullanılan kısa Google yorum bağlantısı
      { source: '/yorum', destination: siteConfig.maps.reviewUrl, permanent: false },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    // 88: galeri fotoğrafları
    qualities: [75, 88],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'maps.googleapis.com',
      },
      {
        // Paylaşım panelinin yüklediği galeri fotoğrafları
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
        pathname: '/posts/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

const withMDX = createMDX({
  options: {
    rehypePlugins: [['rehype-slug', {}], ['rehype-autolink-headings', { behavior: 'wrap' }]],
  },
});

export default withMDX(nextConfig);
