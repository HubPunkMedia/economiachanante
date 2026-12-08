export const SITE_NAME = 'Economía Chanante';
export const COMIC_HERO = 'El Payaso';

export const CATEGORIES = ['macro', 'mercados', 'empresas', 'dinero', 'politica', 'cripto'] as const;
export type Category = (typeof CATEGORIES)[number];

export const UI = {
  tagline: 'Macro · Mercados · Empresas · Dinero · Política · Cripto',
  sections: {
    macro: 'Macro',
    mercados: 'Mercados',
    empresas: 'Empresas',
    dinero: 'Dinero',
    politica: 'Política',
    cripto: 'Cripto',
  },
  sectionSlugs: {
    macro: 'macro',
    mercados: 'mercados',
    empresas: 'empresas',
    dinero: 'dinero',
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
    'Economía Chanante es un periódico digital satírico sobre macroeconomía, mercados, empresas, finanzas personales, política económica y criptoactivos, publicado en español.',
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
  dailyComic: 'La viñeta del día',
  marketBoard: {
    title: 'Pizarra de mercados',
    indices: 'Índices',
    metalsCrypto: 'Metales y cripto',
    megacaps: 'Las 7 Magníficas',
    last: 'Último dato',
    live: 'EN VIVO',
    reconnect: 'RECONECTANDO',
    build: 'DATOS DEL BUILD',
    refresh: 'Actualizar',
    sourceNote:
      'Fuente: Yahoo Finance · la pizarra se refresca sola cada 60 s mientras la pestaña está visible; si falla la conexión, se mantienen los datos de la última edición.',
  },
  marketDetail: {
    back: '← Pizarra de mercados',
    perfDay: '1 día',
    perfWeek: '1 semana',
    perfMonth: '1 mes',
    perfYear: '1 año',
    chartTitle: 'Gráfica · último año',
    chartCaption: 'Cierre diario del último año. Las líneas marcan el mínimo, el punto medio y el máximo del periodo.',
    high52: 'Máximo 52 semanas',
    low52: 'Mínimo 52 semanas',
    marketCap: 'Capitalización',
    capUnavailable: 'No aplicable a índices y materias primas',
    historyTitle: 'Histórico · últimas sesiones',
    thDate: 'Fecha',
    thClose: 'Cierre',
    thChange: 'Var. día',
    unavailable: 'Los datos de este ticker no están disponibles en esta edición. Vuelve tras la próxima publicación.',
  },
  comicArchiveTitle: 'Archivo de viñetas · El Payaso',
  comicArchiveIntro:
    'Todas las tiras de El Payaso en el Gran Circo de la Economía, de la más reciente a la más antigua. Cada mañana recomienda, con toda la seriedad del mundo, lo que NUNCA hay que hacer en economía. Una nueva cada día.',
  comicArchiveCta: 'Histórico de viñetas →',
};

export function sectionFromSlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => UI.sectionSlugs[c] === slug);
}