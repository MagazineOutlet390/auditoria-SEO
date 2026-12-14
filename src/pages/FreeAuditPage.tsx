import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  ChevronRight,
  ExternalLink,
  Info,
  Loader2,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { useLanguage } from '../i18n/LanguageContext';
import { getHreflangs, ROUTES_BY_LANG } from '../i18n/routes';
import { FREE_AUDIT_CONTENT_BY_LANG } from '../i18n/freeAudit';
import { buildFreeAuditJsonLd } from '../lib/seoSchemas';
import { trackAnalyticsEvent } from '../lib/analytics';
import {
  doesCanonicalPointElsewhere,
  getAuditApiConfig,
  getTurnstileConfig,
  runSinglePageAudit,
  validateAuditTargetUrl,
} from '../lib/freeAudit/auditClient';
import { FreeAuditError, FreeAuditResult } from '../lib/freeAudit/types';
import { SEOHead } from '../components/common/SEOHead';
import { TurnstileWidget } from '../components/freeAudit/TurnstileWidget';

const DOMAIN = 'https://auditoriaseo.com.br';

export interface FreeAuditPageProps {
  apiBaseUrlOverride?: string;
  turnstileSiteKeyOverride?: string;
}

function getHttpStatusStyle(status: number | null): string {
  if (status === null) {
    return 'border-slate-200 bg-slate-50 text-slate-700';
  }
  if (status >= 200 && status < 300) {
    return 'border-emerald-200 bg-emerald-50 text-emerald-800';
  }
  if (status >= 300 && status < 400) {
    return 'border-amber-200 bg-amber-50 text-amber-800';
  }
  return 'border-red-200 bg-red-50 text-red-800';
}

