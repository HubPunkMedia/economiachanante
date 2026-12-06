export const SITE_NAME = 'Economía Chanante';
export const COMIC_HERO = 'El Payaso';

export const CATEGORIES = ['macro', 'mercados', 'empresas', 'bolsillo', 'politica', 'cripto'] as const;
export type Category = (typeof CATEGORIES)[number];

export const UI = {
  tagline: 'Macro · Mercados · Empresas · Bolsillo · Política · Cripto',
  sections: {
    macro: 'Macro',
    mercados: 'Mercados',
    empresas: 'Empresas',
    bolsillo: 'Bolsillo',
    politica: 'Política',
    cripto: 'Cripto',
  },
  sectionSlugs: {
    macro: 'macro',
    mercados: 'mercados',
    empresas: 'empresas',
    bolsillo: 'bolsillo',
    politica: 'politica',
    cripto: 'cripto',
  },
  latest: 'Última hora',
  moreNews: 'Más noticias',
  readMore: 'Leer más',
  sources: 'Fuentes',
  aiDisclosure:
    'Contenido e imagen generados por IA y verificados contra las fuentes citadas. El Payaso opina con ironía; sus opiniones son sátira, nunca consejo financiero. Economía Chanante declara su uso de IA en cada artículo.',
  byline: 'Redacción Economía Chanante · IA',
  payasoTitle: 'El Payaso opina',
  payasoNote: 'Sátira · no es consejo financiero',
  about: 'Nosotros',
  aboutTitle: 'Qué es Economía Chanante',
  aboutBody: [
    'Economía Chanante es un periódico digital satírico sobre macroeconomía, mercados, empresas, finanzas personales, política económica y criptoactivos, publicado en español. Chanante y entusiástico.',
    'Los artículos los redacta un agente de IA a partir de fuentes públicas, que se citan al pie de cada pieza. Ningún contenido se publica sin referencia verificable.',
    'Cada noticia lleva el comentario irónico de El Payaso, el comentarista oficial del periódico. Sus opiniones son sátira: nunca consejo financiero. La viñeta diaria recomienda, con toda la seriedad del mundo, lo que NUNCA hay que hacer en economía.',
    'El proyecto es open-source: el sitio se genera con Astro y cada artículo queda versionado en Git, de modo que cualquier corrección es auditable y reversible.',
    '¿Detectas un error? Escríbenos y lo corregimos con nota de cambios visible.',
  ],
  footerNote: 'Noticias generadas con IA · fuentes citadas · sátira, no consejo financiero',
  rss: 'RSS',
  published: 'Publicado',
  updated: 'Actualizado',
  allNews: 'Portada',
  minutesRead: 'min de lectura',
  dailyQuote: 'La frase del día',
  dailyComic: 'La viñeta del día',
  dailyEvents: 'Efemérides · un día como hoy en la economía',
  comicArchiveTitle: 'Archivo de viñetas · El Payaso',
  comicArchiveIntro:
    'Todas las tiras de El Payaso en el Gran Circo de la Economía, de la más reciente a la más antigua. Cada mañana recomienda, con toda la seriedad del mundo, lo que NUNCA hay que hacer en economía. Una nueva cada día.',
  comicArchiveCta: 'Histórico de viñetas →',
};

export function sectionFromSlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => UI.sectionSlugs[c] === slug);
}