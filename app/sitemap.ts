import type { MetadataRoute } from 'next';
import { getLessons, getModules } from '@/lib/content';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://gitaramania.by';
  const allLessons = getLessons();
  const modulesWithLessons = new Set(allLessons.map((lesson) => lesson.module));
  const modules = getModules().filter((module) => modulesWithLessons.has(module.number));
  const openByModule = new Map(modules.map((module) => [module.number, module.openLessons ?? [1]]));
  const lessons = allLessons.filter((lesson) => (openByModule.get(lesson.module) ?? [1]).includes(lesson.order));

  return [
    { url: `${base}/`, changeFrequency: 'monthly' as const, priority: 1 },
    ...modules.map((module) => ({
      url: `${base}/modules/${module.number}/`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...lessons.map((lesson) => ({
      url: `${base}/modules/${lesson.module}/${lesson.order}/`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
