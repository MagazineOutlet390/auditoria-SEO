import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
import {analyze,validLocale,MAX_HTML,MAX_DOCS} from '../src/lib/internationalValidator.ts';
import {getEquivalentPath,ROUTES_BY_LANG} from '../src/i18n/routes.ts';
const en='https://example.org/en', pt='https://example.org/pt';
const tag=(code,href)=>`<link rel="alternate" hreflang="${code}" href="${href}">`;
const alternates=tag('pt-BR',pt)+tag('en-US',en)+tag('x-default',en);
const sample=(url,links=alternates)=>({url,html:`<link rel="canonical" href="${url}">`+links});
const has=(results,code)=>results.some(r=>r.code===code);
test('language, optional script, assigned region and fallback',()=>{
 for(const x of ['en','pt-br','zh-hans-us','zh-hant','es','x-default']) assert.ok(validLocale(x));
 for(const x of ['es-419','en-uk','eu-us-fake','en-eu','xx','en_US','en-zz','en-abcd']) assert.equal(validLocale(x),false);
});
test('single document cannot establish a return link',()=>{
 const rows=analyze([sample(en)]);assert.ok(has(rows,'unverified'));assert.ok(!has(rows,'returned'));assert.ok(!has(rows,'self'));
});
test('reciprocal, missing and mislabeled return links',()=>{
 assert.ok(has(analyze([sample(en),sample(pt)]),'returned'));
 assert.ok(has(analyze([sample(en),sample(pt,tag('pt-br',pt))]),'noReturn'));
 const rows=analyze([sample(en),sample(pt,tag('es',pt)+tag('en',en))]);
 assert.ok(!rows.some(r=>r.doc===0 && r.code==='returned'));
});
test('canonical multiplicity, conflicting alternates, relative URLs, optional source',()=>{
 const rows=analyze([{url:'',html:tag('en','/relative')+tag('en',en)+tag('es-419',pt)}]);
 for(const x of ['url','locale','missingCanonical','unknownSelf']) assert.ok(has(rows,x));
 assert.ok(has(analyze([{url:en,html:sample(pt).html+sample(en).html}]),'conflict'));
 assert.ok(has(analyze([{url:en,html:sample(en).html.repeat(2)}]),'duplicate'));
 assert.ok(has(analyze([sample(en,tag('x-default',en))]),'self'));
});
test('script bodies, comments, templates and body metadata never provide head links',()=>{
 const html='<head><!--'+alternates+'--><script>globalThis.validatorExecuted=true;'+alternates+'</script><template>'+alternates+'</template></head><body>'+alternates+'</body>';
 assert.ok(has(analyze([{url:en,html}]),'noAlternates'));assert.equal(globalThis.validatorExecuted,undefined);
 assert.ok(has(analyze([{url:en,html:'<link rel="canonical" href="x" href="y">'}]),'malformed'));
});
test('bounds and ambiguous document identity',()=>{
 for(const samples of [[],Array(MAX_DOCS+1).fill(sample(en)),[{url:en,html:' '.repeat(MAX_HTML)+'x'}]]) assert.ok(has(analyze(samples),'input'));
 assert.ok(has(analyze([{url:en,html:tag('en',en).repeat(101)}]),'limit'));
 assert.ok(!has(analyze([sample(en),sample(en),sample(pt)]),'returned'));
});
test('localized build publishes three canonical tools with reciprocal alternates and schema',()=>{
 const site='https://auditoriaseo.com.br';
 const sitemap=readFileSync('dist/sitemap.xml','utf8');
 for(const [lang,r] of Object.entries(ROUTES_BY_LANG)){
  const dom=new JSDOM(readFileSync('dist'+r.validator+'/index.html','utf8'));
  const d=dom.window.document;
  assert.equal(d.querySelectorAll('h1').length,1);
  assert.equal(d.querySelector('link[rel=canonical]').href,site+r.validator);
  assert.ok(sitemap.includes('<loc>'+site+r.validator+'</loc>'));
  for(const [other,v] of Object.entries(ROUTES_BY_LANG)){
   assert.equal(getEquivalentPath(r.validator,other),v.validator);
   const code={pt:'pt-BR',en:'en-US',es:'es'}[other];
   assert.equal(d.querySelector('link[hreflang="'+code+'"]').href,site+v.validator);
  }
  assert.ok(d.querySelector('a[href="'+r.freeAudit+'"]'));assert.ok(d.querySelector('a[href="'+r.gscRegex+'"]'));
  const schemas=[...d.querySelectorAll('script[type="application/ld+json"]')].map(el=>JSON.parse(el.textContent));
  assert.match(JSON.stringify(schemas),/WebApplication/);assert.match(JSON.stringify(schemas),/BreadcrumbList/);
  dom.window.close();
 }
});
