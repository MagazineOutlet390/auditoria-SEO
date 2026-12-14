import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../i18n/LanguageContext';
import {getHreflangs} from '../i18n/routes';
import {findings, ui, validatorMeta, validatorSchema} from '../i18n/validator';
import {SEOHead} from '../components/common/SEOHead';
import {trackAnalyticsEvent} from '../lib/analytics';
import {analyze, MAX_DOCS, MAX_HTML, type Sample} from '../lib/internationalValidator';

const empty = () => ({url:'',html:''});
const examples = ['pt-BR','en-US'].map(lang => {
  const url = 'https://example.org/'+lang;
  const links = ['pt-BR','en-US','x-default'].map(code =>
    '<link rel="alternate" hreflang="'+code+'" href="https://example.org/'+(code === 'x-default' ? 'en-US' : code)+'">');
  return {url,html:['<head>','<link rel="canonical" href="'+url+'">',...links,'</head>'].join('\n')};
});
export function InternationalValidator() {
  const {lang,currentRoutes:r} = useLanguage();
  const t = ui[lang];
  const [docs,setDocs] = useState<Sample[]>([empty()]);
  const [result,setResult] = useState<ReturnType<typeof analyze>>([]);
  const [copyState,setCopy] = useState<'copied'|'manual'|null>(null);
  function update(next:Sample[]) {setDocs(next);setResult([]);setCopy(null);}
  function field(index:number,key:keyof Sample,value:string) {
    update(docs.map((d,i)=> i === index ? {...d,[key]:value} : d));
  }
  function run() {
    trackAnalyticsEvent('validator_start',{page_language:lang});
    const rows = analyze(docs);
    setResult(rows);setCopy(null);
    if (!rows.some(row=>row.code === 'input' || row.code === 'limit')) trackAnalyticsEvent('validator_complete',{page_language:lang});
  }
  const report = result.map(row => '['+(row.doc+1)+'] '+findings[row.code][{pt:0,en:1,es:2}[lang]]+(row.detail ? ' '+row.detail : '')).join('\n');
  async function copy() {
    try {await navigator.clipboard.writeText(report);setCopy('copied');}
    catch {setCopy('manual');}
  }
  const secondary='rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-50';
  const fieldClass='mt-1 w-full rounded-lg border border-slate-300 p-3 text-slate-900';
  return <main className="mx-auto max-w-4xl px-5 pt-32 pb-20 text-slate-900 space-y-8">
    <SEOHead {...validatorMeta[lang]} currentLang={lang} htmlLang={{en:'en-US',pt:'pt-BR',es:'es'}[lang]} canonicalPath={r.validator} hreflangs={getHreflangs(r.validator)} jsonLd={validatorSchema(lang,'https://auditoriaseo.com.br'+r.validator)}/>
    <nav className="text-sm"><Link className="underline" to={r.home}>{t.home}</Link> / <span aria-current="page">{t.name}</span></nav>
    <header><h1 className="text-4xl font-bold">{t.name}</h1><p className="mt-4 text-lg">{t.intro}</p></header>
    <section className="space-y-4 rounded-2xl border border-slate-200 p-4 sm:p-7">
      {docs.map((d,i)=><fieldset key={i} className="space-y-3"><legend className="font-bold">{t.html} {i+1}</legend>
        <label className="block">{t.url}<input className={fieldClass} type="url" autoComplete="off" maxLength={2048} value={d.url} onChange={e=>field(i,'url',e.target.value)}/></label>
        <label className="block">{t.html}<textarea className={fieldClass+' font-mono text-sm'} spellCheck={false} rows={5} maxLength={MAX_HTML} value={d.html} onChange={e=>field(i,'html',e.target.value)}/></label>
        {docs.length>1 && <button className={secondary} onClick={()=>update(docs.filter((_,n)=>n!==i))}>{t.remove} {i+1}</button>}
      </fieldset>)}
      <div className="flex flex-wrap gap-2"><button className="rounded-lg bg-blue-700 text-white px-4 py-2 font-bold" onClick={run}>{t.run}</button>
      {docs.length<MAX_DOCS && <button className={secondary} onClick={()=>update([...docs,empty()])}>{t.add}</button>}
      {docs.every(d=>!d.html && !d.url) && <button className={secondary} onClick={()=>update(examples)}>{t.example}</button>}</div>
      <div aria-live="polite">{report && <><h2 className="text-xl font-bold">{t.report}</h2><pre className="my-3 whitespace-pre-wrap break-all rounded-lg bg-slate-50 p-3 text-sm">{report}</pre><button className={secondary} onClick={copy}>{t.copy}</button>{copyState && <p>{t[copyState]}</p>}</>}</div>
    </section>
    <section className="space-y-3"><h2 className="text-2xl font-bold">{t.guide}</h2><p>{t.body}</p><p>{t.tip}</p><p>{t.scope}</p><a className="underline" href="https://developers.google.com/search/docs/specialty/international/localized-versions">{t.reference}</a></section>
    <section><h2 className="text-2xl font-bold">{t.related}</h2><ul className="mt-3 space-y-2 text-blue-700 underline"><li><Link to={r.freeAudit}>{t.audit}</Link></li><li><Link to={r.gscRegex}>{t.regex}</Link></li><li><Link to={r.usaAgency} onClick={()=>trackAnalyticsEvent('service_cta_click',{page_language:lang,cta_location:'international_validator'})}>{t.service}</Link></li></ul></section>
  </main>;
}
