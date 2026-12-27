import { MetadataRoute } from 'next';
import { getAllPosts } from '../lib/markdown';

const DEFAULT_LASTMOD = new Date('2026-12-04T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.proofoffund.com.ng';

  const posts = getAllPosts('posts')
    .filter((post) => !post.meta.canonical)
    .map((post) => {
      const parsed = post.meta.date ? new Date(post.meta.date) : DEFAULT_LASTMOD;
      const lastModified = Number.isNaN(parsed.getTime()) ? DEFAULT_LASTMOD : parsed;
      return {
        url: `${baseUrl}/${post.slug}`,
        lastModified,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      };
    });

  const pages = getAllPosts('pages').map((page) => {
    const parsed = page.meta.date ? new Date(page.meta.date) : DEFAULT_LASTMOD;
    const lastModified = Number.isNaN(parsed.getTime()) ? DEFAULT_LASTMOD : parsed;
    return {
      url: `${baseUrl}/${page.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    };
  });

  return [
    {
      url: baseUrl,
      lastModified: DEFAULT_LASTMOD,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: DEFAULT_LASTMOD,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/testimonials`,
      lastModified: DEFAULT_LASTMOD,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    ...['/step-guides', '/contact'].map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: DEFAULT_LASTMOD,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...posts,
    ...pages,
  ];
}
