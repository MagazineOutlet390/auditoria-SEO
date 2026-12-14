import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { JSDOM } from 'jsdom';

const origin = 'https://auditoriaseo.com.br';
const pages = {
  'pt-BR': '/agencia-seo-eua',
  'en-US': '/en/seo-agency-usa',
  es: '/es/agencia-seo-estados-unidos',
};

for (const path of Object.values(pages)) {
  test('Commercial SEO metadata for ' + path, () => {
    const dom = new JSDOM(readFileSync('dist' + path + '/index.html', 'utf8'));
    const doc = dom.window.document;
    assert.deepEqual([...doc.querySelectorAll('link[rel=canonical]')].map(el => el.href), [origin + path]);
    const expected = { ...pages, 'x-default': pages['en-US'] };
    const links = [...doc.querySelectorAll('link[rel=alternate][hreflang]')];
    assert.equal(links.length, Object.keys(expected).length);
    for (const [lang, target] of Object.entries(expected)) {
      assert.equal(links.find(el => el.hreflang === lang)?.href, origin + target);
    }
    assert.equal(doc.querySelector('[hreflang="es-419"]'), null);
    dom.window.close();
  });
}

for (const path of ['/', '/es/', '/en/']) {
  test('Homepage identifies agency as an organization at ' + path, () => {
    const doc = new JSDOM(readFileSync('dist' + path + 'index.html', 'utf8')).window.document;
    const entities = [...doc.querySelectorAll('script[type="application/ld+json"]')].map(el => JSON.parse(el.textContent));
    assert.ok(entities.some(entity => entity['@type'] === 'Organization' && entity['@id'] === origin + '/#organization'));
  });
}
