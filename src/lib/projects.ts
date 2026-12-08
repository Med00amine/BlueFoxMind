import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '@/i18n/ui';

export type Project = CollectionEntry<'projects'> & { slug: string; lang: Lang; isFallback: boolean };

function split(id: string): { lang: Lang; slug: string } {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, slug: rest.join('/') };
}

const visible = (e: CollectionEntry<'projects'>) => import.meta.env.DEV || !e.data.draft;

/** All projects for a language. Missing translations fall back to English. */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const all = (await getCollection('projects')).filter(visible);
  const bySlug = new Map<string, Project>();
  for (const e of all) {
    const { lang: l, slug } = split(e.id);
    if (l === 'en' && !bySlug.has(slug)) bySlug.set(slug, { ...e, slug, lang: 'en', isFallback: lang !== 'en' });
  }
  if (lang !== 'en') {
    for (const e of all) {
      const { lang: l, slug } = split(e.id);
      if (l === lang && bySlug.has(slug)) bySlug.set(slug, { ...e, slug, lang, isFallback: false });
    }
  }
  return [...bySlug.values()].sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}
