import rss from '@astrojs/rss';
import { statSync } from 'node:fs';
import { UI } from '../ui';
import { articlePath, publishedArticles } from '../lib/articles';

export async function GET(context) {
  const articles = await publishedArticles();
  return rss({
    title: `Economía Chanante · ${UI.tagline}`,
    description: UI.aboutBody[0],
    site: context.site,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.pubDate,
      link: articlePath(article),
      guid: new URL(articlePath(article), context.site).toString(),
      enclosure: {
        url: new URL(article.data.image.replace(/\.png$/i, '.jpg'), context.site).toString(),
        type: 'image/jpeg',
        length: statSync(`public${article.data.image.replace(/\.png$/i, '.jpg')}`).size,
      },
      categories: [UI.sections[article.data.category]],
    })),
    customData: '<language>es-ES</language>',
  });
}