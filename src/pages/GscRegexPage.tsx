import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { getHreflangs, ROUTES_BY_LANG } from '../i18n/routes';
import { GSC_REGEX_CONTENT_BY_LANG, type GscEditorialSection } from '../i18n/gscRegex';
import { buildGscRegexJsonLd } from '../lib/seoSchemas';
import { trackAnalyticsEvent } from '../lib/analytics';
import { SEOHead } from '../components/common/SEOHead';
import { RegexGeneratorTool } from '../components/gscRegex/RegexGeneratorTool';
import { RegexLibrarySection } from '../components/gscRegex/RegexLibrarySection';
import { RegexTesterTool } from '../components/gscRegex/RegexTesterTool';
import { OrganicPotentialCalculator } from '../components/gscRegex/OrganicPotentialCalculator';
import {
  CannibalizationDecisionDiagram,
  GscScreenshotFigure,
  PrioritizationFlowDiagram,
  RegexAnatomyDiagram,
  YouTubeFacadeEmbed,
} from '../components/gscRegex/EditorialDiagrams';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  ListTree,
} from 'lucide-react';

const DOMAIN = 'https://auditoriaseo.com.br';

const CopyableCodeBlock: React.FC<{
  label: string;
  code: string;
  note?: string;
  lang: 'pt' | 'es' | 'en';
}> = ({ label, code, note, lang }) => {
  const [copied, setCopied] = useState(false);

  const [copyFailed, setCopyFailed] = useState(false);

  const handleCopy = async () => {
    setCopyFailed(false);
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      trackAnalyticsEvent('regex_copy', {
        page_language: lang,
        cta_location: 'editorial_code_block',
      });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  };

  return (
    <div className="my-4 rounded-xl border border-slate-200 bg-slate-950 p-4 text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span className="text-xs font-semibold text-slate-300">{label}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-300">
                {lang === 'en' ? 'Copied' : lang === 'es' ? 'Copiado' : 'Copiado'}
              </span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" aria-hidden="true" />
              <span>{lang === 'en' ? 'Copy' : lang === 'es' ? 'Copiar' : 'Copiar'}</span>
            </>
          )}
        </button>
      </div>
      <pre className="font-mono text-xs sm:text-sm text-emerald-400 overflow-x-auto select-all">
        <code>{code}</code>
      </pre>
      {copyFailed && (
        <p role="status" className="mt-2 text-sm text-white">
          {{ pt: 'Selecione e copie a expressão acima manualmente.', en: 'Select and copy the expression above manually.', es: 'Selecciona y copia manualmente la expresión de arriba.' }[lang]}
        </p>
      )}
      {note && <p className="mt-2 text-xs text-slate-400 leading-relaxed">{note}</p>}
    </div>
  );
};