export const FreeAuditPage: React.FC<FreeAuditPageProps> = ({
  apiBaseUrlOverride,
  turnstileSiteKeyOverride,
}) => {
  const { lang, currentRoutes, getWhatsAppUrl, t } = useLanguage();
  const location = useLocation();
  const data = FREE_AUDIT_CONTENT_BY_LANG[lang];

  const apiConfig = useMemo(
    () => getAuditApiConfig(apiBaseUrlOverride),
    [apiBaseUrlOverride]
  );

  const turnstileConfig = useMemo(
    () => getTurnstileConfig(turnstileSiteKeyOverride),
    [turnstileSiteKeyOverride]
  );

  const [urlInput, setUrlInput] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileError, setTurnstileError] = useState<string | null>(null);
  const [turnstileResetCount, setTurnstileResetCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<FreeAuditResult | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const formSectionRef = useRef<HTMLElement | null>(null);
  const urlInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setTurnstileToken(null);
    setTurnstileError(null);
  }, [lang]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const canonicalPath = ROUTES_BY_LANG[lang].freeAudit;
  const canonicalUrl = `${DOMAIN}${canonicalPath}`;
  const hreflangs = useMemo(() => getHreflangs(canonicalPath), [canonicalPath]);
  const jsonLd = useMemo(
    () => buildFreeAuditJsonLd(lang, canonicalUrl),
    [lang, canonicalUrl]
  );

  const handleTurnstileTokenChange = (token: string | null) => {
    setTurnstileToken(token);
    if (token) {
      setTurnstileError(null);
    }
  };

  const handleTurnstileWidgetError = () => {
    setTurnstileToken(null);
    setTurnstileError(data.tool.turnstile.widgetError);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError(null);
    setApiError(null);
    setTurnstileError(null);

    if (!apiConfig.isConfigured) {
      setApiError(data.tool.apiErrors.API_NOT_CONFIGURED);
      return;
    }

    const validation = validateAuditTargetUrl(urlInput);
    if (!validation.valid) {
      setValidationError(data.tool.validationErrors[validation.reason]);
      return;
    }

    if (!turnstileConfig.isConfigured) {
      setTurnstileError(data.tool.turnstile.missingKeyNotice);
      return;
    }

    if (!turnstileToken) {
      setTurnstileError(data.tool.turnstile.requiredError);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoading(true);

    trackAnalyticsEvent('free_audit_submit', {
      page_language: data.htmlLang,
      cta_location: 'free_audit_form',
      page_path: location.pathname,
    });

    try {
      const auditResult = await runSinglePageAudit(validation.normalizedUrl, {
        turnstileToken,
        apiBaseUrlOverride,
        signal: controller.signal,
      });
      setResult(auditResult);
    } catch (err) {
      if (err instanceof FreeAuditError) {
        setApiError(data.tool.apiErrors[err.code]);
      } else {
        setApiError(data.tool.apiErrors.NETWORK);
      }
      setResult(null);
    } finally {
      setIsLoading(false);
      setTurnstileToken(null);
      setTurnstileResetCount((prev) => prev + 1);
    }
  };

  const placeholderFieldRows: Array<{ key: string; label: string }> = [
    { key: 'httpStatus', label: data.results.fields.httpStatus },
    { key: 'finalUrl', label: data.results.fields.finalUrl },
    { key: 'redirects', label: data.results.fields.redirects },
    { key: 'title', label: data.results.fields.title },
    { key: 'metaDescription', label: data.results.fields.metaDescription },
    { key: 'canonical', label: data.results.fields.canonical },
    { key: 'metaRobots', label: data.results.fields.metaRobots },
    { key: 'xRobotsTag', label: data.results.fields.xRobotsTag },
    { key: 'h1', label: data.results.fields.h1 },
  ];

  const isFormDisabled = !apiConfig.isConfigured;
  const isTurnstileEnabled = apiConfig.isConfigured && turnstileConfig.isConfigured;
  const isSubmitDisabled =
    isFormDisabled || isLoading || !turnstileConfig.isConfigured || !turnstileToken;

  const handleScrollToForm = () => {
    if (urlInputRef.current && !isFormDisabled) {
      urlInputRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      urlInputRef.current.focus({ preventScroll: true });
      return;
    }
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="bg-white text-slate-900">
      <SEOHead
        title={data.meta.title}
        description={data.meta.description}
        ogTitle={data.meta.ogTitle}
        ogDescription={data.meta.ogDescription}
        canonicalPath={canonicalPath}
        ogType="website"
        ogImage={`${DOMAIN}/og-image.png`}
        ogImageAlt={data.meta.ogImageAlt}
        currentLang={lang}
        htmlLang={data.htmlLang}
        ogLocale={data.ogLocale}
        ogLocaleAlternates={data.ogLocaleAlternates}
        hreflangs={hreflangs}
        jsonLd={jsonLd}
      />

      {/* Dark Navy Hero + Smooth Transition to Elevated Audit Form */}
      <div className="bg-slate-50/80 pb-8 sm:pb-10">
        <header className="relative overflow-hidden bg-[#030D24] text-white">
          {/* Decorative soft blue lighting concentrated on the right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="absolute -top-24 right-[-6%] h-[420px] w-[540px] rounded-full bg-[#1A73E8]/32 blur-[90px]" />
            <div className="absolute -bottom-28 right-[10%] h-[300px] w-[420px] rounded-full bg-[#38BDF8]/22 blur-[85px]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#020A1E]/92 via-[#041333]/70 to-transparent" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10 sm:pt-5 sm:pb-12">
            {/* Compact Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs text-blue-200/75 font-medium mb-4 sm:mb-5"
            >
              <Link to={currentRoutes.home} className="hover:text-white transition-colors">
                {data.meta.breadcrumbHome}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-blue-300/60" aria-hidden="true" />
              <span className="text-blue-200/75">{data.meta.breadcrumbTools}</span>
              <ChevronRight className="w-3.5 h-3.5 text-blue-300/60" aria-hidden="true" />
              <span className="text-white font-semibold" aria-current="page">
                {data.meta.breadcrumbCurrent}
              </span>
            </nav>

            {/* Two-Column Desktop Hero Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              {/* Left Column: H1, Revised Description, and Scroll CTA */}
              <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-[1.12]">
                  {data.hero.h1}
                </h1>

                <p className="text-base sm:text-[17px] text-slate-200 leading-relaxed max-w-xl">
                  {data.hero.subtitle}
                </p>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleScrollToForm}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1A73E8] hover:bg-[#1765CC] text-sm sm:text-base font-semibold text-white shadow-lg shadow-blue-950/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030D24] focus-visible:ring-blue-400"
                  >
                    <span>{data.hero.ctaButtonLabel}</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Decorative Illustrative Panel (hidden on mobile) */}
              <div className="hidden lg:block lg:col-span-5" aria-hidden="true">
                <div className="relative rounded-2xl border border-blue-300/35 bg-gradient-to-br from-[#0A2254]/85 via-[#071940]/90 to-[#04102C]/95 p-5 shadow-[0_0_45px_rgba(26,115,232,0.28)] backdrop-blur-md">
                  <div className="rounded-lg border border-blue-300/30 bg-[#081A42]/80 px-3.5 py-2 mb-4 select-none">
                    <span className="font-mono text-xs tracking-wide text-blue-100/85">
                      https://
                    </span>
                  </div>

                  <div className="divide-y divide-blue-300/15">
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <span className="text-xs font-semibold text-white/95">
                        {data.results.fields.httpStatus}
                      </span>
                      <span className="h-2 w-32 rounded-full bg-blue-200/35" />
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <span className="text-xs font-semibold text-white/95">
                        {data.results.fields.canonical}
                      </span>
                      <span className="h-2 w-32 rounded-full bg-blue-200/35" />
                    </div>
                    <div className="pt-2.5 pb-0.5 flex items-center justify-between gap-4">
                      <span className="text-xs font-semibold text-white/95">
                        {data.results.fields.h1}
                      </span>
                      <span className="h-2 w-32 rounded-full bg-blue-200/35" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Elevated Interactive Audit Tool Panel */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-5 sm:-mt-6 relative z-20">
          <section
            id="free-audit-tool-section"
            ref={formSectionRef}
            aria-labelledby="free-audit-tool-heading"
            className="rounded-2xl border border-slate-200/90 bg-white shadow-lg shadow-slate-900/5 overflow-hidden"
          >
          <div className="px-5 py-4 sm:px-6 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <h2
              id="free-audit-tool-heading"
              className="text-base sm:text-lg font-bold text-slate-900"
            >
              {data.tool.formTitle}
            </h2>
            <span className="text-xs font-medium text-slate-600">
              {data.tool.singlePageRule}
            </span>
          </div>

          <div className="p-5 sm:p-6 space-y-6">
            {/* Preview guard banner when public API endpoint is not yet configured */}
            {!apiConfig.isConfigured && (
              <div
                role="status"
                className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3"
              >
                <AlertCircle
                  className="w-5 h-5 text-amber-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1 text-sm text-amber-950 leading-relaxed">
                  <p className="font-bold">{data.tool.previewDisabledTitle}</p>
                  <p className="text-amber-900">{data.tool.previewDisabledBody}</p>
                </div>
              </div>
            )}

            {/* URL Form + Cloudflare Turnstile */}
            <form onSubmit={handleSubmit} noValidate aria-disabled={isFormDisabled} className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="free-audit-url-input"
                  className="block text-sm font-semibold text-slate-900"
                >
                  {data.tool.urlLabel}
                </label>

                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    ref={urlInputRef}
                    id="free-audit-url-input"
                    name="url"
                    type="url"
                    inputMode="url"
                    autoComplete="url"
                    disabled={isFormDisabled || isLoading}
                    value={urlInput}
                    onChange={(e) => {
                      setUrlInput(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    placeholder={data.tool.urlPlaceholder}
                    aria-describedby={validationError ? "free-audit-url-hint free-audit-error" : "free-audit-url-hint"}
                    aria-invalid={Boolean(validationError)}
                    className="flex-1 min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] focus:border-[#1A73E8] transition-colors disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed"
                  />

                  <button
                    type="submit"
                    disabled={isSubmitDisabled}
                    aria-disabled={isSubmitDisabled}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1A73E8] hover:bg-[#174EA6] text-sm sm:text-base font-semibold text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1A73E8] whitespace-nowrap shrink-0 disabled:bg-slate-300 disabled:text-slate-600 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>{data.tool.analyzingButton}</span>
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4" aria-hidden="true" />
                        <span>{data.tool.submitButton}</span>
                      </>
                    )}
                  </button>
                </div>

                <p id="free-audit-url-hint" className="text-xs text-slate-500 leading-relaxed">
                  {data.tool.urlHint}
                </p>
              </div>

              {/* Cloudflare Turnstile Anti-Bot Verification Block */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
                <p className="text-xs font-semibold text-slate-800">
                  {data.tool.turnstile.label}
                </p>

                {isFormDisabled ? (
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {data.tool.turnstile.disabledPreviewNotice}
                  </p>
                ) : !turnstileConfig.isConfigured ? (
                  <p className="text-xs text-amber-800 leading-relaxed">
                    {data.tool.turnstile.missingKeyNotice}
                  </p>
                ) : (
                  <>
                    <TurnstileWidget
                      siteKey={turnstileConfig.siteKey}
                      action={turnstileConfig.action}
                      language={lang}
                      enabled={isTurnstileEnabled}
                      resetSignal={turnstileResetCount}
                      onTokenChange={handleTurnstileTokenChange}
                      onWidgetError={handleTurnstileWidgetError}
                    />
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {turnstileToken
                        ? data.tool.turnstile.verifiedHint
                        : turnstileResetCount > 0
                        ? data.tool.turnstile.resetNotice
                        : data.tool.turnstile.pendingHint}
                    </p>
                  </>
                )}
              </div>

              {(validationError || turnstileError || apiError) && (
                <div
                  id="free-audit-error"
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 font-medium flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{validationError || turnstileError || apiError}</span>
                </div>
              )}
            </form>

            {/* In-Screen Results Area */}
            <div aria-live="polite" aria-busy={isLoading} className="pt-2">
              {isLoading ? (
                <div className="rounded-xl border border-slate-200 overflow-hidden">
                  <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    {data.tool.loadingLabel}
                  </div>
                  <div className="divide-y divide-slate-200">
                    {placeholderFieldRows.map((row) => (
                      <div
                        key={row.key}
                        className="px-4 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 items-center"
                      >
                        <div className="text-xs sm:text-sm font-semibold text-slate-700">
                          {row.label}
                        </div>
                        <div className="sm:col-span-2">
                          <div className="h-4 w-3/4 max-w-md rounded bg-slate-200 animate-pulse" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : result ? (
                <div className="rounded-xl border border-slate-200 overflow-hidden">
                  <div className="px-4 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      {data.results.heading}
                    </h3>
                    <span className="text-xs font-mono text-slate-600 break-all">
                      {data.results.analyzedLabel}: {result.requestedUrl}
                    </span>
                  </div>

                  {result.hasHtml && result.isHtmlPartial && (
                    <div
                      role="status"
                      data-testid="audit-html-partial"
                      className="px-4 py-3 bg-slate-50/90 border-b border-slate-200 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                    >
                      <Info
                        className="w-4 h-4 text-[#1A73E8] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <p>{data.results.htmlPartialNotice}</p>
                    </div>
                  )}

                  <dl className="divide-y divide-slate-200 bg-white">
                    {/* 1. HTTP Status */}
                    <div className="px-4 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-4 items-baseline">
                      <dt className="text-xs sm:text-sm font-semibold text-slate-600">
                        {data.results.fields.httpStatus}
                      </dt>
                      <dd className="sm:col-span-2 space-y-1.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border font-mono tabular-nums text-xs sm:text-sm font-semibold ${getHttpStatusStyle(
                            result.httpStatus
                          )}`}
                        >
                          {result.httpStatus !== null
                            ? result.httpStatusText
                              ? `${result.httpStatus} ${result.httpStatusText}`
                              : String(result.httpStatus)
                            : data.results.emptyFieldLabel}
                        </span>
                        {result.httpStatus === 200 && (
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {data.results.http200Note}
                          </p>
                        )}
                      </dd>
                    </div>

                    {/* 2. Final URL */}
                    <div className="px-4 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-4 items-baseline">
                      <dt className="text-xs sm:text-sm font-semibold text-slate-600">
                        {data.results.fields.finalUrl}
                      </dt>
                      <dd className="sm:col-span-2 font-mono text-xs sm:text-sm text-slate-900 break-all">
                        {result.finalUrl ?? data.results.emptyFieldLabel}
                      </dd>
                    </div>

                    {/* 3. Redirects */}
                    <div className="px-4 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-4 items-start">
                      <dt className="text-xs sm:text-sm font-semibold text-slate-600">
                        {data.results.fields.redirects}
                      </dt>
                      <dd className="sm:col-span-2 text-xs sm:text-sm text-slate-900 space-y-2">
                        {result.redirectCount === 0 && result.redirects.length === 0 ? (
                          <span className="text-slate-600">
                            {data.results.noRedirectsLabel}
                          </span>
                        ) : (
                          <>
                            <p className="font-mono tabular-nums font-semibold text-slate-800">
                              {result.redirectCount} {data.results.redirectCountLabel}
                            </p>
                            {result.redirects.length > 0 && (
                              <ol className="space-y-1.5 font-mono text-xs text-slate-700">
                                {result.redirects.map((hop, idx) => (
                                  <li
                                    key={`${idx}-${hop.url}`}
                                    className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 break-all"
                                  >
                                    <span className="tabular-nums font-semibold text-slate-500 mr-2">
                                      {idx + 1 < 10 ? `0${idx + 1}` : String(idx + 1)}.
                                    </span>
                                    {hop.status !== null && (
                                      <span className="tabular-nums font-semibold text-slate-900 mr-2">
                                        [{hop.status}]
                                      </span>
                                    )}
                                    <span>{hop.url}</span>
                                  </li>
                                ))}
                              </ol>
                            )}
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {result.finalUrl ? (
                                <>
                                  {data.results.redirectDestinationPrefix}{' '}
                                  <span className="font-mono text-slate-800 break-all">
                                    {result.finalUrl}
                                  </span>
                                  . {data.results.redirectDestinationSuffix}
                                </>
                              ) : (
                                data.results.redirectDestinationFallbackNote
                              )}
                            </p>
                          </>
                        )}
                      </dd>
                    </div>

                    {/* 4. X-Robots-Tag */}
                    <div className="px-4 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-4 items-baseline">
                      <dt className="text-xs sm:text-sm font-semibold text-slate-600">
                        {data.results.fields.xRobotsTag}
                      </dt>
                      <dd className="sm:col-span-2 font-mono text-xs sm:text-sm text-slate-900 break-words">
                        {result.xRobotsTag ?? data.results.emptyFieldLabel}
                      </dd>
                    </div>

                    {result.hasHtml && (
                      <>
                        {/* 5. Title */}
                        <div className="px-4 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-4 items-baseline">
                          <dt className="text-xs sm:text-sm font-semibold text-slate-600">
                            {data.results.fields.title}
                          </dt>
                          <dd className="sm:col-span-2 text-sm text-slate-900 space-y-1.5">
                            {result.title ? (
                              <>
                                <p className="font-medium break-words">{result.title}</p>
                                <p className="text-xs font-mono tabular-nums text-slate-500">
                                  {result.title.length} {data.results.charactersUnit}
                                </p>
                                <p className="text-xs text-slate-600 leading-relaxed">
                                  {data.results.titleMetaGuidance}
                                </p>
                              </>
                            ) : (
                              <span className="text-slate-600">
                                {result.isHtmlPartial
                                  ? data.results.missingInPartialHtmlLabel
                                  : data.results.missingInHtmlLabel}
                              </span>
                            )}
                          </dd>
                        </div>

                        {/* 6. Meta Description */}
                        <div className="px-4 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-4 items-baseline">
                          <dt className="text-xs sm:text-sm font-semibold text-slate-600">
                            {data.results.fields.metaDescription}
                          </dt>
                          <dd className="sm:col-span-2 text-sm text-slate-900 space-y-1.5">
                            {result.metaDescription ? (
                              <>
                                <p className="leading-relaxed break-words">
                                  {result.metaDescription}
                                </p>
                                <p className="text-xs font-mono tabular-nums text-slate-500">
                                  {result.metaDescription.length} {data.results.charactersUnit}
                                </p>
                                <p className="text-xs text-slate-600 leading-relaxed">
                                  {data.results.titleMetaGuidance}
                                </p>
                              </>
                            ) : (
                              <span className="text-slate-600">
                                {result.isHtmlPartial
                                  ? data.results.missingInPartialHtmlLabel
                                  : data.results.missingInHtmlLabel}
                              </span>
                            )}
                          </dd>
                        </div>

                        {/* 7. Canonical */}
                        <div className="px-4 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-4 items-baseline">
                          <dt className="text-xs sm:text-sm font-semibold text-slate-600">
                            {data.results.fields.canonical}
                          </dt>
                          <dd className="sm:col-span-2 text-xs sm:text-sm text-slate-900 space-y-1.5">
                            {result.canonical ? (
                              <>
                                <p className="font-mono break-all">{result.canonical}</p>
                                {doesCanonicalPointElsewhere(
                                  result.canonical,
                                  result.finalUrl ?? result.requestedUrl
                                ) && (
                                  <p className="text-xs text-slate-600 leading-relaxed">
                                    {data.results.canonicalElsewhereNote}
                                  </p>
                                )}
                              </>
                            ) : (
                              <span className="text-slate-600">
                                {result.isHtmlPartial
                                  ? data.results.missingInPartialHtmlLabel
                                  : data.results.missingInHtmlLabel}
                              </span>
                            )}
                          </dd>
                        </div>

                        {/* 8. Meta Robots */}
                        <div className="px-4 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-4 items-baseline">
                          <dt className="text-xs sm:text-sm font-semibold text-slate-600">
                            {data.results.fields.metaRobots}
                          </dt>
                          <dd className="sm:col-span-2 text-xs sm:text-sm text-slate-900 break-words">
                            {result.metaRobots ? (
                              <span className="font-mono">{result.metaRobots}</span>
                            ) : (
                              <span className="text-slate-600">
                                {result.isHtmlPartial
                                  ? data.results.missingInPartialHtmlLabel
                                  : data.results.missingInHtmlLabel}
                              </span>
                            )}
                          </dd>
                        </div>

                        {/* 9. H1 */}
                        <div className="px-4 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-4 items-start">
                          <dt className="text-xs sm:text-sm font-semibold text-slate-600">
                            {data.results.fields.h1}
                          </dt>
                          <dd className="sm:col-span-2 text-sm text-slate-900 space-y-2">
                            {(() => {
                              const reportedCount = result.isHtmlPartial ? null : result.h1Count;
                              const receivedTexts = result.h1;
                              const isPartial =
                                reportedCount !== null && reportedCount > receivedTexts.length;
                              const partialText =
                                reportedCount !== null
                                  ? receivedTexts.length > 0
                                    ? data.results.h1PartialListTemplate
                                        .replace('{shown}', String(receivedTexts.length))
                                        .replace('{total}', String(reportedCount))
                                    : data.results.h1PartialEmptyTemplate.replace(
                                        '{total}',
                                        String(reportedCount)
                                      )
                                  : '';

                              const renderHeadingList = (items: string[]) =>
                                items.length === 1 && reportedCount === 1 ? (
                                  <p className="font-medium break-words">{items[0]}</p>
                                ) : (
                                  <ol className="space-y-1.5 text-sm text-slate-900">
                                    {items.map((headingText, idx) => (
                                      <li
                                        key={`${idx}-${headingText}`}
                                        className="flex items-baseline gap-2 break-words"
                                      >
                                        <span className="font-mono text-xs tabular-nums text-slate-500 shrink-0">
                                          {idx + 1 < 10 ? `0${idx + 1}` : String(idx + 1)}.
                                        </span>
                                        <span className="font-medium break-words">
                                          {headingText}
                                        </span>
                                      </li>
                                    ))}
                                  </ol>
                                );

                              if (reportedCount === null) {
                                return (
                                  <>
                                    <p className="text-xs font-medium text-slate-600">
                                      {data.results.h1CountUnavailableLabel}
                                    </p>
                                    {receivedTexts.length > 0 && renderHeadingList(receivedTexts)}
                                  </>
                                );
                              }

                              if (reportedCount === 0) {
                                return (
                                  <>
                                    <p className="text-slate-600">{data.results.h1NoneLabel}</p>
                                    {receivedTexts.length > 0 && renderHeadingList(receivedTexts)}
                                  </>
                                );
                              }

                              if (reportedCount === 1) {
                                return (
                                  <>
                                    <p className="text-xs font-mono tabular-nums font-semibold text-slate-700">
                                      {data.results.h1SingleLabel}
                                    </p>
                                    {receivedTexts.length > 0 && renderHeadingList(receivedTexts)}
                                    {isPartial && (
                                      <p className="text-xs text-slate-600 leading-relaxed">
                                        {partialText}
                                      </p>
                                    )}
                                  </>
                                );
                              }

                              return (
                                <>
                                  <p className="text-xs font-mono tabular-nums font-semibold text-slate-700">
                                    {reportedCount} {data.results.multipleH1Note}
                                  </p>
                                  {receivedTexts.length > 0 && renderHeadingList(receivedTexts)}
                                  {isPartial && (
                                    <p className="text-xs text-slate-600 leading-relaxed">
                                      {partialText}
                                    </p>
                                  )}
                                  <p className="text-xs text-slate-600 leading-relaxed">
                                    {data.results.multipleH1Guidance}
                                  </p>
                                </>
                              );
                            })()}
                          </dd>
                        </div>
                      </>
                    )}
                  </dl>

                  {!result.hasHtml && (
                    <div
                      role="status"
                      data-testid="audit-html-unavailable"
                      className="px-4 py-4 bg-amber-50/70 border-t border-amber-200 flex items-start gap-3"
                    >
                      <AlertCircle
                        className="w-5 h-5 text-amber-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1 text-xs sm:text-sm text-amber-950 leading-relaxed">
                        <p className="font-bold">{data.results.htmlUnavailableTitle}</p>
                        <p>
                          <span className="font-semibold">
                            {data.results.htmlUnavailableReasonLabel}{' '}
                          </span>
                          <span className="font-mono break-words">
                            {result.isHtmlPartial
                              ? data.results.htmlPartialNotice
                              : result.reason ?? data.results.htmlUnavailableFallbackReason}
                          </span>
                        </p>
                        <p className="text-amber-900">{data.results.htmlUnavailableNote}</p>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 overflow-hidden">
                  <div className="px-4 py-3.5 bg-slate-50 border-b border-slate-200 space-y-1">
                    <h3 className="text-sm font-bold text-slate-900">
                      {data.tool.emptyStateTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {data.tool.emptyStateBody}
                    </p>
                  </div>
                  <div className="divide-y divide-slate-100 bg-white">
                    {placeholderFieldRows.map((row) => (
                      <div
                        key={row.key}
                        className="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 items-baseline"
                      >
                        <span className="text-xs sm:text-sm font-semibold text-slate-700">
                          {row.label}
                        </span>
                        <span className="sm:col-span-2 text-xs font-mono text-slate-400">
                          —
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Professional Audit CTA directly below results area */}
            <div className="rounded-xl border border-slate-200 bg-slate-900 text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
                  {data.results.proAuditCta.eyebrow}
                </p>
                <h3 className="text-lg sm:text-xl font-bold leading-snug">
                  {data.results.proAuditCta.heading}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {data.results.proAuditCta.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {lang === 'pt' ? (
                  <>
                    <a
                      href={getWhatsAppUrl(
                        data.results.proAuditCta.whatsappMessage || t.whatsappMessages.seoServices
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackAnalyticsEvent('free_audit_pro_cta_click', {
                          page_language: data.htmlLang,
                          cta_location: 'below_result_whatsapp_primary',
                          page_path: location.pathname,
                        })
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1A73E8] hover:bg-blue-600 text-sm font-semibold text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:ring-blue-400 whitespace-nowrap"
                    >
                      <span>{data.results.proAuditCta.primaryLinkLabel}</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <Link
                      to={`${currentRoutes.home}#auditorias`}
                      onClick={() =>
                        trackAnalyticsEvent('free_audit_pro_cta_click', {
                          page_language: data.htmlLang,
                          cta_location: 'below_result_plans',
                          page_path: location.pathname,
                        })
                      }
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 hover:border-slate-500 text-sm font-semibold text-slate-200 hover:text-white transition-colors whitespace-nowrap"
                    >
                      <span>{data.results.proAuditCta.secondaryLinkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </>
                ) : lang === 'en' ? (
                  <>
                    {SITE_CONFIG.calendlyUsaUrl ? (
                      <a
                        href={SITE_CONFIG.calendlyUsaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          trackAnalyticsEvent('calendly_click', {
                            page_language: data.htmlLang,
                            cta_location: 'below_result_primary',
                            page_path: location.pathname,
                          });
                          trackAnalyticsEvent('free_audit_pro_cta_click', {
                            page_language: data.htmlLang,
                            cta_location: 'below_result_calendly_primary',
                            page_path: location.pathname,
                          });
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1A73E8] hover:bg-blue-600 text-sm font-semibold text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:ring-blue-400 whitespace-nowrap"
                      >
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        <span>{data.results.proAuditCta.primaryLinkLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        to={`${currentRoutes.usaAgency}#consultation`}
                        onClick={() =>
                          trackAnalyticsEvent('free_audit_pro_cta_click', {
                            page_language: data.htmlLang,
                            cta_location: 'below_result_calendly_fallback',
                            page_path: location.pathname,
                          })
                        }
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1A73E8] hover:bg-blue-600 text-sm font-semibold text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:ring-blue-400 whitespace-nowrap"
                      >
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        <span>{data.results.proAuditCta.primaryLinkLabel}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    )}

                    <Link
                      to={currentRoutes.usaAgency}
                      onClick={() =>
                        trackAnalyticsEvent('free_audit_pro_cta_click', {
                          page_language: data.htmlLang,
                          cta_location: 'below_result_usa_services',
                          page_path: location.pathname,
                        })
                      }
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 hover:border-slate-500 text-sm font-semibold text-slate-200 hover:text-white transition-colors whitespace-nowrap"
                    >
                      <span>{data.results.proAuditCta.secondaryLinkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      to={`${currentRoutes.home}#auditorias`}
                      onClick={() =>
                        trackAnalyticsEvent('free_audit_pro_cta_click', {
                          page_language: data.htmlLang,
                          cta_location: 'below_result_primary',
                          page_path: location.pathname,
                        })
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1A73E8] hover:bg-blue-600 text-sm font-semibold text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:ring-blue-400 whitespace-nowrap"
                    >
                      <span>{data.results.proAuditCta.primaryLinkLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>

                    <a
                      href={getWhatsAppUrl(t.whatsappMessages.seoServices)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackAnalyticsEvent('free_audit_pro_cta_click', {
                          page_language: data.htmlLang,
                          cta_location: 'below_result_whatsapp',
                          page_path: location.pathname,
                        })
                      }
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 hover:border-slate-500 text-sm font-semibold text-slate-200 hover:text-white transition-colors whitespace-nowrap"
                    >
                      <span>{data.results.proAuditCta.secondaryLinkLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
          </section>
        </div>
      </div>

      {/* Main Editorial Content Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">
        {/* Indexable Technical Reference: What We Check */}
        <section aria-labelledby="what-we-check-heading" className="pt-2 space-y-6">
          <div className="space-y-2">
            <h2
              id="what-we-check-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight"
            >
              {data.editorial.whatWeCheckTitle}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
              {data.editorial.whatWeCheckLead}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.editorial.checks.map((item) => (
              <div
                key={item.signal}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-2"
              >
                <h3 className="text-base font-bold text-slate-900">{item.signal}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{item.summary}</p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1 border-t border-slate-100">
                  {item.whyItMatters}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Indexable Scope Comparison: Single-Page Check vs. Specialist Audit */}
        <section
          aria-labelledby="scope-comparison-heading"
          className="pt-8 border-t border-slate-200 space-y-6"
        >
          <div className="space-y-2">
            <h2
              id="scope-comparison-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight"
            >
              {data.editorial.scopeTitle}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
              {data.editorial.scopeLead}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6 space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                {data.editorial.scopeComparison.freeLabel}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {data.editorial.scopeComparison.freeItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-slate-500 shrink-0 mt-2"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#1A73E8] shrink-0" aria-hidden="true" />
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  {data.editorial.scopeComparison.proLabel}
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {data.editorial.scopeComparison.proItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#1A73E8] shrink-0 mt-2"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Indexable FAQ Section */}
        <section
          aria-labelledby="free-audit-faq-heading"
          className="pt-8 border-t border-slate-200 space-y-6"
        >
          <div className="space-y-2">
            <h2
              id="free-audit-faq-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight"
            >
              {data.editorial.faqTitle}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {data.editorial.faqLead}
            </p>
          </div>

          <dl className="space-y-4">
            {data.editorial.faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-5 sm:p-6 rounded-xl bg-slate-50 border border-slate-200/90"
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
          <Link to={currentRoutes.gscRegex} className="inline-block text-[#1A73E8] underline">
            {{ pt: 'Agrupe as consultas desta página com regex no Search Console', en: 'Group this page’s Search Console queries with regex', es: 'Agrupa las consultas de esta página con regex en Search Console' }[lang]}
          </Link>
        </section>
      </div>
    </main>
  );
};
