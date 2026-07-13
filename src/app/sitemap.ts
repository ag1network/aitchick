import type { MetadataRoute } from 'next';
import { articles } from '@/content/articles';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = [
    { url: site.url, priority: 1.0, changeFrequency: 'weekly' },
    { url: `${site.url}/articles`, priority: 0.9, changeFrequency: 'weekly' },
    { url: `${site.url}/ask`, priority: 0.7, changeFrequency: 'monthly' },
    { url: `${site.url}/about`, priority: 0.6, changeFrequency: 'monthly' },
    { url: `${site.url}/stuff`, priority: 0.6, changeFrequency: 'monthly' },
  ];

  const articleEntries: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${site.url}/articles/${a.slug}`,
    lastModified: a.date,
    priority: 0.8,
    changeFrequency: 'monthly',
  }));

  return [...staticEntries, ...articleEntries];
}
