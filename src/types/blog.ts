export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Google'da görünen kısa başlık (<title>). Yoksa title kullanılır. ~45 karakteri geçmesin. */
  seoTitle?: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  coverImage?: string;
  keywords?: string[];
  relatedSlugs?: string[];
  faq?: BlogFaq[];
  readingTime?: number;
}

export interface BlogFrontmatter {
  title: string;
  /** Google'da görünen kısa başlık (<title>). Yoksa title kullanılır. ~45 karakteri geçmesin. */
  seoTitle?: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  coverImage?: string;
  keywords?: string[];
  relatedSlugs?: string[];
  faq?: BlogFaq[];
}
