import { parse } from 'parse5';
import { languages, regions, scripts } from './validatorCodes';

export type Sample = { url: string; html: string };
export const MAX_HTML = 64000;
export const MAX_DOCS = 6;
export const MAX_LINKS = 100;
export function absolute(value: string) {
  if (!/^https?:\/\//i.test(value) || /[\s\\]/.test(value)) return '';
  try {
    const u = new URL(value);
    return u.username || u.password || u.hash ? '' : u.href;
  } catch { return ''; }
}
export function validLocale(value: string) {
  if (value === 'x-default') return true;
  const parts = value.split('-');
  if (!languages.has(parts.shift() || '')) return false;
  if (parts[0]?.length === 4 && scripts.has(parts[0])) parts.shift();
  return !parts.length || (parts.length === 1 && regions.has(parts[0]));
}
export function analyze(samples: Sample[]) {
  const rows: { doc: number; code: string; detail: string }[] = [];
  const add = (doc: number, code: string, detail = '') => rows.push({doc, code, detail});
  if (!samples.length || samples.length > MAX_DOCS || samples.some(s => !s.html.trim() || s.html.length > MAX_HTML || s.url.length > 2048)) {
    add(0,'input'); return rows;
  }
  const docs = samples.map(({url,html}, index) => {
    const id = absolute(url.trim());
    if (url.trim() && !id) add(index,'url',url);
    let malformed = false;
    const tree = parse(html, {onParseError: e => { if (e.code !== 'missing-doctype') malformed = true; }});
    if (malformed) add(index,'malformed');
    const root = tree.childNodes.find(n => 'tagName' in n && n.tagName === 'html');
    const head = root && 'childNodes' in root ? root.childNodes.find(n => 'tagName' in n && n.tagName === 'head') : undefined;
    const nodes = head && 'childNodes' in head ? head.childNodes.filter(n => 'tagName' in n && n.tagName === 'link') : [];
    const alternates = new Map<string,string>();
    const canonicals: string[] = [];
    if (nodes.length > MAX_LINKS) { add(index,'limit'); return {id,alternates,complete:false}; }
    for (const n of nodes) {
      if (!('attrs' in n)) continue;
      const attrs = Object.fromEntries(n.attrs.map(a => [a.name,a.value.trim()]));
      const rel = (attrs.rel || '').toLowerCase().split(/\s+/);
      const canonical = rel.includes('canonical');
      const alternate = rel.includes('alternate') && 'hreflang' in attrs;
      if (!canonical && !alternate) continue;
      const target = absolute(attrs.href || '');
      if (!target) add(index,'url',attrs.href || 'href');
      if (canonical) { canonicals.push(target); add(index,'canonical',attrs.href); }
      if (!alternate) continue;
      const code = attrs.hreflang.toLowerCase();
      add(index,'alternate',code+' → '+(attrs.href || '∅'));
      if (!validLocale(code)) { add(index,'locale',code); continue; }
      if (alternates.has(code)) {
        const identical = alternates.get(code) === target;
        add(index, identical ? 'duplicate' : 'conflict', code);
        if (!identical) alternates.set(code,'');
      }
      else alternates.set(code,target);
    }
    if (!canonicals.length) add(index,'missingCanonical');
    if (canonicals.length > 1) add(index,new Set(canonicals).size > 1 ? 'conflict' : 'duplicate','canonical');
    if (id && canonicals.some(c => c && c !== id)) add(index,'otherCanonical');
    if (!alternates.size) add(index,'noAlternates');
    if (!id) add(index,'unknownSelf');
    else if (![...alternates].some(([k,v]) => k !== 'x-default' && v === id)) add(index,'self');
    return {id,alternates,complete:true};
  });
  for (const [index, doc] of docs.entries()) {
    if (!doc.complete) continue;
    if (!doc.id || docs.filter(d => d.id === doc.id).length !== 1) { add(index,'unverified'); continue; }
    const selfCodes = [...doc.alternates].filter(([k,v]) => k !== 'x-default' && v === doc.id);
    let pairs = 0;
    for (const [code,href] of doc.alternates) {
      if (!href || href === doc.id) continue;
      pairs++;
      const matches = docs.filter(d => d.id === href);
      if (matches.length !== 1 || !matches[0].complete || !selfCodes.length) { add(index,'unverified',code); continue; }
      const peer = matches[0];
      const ok = selfCodes.every(([k]) => peer.alternates.get(k) === doc.id);
      const consistent = code === 'x-default' || peer.alternates.get(code) === href;
      if (!consistent) add(index,'peerLocale',code);
      if (!ok) add(index,'noReturn',code+' → '+href);
      else add(index,consistent ? 'returned' : 'unverified',code+' → '+href);
    }
    if (!pairs) add(index,'unverified');
  }
  return rows;
}
