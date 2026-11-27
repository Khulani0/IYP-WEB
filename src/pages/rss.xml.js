import rss from '@astrojs/rss';
import { allArticles } from '../lib/articles';
import { SITE } from '../data/site';
export async function GET(context) {
  const all = await allArticles();
  return rss({
    title: SITE.name, description: SITE.description, site: context.site ?? SITE.url, customData: '<language>en-za</language>',
    items: all.slice(0, 50).map((a) => ({ title: a.data.title, description: a.data.dek, pubDate: a.data.publishDate, link: `/articles/${a.id}/`, categories: [a.data.section, ...a.data.tags] })),
  });
}
