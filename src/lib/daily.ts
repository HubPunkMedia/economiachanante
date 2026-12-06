import { getCollection, type CollectionEntry } from 'astro:content';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

export type DailyEntry = CollectionEntry<'daily'>;

export async function latestDaily(): Promise<DailyEntry | undefined> {
  const entries = await getCollection('daily');
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())[0];
}

export async function allDaily(): Promise<DailyEntry[]> {
  const entries = await getCollection('daily');
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function comicArchivePath(): string {
  return '/vinetas/';
}

const comicVersions = new Map<string, string>();

// Cache-bust: regenerated panels keep their filename and browsers cache them 4 h.
export function comicSrc(src: string): string {
  let v = comicVersions.get(src);
  if (!v) {
    v = createHash('md5').update(readFileSync(`public${src}`)).digest('hex').slice(0, 8);
    comicVersions.set(src, v);
  }
  return `${src}?v=${v}`;
}