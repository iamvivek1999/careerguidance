import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  const staticRoutes = [
    '',
    '/discover-careers',
    '/courses-academics',
    '/exams-entrance-tests',
    '/roadmaps',
    '/scholarships-funding',
    '/mentorship-counselling',
    '/resources-learning',
    '/community',
    '/dashboard',
    '/interactive-tools',
    '/compare',
    '/admin',
  ];

  return staticRoutes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.7,
  }));
}

