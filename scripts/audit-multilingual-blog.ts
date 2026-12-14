import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ARTICLES_BY_LANG } from '../src/lib/blogArticles';
import { TRANSLATED_ARTICLE_SLUGS } from '../src/lib/blogArticles/manifest';

const origin = 'https://auditoriaseo.com.br';
const sitemap = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
const originals = new Map(ARTICLES_BY_LANG.pt.map(post => [post.slug.current, post]));
for (const lang of ['pt', 'es', 'en'] as const) {
  const articles = ARTICLES_BY_LANG[lang];
  const slugs = new Set(articles.map(article => article.slug.current));
  assert.equal(slugs.size, articles.length, 'Slug duplicado: ' + lang);
  assert.ok(slugs.size > 0);
  if (lang !== 'pt') assert.deepEqual(slugs, TRANSLATED_ARTICLE_SLUGS[lang]);
  const prefix = origin + (lang === 'pt' ? '' : '/' + lang) + '/blog/';
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]).filter(url => url.startsWith(prefix));
  assert.deepEqual(listed.sort(), [...slugs].map(slug => prefix + slug).sort());
  for (const article of articles) {
    const slug = article.slug.current;
    const original = originals.get(slug);
    assert.ok(original, slug);
    assert.ok(article.title.trim() && article.body[0]?.trim(), slug);
    assert.ok(!article.body.join(' ').includes('/servicos-seo'), slug);
    if (lang !== 'pt') {
      assert.notEqual(original.title, article.title, slug);
      assert.notEqual(original.body[0], article.body[0], slug);
    }
  }
  console.log(lang, articles.length, 'artigos validados');
}
