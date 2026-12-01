import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-url';
import { GLOSSARY_ENTRIES } from '@/features/glossary/lib/entries';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/glossary`, changeFrequency: 'monthly', priority: 0.7 },
    ...GLOSSARY_ENTRIES.map((e) => ({
      url: `${SITE_URL}/glossary/${e.id}`,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
  ];
}
