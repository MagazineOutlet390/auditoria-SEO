import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { LEGAL_ARTICLES } from '../src/lib/legalArticles';

const origin = 'https://auditoriaseo.com.br';
const dist = new URL('../dist/', import.meta.url);
for (const article of LEGAL_ARTICLES) {
  const path = 'blog/' + article.slug.current;
  const url = origin + '/' + path;
  const dom = new JSDOM(readFileSync(new URL(path + '/index.html', dist), 'utf8'));
  const doc = dom.window.document;
  const title = article.seoTitle || article.title + ' | Auditoria SEO';
  const description = article.metaDescription || article.excerpt;
  const image = new URL(article.ogImage || article.mainImage?.asset?.url || '/og-image.png', origin);
  assert.equal(doc.querySelectorAll('title').length, 1, path);
  assert.equal(doc.title, title, path);
  assert.equal(doc.querySelectorAll('link[rel=canonical]').length, 1, path);
  assert.equal(doc.querySelector('link[rel=canonical]')?.getAttribute('href'), url, path);
  for (const [key, expected] of Object.entries({
    description, 'og:title': title, 'og:description': description, 'og:url': url,
    'og:type': 'article', 'og:image': image.href, 'og:image:width': '1200', 'og:image:height': '630',
    'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': description, 'twitter:image': image.href,
  })) {
    const nodes = doc.querySelectorAll('meta[' + (key.startsWith('og:') ? 'property' : 'name') + '="' + key + '"]');
    assert.equal(nodes.length, 1, path + ' ' + key);
    assert.equal(nodes[0].getAttribute('content'), expected, path + ' ' + key);
  }
  if (image.origin === origin) assert.ok(existsSync(new URL('.' + image.pathname, dist)), image.pathname);
  dom.window.close();
}
console.log(LEGAL_ARTICLES.length, 'artigos jurídicos validados no HTML publicado pelo build');
