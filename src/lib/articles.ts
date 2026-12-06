import { getCollection, type CollectionEntry } from 'astro:content';
import { UI, type Category } from '../ui';

export type Article = CollectionEntry<'articles'>;

export function slugOf(article: Article): string {
  return article.id;
}

export function articlePath(article: Article): string {
  return `/${UI.sectionSlugs[article.data.category]}/${slugOf(article)}/`;
}

export function sectionPath(category: Category): string {
  return `/${UI.sectionSlugs[category]}/`;
}

export async function publishedArticles(): Promise<Article[]> {
  const all = await getCollection('articles', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function readingMinutes(article: { body?: string }): number {
  return Math.max(1, Math.round((article.body ?? '').split(/\s+/).length / 200));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}