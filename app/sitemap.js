import { posts } from '../lib/posts';
import { servicePages } from '../lib/servicePages';
import { colors } from '../lib/colors';
import { guides } from '../lib/guides';

const SITE_URL = 'https://www.alvarezpainters.com';

export default function sitemap() {
  const blogEntries = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.date}T12:00:00Z`),
    changeFrequency: 'monthly',
    priority: 0.7
  }));

  const serviceEntries = servicePages.map((page) => ({
    url: `${SITE_URL}/${page.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.9
  }));

  const colorEntries = colors.map((c) => ({
    url: `${SITE_URL}/colors/${c.slug}`,
    lastModified: new Date(`${c.published}T12:00:00Z`),
    changeFrequency: 'monthly',
    priority: 0.8
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8
    },
    {
      url: `${SITE_URL}/colors`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8
    },
    {
      url: `${SITE_URL}/guides`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7
    },
    {
      url: `${SITE_URL}/move-in-painting`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.2
    },
    ...['process', 'warranty', 'guides', 'homeowners', 'pros'].map((p) => ({
      url: `${SITE_URL}/${p}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7
    })),
    ...guides.filter((g) => g.status !== 'soon').map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8
    })),
    ...serviceEntries,
    ...colorEntries,
    ...blogEntries
  ];
}