const EditorialSectionBlock: React.FC<{
  section: GscEditorialSection;
  lang: 'pt' | 'es' | 'en';
  children?: React.ReactNode;
}> = ({ section, lang, children }) => {
  return (
    <section id={section.id} className="scroll-mt-24 pt-12 border-t border-slate-200/80">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-5">
        {section.heading}
      </h2>

      <div className="space-y-4 text-base sm:text-[17px] text-slate-700 leading-relaxed">
        {section.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      {section.bullets && section.bullets.length > 0 && (
        <ul className="mt-5 space-y-2.5 text-sm sm:text-base text-slate-700">
          {section.bullets.map((bullet, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 leading-relaxed"
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#1A73E8] shrink-0 mt-2.5"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {section.codeExamples && section.codeExamples.length > 0 && (
        <div className="mt-5">
          {section.codeExamples.map((ex, idx) => (
            <CopyableCodeBlock
              key={idx}
              label={ex.label}
              code={ex.code}
              note={ex.note}
              lang={lang}
            />
          ))}
        </div>
      )}

      {section.table && (
        <div className="my-7 rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
            {section.table.caption}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-100/80 border-b border-slate-200 text-slate-900">
                  {section.table.headers.map((header, idx) => (
                    <th key={idx} scope="col" className="px-4 py-3 font-bold whitespace-nowrap">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {section.table.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50/70">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 align-top leading-relaxed ${
                          cIdx === 0 ? 'font-semibold text-slate-900 font-mono text-xs' : 'text-slate-700'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {children}
    </section>
  );
};

export const GscRegexPage: React.FC = () => {
  const { lang, currentRoutes } = useLanguage();
  const location = useLocation();
  const data = GSC_REGEX_CONTENT_BY_LANG[lang];

  const [testerExternalPattern, setTesterExternalPattern] = useState<string | undefined>(undefined);
  const [testerExternalFilter, setTesterExternalFilter] = useState<'matches' | 'not_matches'>(
    'matches'
  );
  const [testerSyncKey, setTesterSyncKey] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [lang]);

  const canonicalPath = ROUTES_BY_LANG[lang].gscRegex;
  const canonicalUrl = `${DOMAIN}${canonicalPath}`;
  const hreflangs = useMemo(() => getHreflangs(canonicalPath), [canonicalPath]);
  const jsonLd = useMemo(
    () => buildGscRegexJsonLd(lang, canonicalUrl),
    [lang, canonicalUrl]
  );

  const handleSendToTester = useCallback(
    (pattern: string, preferredFilter?: 'matches' | 'not_matches') => {
      setTesterExternalPattern(pattern);
      if (preferredFilter) {
        setTesterExternalFilter(preferredFilter);
      }
      setTesterSyncKey((prev) => prev + 1);
      const target = document.getElementById('regex-tester');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    []
  );

  const tocItems = useMemo(
    () => [
      { id: data.generatorSection.id, label: data.generatorSection.heading },
      { id: data.sections.whatIsRegex.id, label: data.sections.whatIsRegex.heading },
      { id: data.sections.howToUse.id, label: data.sections.howToUse.heading },
      { id: data.sections.re2Engine.id, label: data.sections.re2Engine.heading },
      { id: data.sections.asciiUnicodeAccents.id, label: data.sections.asciiUnicodeAccents.heading },
      { id: data.sections.longTailVsLength.id, label: data.sections.longTailVsLength.heading },
      { id: data.sections.commercialOpportunities.id, label: data.sections.commercialOpportunities.heading },
      { id: data.sections.contentOpportunities.id, label: data.sections.contentOpportunities.heading },
      { id: data.sections.brandedVsNonBranded.id, label: data.sections.brandedVsNonBranded.heading },
      { id: data.sections.urlAnalysis.id, label: data.sections.urlAnalysis.heading },
      { id: data.sections.librarySection.id, label: data.sections.librarySection.heading },
      { id: data.sections.testerSection.id, label: data.sections.testerSection.heading },
      { id: data.sections.postMiningGrowth.id, label: data.sections.postMiningGrowth.heading },
      { id: data.sections.prioritizationMatrix.id, label: data.sections.prioritizationMatrix.heading },
      { id: data.sections.cannibalizationMapping.id, label: data.sections.cannibalizationMapping.heading },
      { id: data.sections.calculatorSection.id, label: data.sections.calculatorSection.heading },
      { id: data.sections.videoSection.id, label: data.sections.videoSection.heading },
      { id: data.sections.limitationsAndMistakes.id, label: data.sections.limitationsAndMistakes.heading },
      { id: data.sections.faqSection.id, label: data.sections.faqSection.heading },
      { id: data.sections.referencesSection.id, label: data.sections.referencesSection.heading },
    ],
    [data]
  );

  return (
    <main className="bg-white text-slate-900">
      <SEOHead
        title={data.meta.title}
        description={data.meta.description}
        ogTitle={data.meta.ogTitle}
        ogDescription={data.meta.ogDescription}
        canonicalPath={canonicalPath}
        ogType="article"
        ogImage={`${DOMAIN}${data.hero.coverImage.src}`}
        ogImageAlt={data.meta.ogImageAlt}
        ogImageWidth={String(data.hero.coverImage.width)}
        ogImageHeight={String(data.hero.coverImage.height)}
        publishedTime={data.meta.publishedAt}
        modifiedTime={data.meta.updatedAt}
        currentLang={lang}
        htmlLang={data.htmlLang}
        ogLocale={data.ogLocale}
        ogLocaleAlternates={data.ogLocaleAlternates}
        hreflangs={hreflangs}
        jsonLd={jsonLd}
      />

      {/* Breadcrumbs Bar */}
      <div className="bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 font-medium">
            <Link to={currentRoutes.home} className="hover:text-[#1A73E8] transition-colors">
              {data.meta.breadcrumbHome}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <Link to={currentRoutes.blog} className="hover:text-[#1A73E8] transition-colors">
              {data.meta.breadcrumbBlog}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-slate-900 font-semibold" aria-current="page">
              {data.meta.breadcrumbCurrent}
            </span>
          </nav>
        </div>
      </div>

      {/* Article + Tool Container */}
      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Hero Header */}
        <header className="space-y-5 pb-8 border-b border-slate-200">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1A73E8]">
            {data.hero.kicker}
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 tracking-tight leading-[1.16]">
            {data.hero.h1}
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-4xl">
            {data.hero.subtitle}
          </p>

          {/* Zero-pill unboxed author & metadata line */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500 font-medium pt-1">
            <span>
              {data.hero.authorPrefix}{' '}
              <a href="#autor-wesley-vieira" className="text-slate-900 font-semibold hover:text-[#1A73E8]">
                {data.authorBox.name}
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={data.meta.updatedAt}>{data.hero.updatedLabel}</time>
            <span aria-hidden="true">·</span>
            <span>{data.hero.readingTimeLabel}</span>
          </div>

          {/* Official 16:9 Editorial Cover Image */}
          <figure className="pt-2">
            <div className="w-full max-w-[896px] aspect-video overflow-hidden rounded-2xl border border-slate-200/90 shadow-sm bg-slate-950">
              <img
                src={data.hero.coverImage.src}
                alt={data.hero.coverImage.alt}
                width={data.hero.coverImage.width}
                height={data.hero.coverImage.height}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </figure>

          <div className="space-y-3 pt-2 text-base text-slate-700 leading-relaxed">
            {data.hero.introParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </header>

        {/* Primary Protagonist Tool: Free GSC Regex Generator */}
        <section id={data.generatorSection.id} className="pt-8 pb-10 scroll-mt-24">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {data.generatorSection.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mb-6 leading-relaxed">
            {data.generatorSection.lead}
          </p>

          <RegexGeneratorTool lang={lang} onSendToTester={handleSendToTester} />

          {/* Quick How-To Strip */}
          <div className="mt-6 rounded-2xl border border-blue-200/80 bg-blue-50/40 p-5 sm:p-6">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              {data.generatorSection.quickStepsTitle}
            </h3>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-700">
              {data.generatorSection.quickSteps.map((step, idx) => (
                <li key={idx} className="p-3.5 rounded-xl bg-white border border-blue-100 leading-relaxed">
                  <span className="font-mono font-bold text-[#1A73E8] mr-1.5">0{idx + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Compact Table of Contents */}
        <nav
          aria-label={data.hero.tocTitle}
          className="my-6 p-6 rounded-2xl bg-slate-50 border border-slate-200/90"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-800 mb-4">
            <ListTree className="w-4 h-4 text-[#1A73E8]" aria-hidden="true" />
            <span>{data.hero.tocTitle}</span>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm">
            {tocItems.map((item, idx) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-flex items-baseline gap-2 text-slate-600 hover:text-[#1A73E8] transition-colors"
                >
                  <span className="font-mono text-xs text-slate-400">
                    {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}.
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Editorial Body */}
        <div className="space-y-2">
          <EditorialSectionBlock section={data.sections.whatIsRegex} lang={lang} />

          <EditorialSectionBlock section={data.sections.howToUse} lang={lang}>
            <GscScreenshotFigure
              src={data.prints.print1.src}
              alt={data.prints.print1.alt}
              caption={data.prints.print1.caption}
              width={data.prints.print1.width}
              height={data.prints.print1.height}
              zoomLabel={data.prints.zoomLabel}
              closeLabel={data.prints.closeLabel}
            />
            <GscScreenshotFigure
              src={data.prints.print2.src}
              alt={data.prints.print2.alt}
              caption={data.prints.print2.caption}
              width={data.prints.print2.width}
              height={data.prints.print2.height}
              zoomLabel={data.prints.zoomLabel}
              closeLabel={data.prints.closeLabel}
            />
          </EditorialSectionBlock>

          <EditorialSectionBlock section={data.sections.re2Engine} lang={lang} />

          <EditorialSectionBlock section={data.sections.asciiUnicodeAccents} lang={lang}>
            <RegexAnatomyDiagram lang={lang} />
            <GscScreenshotFigure
              src={data.prints.print3.src}
              alt={data.prints.print3.alt}
              caption={data.prints.print3.caption}
              width={data.prints.print3.width}
              height={data.prints.print3.height}
              zoomLabel={data.prints.zoomLabel}
              closeLabel={data.prints.closeLabel}
            />
          </EditorialSectionBlock>

          <EditorialSectionBlock section={data.sections.longTailVsLength} lang={lang} />
          <EditorialSectionBlock section={data.sections.commercialOpportunities} lang={lang} />
          <EditorialSectionBlock section={data.sections.contentOpportunities} lang={lang} />
          <EditorialSectionBlock section={data.sections.brandedVsNonBranded} lang={lang} />
          <EditorialSectionBlock section={data.sections.urlAnalysis} lang={lang} />

          {/* Documented Regex Library */}
          <section id={data.sections.librarySection.id} className="scroll-mt-24 pt-12 border-t border-slate-200/80">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              {data.sections.librarySection.heading}
            </h2>
            <p className="text-base sm:text-[17px] text-slate-600 mb-6 leading-relaxed">
              {data.sections.librarySection.lead}
            </p>
            <RegexLibrarySection lang={lang} onLoadInTester={handleSendToTester} />
          </section>

          {/* Interactive RE2 Regex Tester */}
          <section id={data.sections.testerSection.id} className="scroll-mt-24 pt-12 border-t border-slate-200/80">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              {data.sections.testerSection.heading}
            </h2>
            <p className="text-base sm:text-[17px] text-slate-600 mb-6 leading-relaxed">
              {data.sections.testerSection.lead}
            </p>
            <RegexTesterTool
              lang={lang}
              externalPattern={testerExternalPattern}
              externalFilterMode={testerExternalFilter}
              externalSyncKey={testerSyncKey}
            />
          </section>

          <EditorialSectionBlock section={data.sections.postMiningGrowth} lang={lang}>
            <PrioritizationFlowDiagram lang={lang} />
          </EditorialSectionBlock>

          <EditorialSectionBlock section={data.sections.prioritizationMatrix} lang={lang} />

          <EditorialSectionBlock section={data.sections.cannibalizationMapping} lang={lang}>
            <CannibalizationDecisionDiagram lang={lang} />
          </EditorialSectionBlock>

          {/* Organic Potential Calculator */}
          <section id={data.sections.calculatorSection.id} className="scroll-mt-24 pt-12 border-t border-slate-200/80">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              {data.sections.calculatorSection.heading}
            </h2>
            <p className="text-base sm:text-[17px] text-slate-600 mb-6 leading-relaxed">
              {data.sections.calculatorSection.lead}
            </p>
            <OrganicPotentialCalculator lang={lang} />
          </section>

          {/* External Video Facade */}
          <section id={data.sections.videoSection.id} className="scroll-mt-24 pt-12 border-t border-slate-200/80">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              {data.sections.videoSection.heading}
            </h2>
            <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed">
              {data.sections.videoSection.lead}
            </p>
            <YouTubeFacadeEmbed
              lang={lang}
              videoId="39dJubawn0U"
              videoTitle={data.sections.videoSection.videoTitle}
              attributionNote={data.sections.videoSection.attributionNote}
              timestampsHeading={data.sections.videoSection.timestampsHeading}
              timestampsSummaryNote={data.sections.videoSection.timestampsSummaryNote}
              timestamps={data.sections.videoSection.timestamps}
              watchOnYoutubeLabel={data.sections.videoSection.watchOnYoutubeLabel}
              playButtonLabel={data.sections.videoSection.playButtonLabel}
            />
          </section>

          <EditorialSectionBlock section={data.sections.limitationsAndMistakes} lang={lang} />

          {/* FAQ Section */}
          <section id={data.sections.faqSection.id} className="scroll-mt-24 pt-12 border-t border-slate-200/80">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              {data.sections.faqSection.heading}
            </h2>
            <p className="text-base text-slate-600 mb-6 leading-relaxed">
              {data.sections.faqSection.lead}
            </p>
            <dl className="space-y-4">
              {data.sections.faqSection.items.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200/90"
                >
                  <dt className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                    {faq.question}
                  </dt>
                  <dd className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Primary References */}
          <section id={data.sections.referencesSection.id} className="scroll-mt-24 pt-12 border-t border-slate-200/80">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3 flex items-center gap-2.5">
              <BookOpen className="w-6 h-6 text-[#1A73E8]" aria-hidden="true" />
              <span>{data.sections.referencesSection.heading}</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-5 leading-relaxed">
              {data.sections.referencesSection.lead}
            </p>
            <ul className="space-y-3">
              {data.sections.referencesSection.items.map((ref, idx) => (
                <li
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col gap-1"
                >
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-[#1A73E8] hover:underline w-fit"
                  >
                    <span>{ref.title}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <span className="text-xs font-semibold text-slate-500">{ref.source}</span>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ref.note}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Truthful Author Box (Wesley Vieira) */}
        <section
          id="autor-wesley-vieira"
          className="mt-12 p-6 sm:p-8 bg-slate-50 rounded-2xl border border-slate-200/90 flex flex-col sm:flex-row items-center sm:items-start gap-5 scroll-mt-24"
        >
          <img
            src="/images/blog/wesley-vieira-autor.jpg"
            alt={`${data.authorBox.name} — ${data.authorBox.role}`}
            width={96}
            height={96}
            loading="lazy"
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover shrink-0 border-2 border-white shadow-sm"
          />
          <div className="text-center sm:text-left flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {data.authorBox.heading}: {data.authorBox.name}
                </h2>
                <p className="text-xs font-semibold text-[#1A73E8]">{data.authorBox.role}</p>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-3 text-xs pt-1 sm:pt-0">
                <a
                  href="https://www.instagram.com/wesley.google_ads/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1A73E8] hover:underline font-semibold"
                >
                  Instagram
                </a>
                <span className="text-slate-300">·</span>
                <a
                  href="https://www.linkedin.com/in/wesley-vieira-1907572b9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1A73E8] hover:underline font-semibold"
                >
                  LinkedIn
                </a>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{data.authorBox.bio}</p>
          </div>
        </section>

        {/* Discreet Contextual CTA */}
        <section className="mt-10 p-6 sm:p-8 rounded-2xl bg-slate-900 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
              {data.contextualCta.kicker}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold leading-snug">
              {data.contextualCta.heading}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {data.contextualCta.description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to={
                data.contextualCta.secondaryRouteKey === 'usaAgency'
                  ? currentRoutes.usaAgency
                  : currentRoutes.home
              }
              onClick={() =>
                trackAnalyticsEvent('regex_service_cta_click', {
                  page_language: lang,
                  cta_location: 'bottom_contextual_primary',
                  page_path: location.pathname,
                })
              }
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1A73E8] hover:bg-blue-600 text-sm font-bold text-white transition-colors"
            >
              <span>{data.contextualCta.primaryLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to={
                data.contextualCta.secondaryRouteKey === 'usaAgency'
                  ? currentRoutes.home
                  : currentRoutes.localSeo
              }
              onClick={() =>
                trackAnalyticsEvent('regex_service_cta_click', {
                  page_language: lang,
                  cta_location: 'bottom_contextual_secondary',
                  page_path: location.pathname,
                })
              }
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-700 hover:border-slate-500 text-sm font-semibold text-slate-200 hover:text-white transition-colors"
            >
              <span>{data.contextualCta.secondaryLabel}</span>
            </Link>
          </div>
        </section>

        {/* Related Resources */}
        <section className="mt-12 pt-10 border-t border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-6">{data.relatedLinks.heading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {data.relatedLinks.items.map((item) => (
              <div
                key={item.to}
                className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-[#1A73E8]/40 transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                    <Link to={item.to} className="hover:text-[#1A73E8]">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#1A73E8] hover:underline"
                >
                  <span>
                    {lang === 'en' ? 'Read guide' : lang === 'es' ? 'Leer recurso' : 'Acessar guia'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
};
