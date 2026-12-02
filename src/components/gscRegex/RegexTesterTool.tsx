import React, { useEffect, useState } from 'react';
import type { Language } from '../../i18n/types';
import { executeRe2Test } from '../../lib/gscRegex/re2Engine';
import { trackAnalyticsEvent } from '../../lib/analytics';
import {
  Play,
  Copy,
  Check,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

interface RegexTesterToolProps {
  lang: Language;
  externalPattern?: string;
  externalFilterMode?: 'matches' | 'not_matches';
  externalSyncKey?: number;
}

const SAMPLE_QUERIES: Record<Language, string> = {
  pt: `como fazer auditoria seo
como melhorar posição orgânica
agência de seo técnico
consultoria seo para empresas
seo local
contratar auditoria seo 360
o que é canibalização de palavras-chave
auditoria seo campinas`,
  en: `how to audit technical seo issues
best google search console regex filters
hire technical seo consultant usa
what is keyword cannibalization in seo
seo audit
enterprise b2b technical seo agency
how to fix index coverage errors`,
  es: `cómo usar regex en google search console
cómo mejorar el posicionamiento orgánico
contratar agencia seo técnica
consultoría seo para empresas
auditoría seo
qué es la canibalización de palabras clave
errores de indexación en search console`,
};

const COPY_UI: Record<
  Language,
  {
    header: string;
    engineNote: string;
    patternLabel: string;
    patternPlaceholder: string;
    queriesLabel: string;
    queriesPlaceholder: string;
    filterModeLabel: string;
    matchesOption: string;
    notMatchesOption: string;
    caseInsensitiveLabel: string;
    runBtn: string;
    clearBtn: string;
    loadSampleBtn: string;
    totalLabel: string;
    matchedLabel: string;
    unmatchedLabel: string;
    rateLabel: string;
    matchedHeading: string;
    unmatchedHeading: string;
    copyMatchedBtn: string;
    copiedLabel: string;
    emptyMatched: string;
    emptyUnmatched: string;
    privacyFooter: string;
  }
> = {
  pt: {
    header: 'Testador RE2 compatível com Google Search Console',
    engineNote: 'Correspondência parcial por padrão (exceto quando ancorada com ^ ou $)',
    patternLabel: 'Expressão Regular (RE2)',
    patternPlaceholder: '^\\S+(?:\\s+\\S+){3,}$',
    queriesLabel: 'Lista de consultas ou URLs (uma por linha)',
    queriesPlaceholder: 'Cole suas consultas exportadas do Google Search Console...',
    filterModeLabel: 'Comportamento do filtro no GSC',
    matchesOption: 'Corresponde à regex',
    notMatchesOption: 'Não corresponde à regex',
    caseInsensitiveLabel: 'Ignorar maiúsculas e minúsculas (padrão do GSC; use (?-i) na expressão para diferenciar)',
    runBtn: 'Executar Teste RE2',
    clearBtn: 'Limpar tudo',
    loadSampleBtn: 'Carregar exemplo',
    totalLabel: 'Total analisado',
    matchedLabel: 'Correspondências',
    unmatchedLabel: 'Não correspondentes',
    rateLabel: 'Taxa de correspondência',
    matchedHeading: 'Consultas correspondentes',
    unmatchedHeading: 'Consultas não correspondentes',
    copyMatchedBtn: 'Copiar correspondências',
    copiedLabel: 'Copiado!',
    emptyMatched: 'Nenhuma linha correspondeu ao filtro aplicado.',
    emptyUnmatched: 'Todas as linhas testadas corresponderam ao filtro.',
    privacyFooter:
      'Execução 100% local via biblioteca re2js no navegador. Consultas e expressões nunca são enviadas nem gravadas em analytics.',
  },
  en: {
    header: 'Google Search Console RE2 Regex Tester',
    engineNote: 'Partial substring matching by default (unless anchored with ^ or $)',
    patternLabel: 'Regular Expression (RE2)',
    patternPlaceholder: '^\\S+(?:\\s+\\S+){3,}$',
    queriesLabel: 'Search queries or URLs (one per line)',
    queriesPlaceholder: 'Paste your exported Google Search Console queries here...',
    filterModeLabel: 'GSC filter mode',
    matchesOption: 'Matches regex',
    notMatchesOption: "Doesn't match regex",
    caseInsensitiveLabel: 'Case-insensitive matching (GSC default; prepend (?-i) inside the pattern for case-sensitive)',
    runBtn: 'Run RE2 Test',
    clearBtn: 'Clear all',
    loadSampleBtn: 'Load sample list',
    totalLabel: 'Total queries',
    matchedLabel: 'Matched',
    unmatchedLabel: 'Unmatched',
    rateLabel: 'Match rate',
    matchedHeading: 'Matched queries',
    unmatchedHeading: 'Unmatched queries',
    copyMatchedBtn: 'Copy matched',
    copiedLabel: 'Copied!',
    emptyMatched: 'No lines matched the active filter.',
    emptyUnmatched: 'Every tested line matched the active filter.',
    privacyFooter:
      'Runs 100% locally in your browser via re2js. User queries and patterns are never sent to external servers or analytics.',
  },
  es: {
    header: 'Probador RE2 compatible con Google Search Console',
    engineNote: 'Coincidencia parcial por defecto (salvo al usar anclas ^ o $)',
    patternLabel: 'Expresión Regular (RE2)',
    patternPlaceholder: '^\\S+(?:\\s+\\S+){3,}$',
    queriesLabel: 'Lista de consultas o URLs (una por línea)',
    queriesPlaceholder: 'Pega tus consultas exportadas desde Google Search Console...',
    filterModeLabel: 'Modo de filtro en GSC',
    matchesOption: 'Coincide con la regex',
    notMatchesOption: 'No coincide con la regex',
    caseInsensitiveLabel: 'Ignorar mayúsculas y minúsculas (estándar en GSC; usa (?-i) para distinguirlas)',
    runBtn: 'Ejecutar Prueba RE2',
    clearBtn: 'Limpiar todo',
    loadSampleBtn: 'Cargar ejemplo',
    totalLabel: 'Total analizado',
    matchedLabel: 'Coincidentes',
    unmatchedLabel: 'No coincidentes',
    rateLabel: 'Porcentaje de coincidencia',
    matchedHeading: 'Consultas coincidentes',
    unmatchedHeading: 'Consultas no coincidentes',
    copyMatchedBtn: 'Copiar coincidencias',
    copiedLabel: '¡Copiado!',
    emptyMatched: 'Ninguna línea coincidió con el filtro activo.',
    emptyUnmatched: 'Todas las líneas probadas coincidieron con el filtro.',
    privacyFooter:
      'Ejecución 100% local en tu navegador mediante re2js. Tus consultas nunca se envían a servidores externos ni a herramientas de analítica.',
  },
};

export const RegexTesterTool: React.FC<RegexTesterToolProps> = ({
  lang,
  externalPattern,
  externalFilterMode,
  externalSyncKey,
}) => {
  const copy = COPY_UI[lang];
  const [pattern, setPattern] = useState<string>('^\\S+(?:\\s+\\S+){3,}$');
  const [queriesText, setQueriesText] = useState<string>(SAMPLE_QUERIES[lang]);
  const [filterMode, setFilterMode] = useState<'matches' | 'not_matches'>('matches');
  const [caseInsensitive, setCaseInsensitive] = useState<boolean>(true);
  const [copiedResults, setCopiedResults] = useState(false);

  // Sync language sample if user did not clear it
  useEffect(() => {
    setQueriesText(SAMPLE_QUERIES[lang]);
  }, [lang]);

  // Accept incoming expression from Generator or Library
  useEffect(() => {
    if (externalPattern !== undefined && externalSyncKey) {
      setPattern(externalPattern);
      if (externalFilterMode) {
        setFilterMode(externalFilterMode);
      }
    }
  }, [externalPattern, externalFilterMode, externalSyncKey]);

  const result = executeRe2Test(pattern, queriesText, {
    caseInsensitive,
    invertMatch: filterMode === 'not_matches',
    lang,
  });

  const handleExplicitTestClick = () => {
    trackAnalyticsEvent('regex_test_execute', {
      page_language: lang,
      action_type: filterMode,
    });
  };

  const handleCopyMatched = async () => {
    if (result.matchedQueries.length === 0) return;
    try {
      await navigator.clipboard.writeText(result.matchedQueries.join('\n'));
      setCopiedResults(true);
      trackAnalyticsEvent('regex_copy', {
        page_language: lang,
        cta_location: 'regex_tester_results',
      });
      setTimeout(() => setCopiedResults(false), 2000);
    } catch {
      // Non-blocking fallback
    }
  };

  return (
    <div
      id="regex-tester"
      className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden scroll-mt-24"
    >
      <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-slate-900">{copy.header}</h3>
        <span className="text-xs text-slate-500">{copy.engineNote}</span>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {/* Pattern + Mode */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <label
              htmlFor="tester-regex-input"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
            >
              {copy.patternLabel}
            </label>
            <input
              id="tester-regex-input"
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder={copy.patternPlaceholder}
              className="w-full rounded-xl border border-slate-300 bg-slate-950 text-emerald-400 px-3.5 py-2.5 text-sm font-mono focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
            />
          </div>

          <div>
            <label
              htmlFor="tester-filter-mode"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
            >
              {copy.filterModeLabel}
            </label>
            <select
              id="tester-filter-mode"
              value={filterMode}
              onChange={(e) => setFilterMode(e.target.value as 'matches' | 'not_matches')}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
            >
              <option value="matches">{copy.matchesOption}</option>
              <option value="not_matches">{copy.notMatchesOption}</option>
            </select>
          </div>
        </div>

        <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-slate-700 select-none">
          <input
            type="checkbox"
            checked={caseInsensitive}
            onChange={(e) => setCaseInsensitive(e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 text-[#1A73E8] focus:ring-[#1A73E8]"
          />
          <span className="font-medium">{copy.caseInsensitiveLabel}</span>
        </label>

        {/* Validation Error Alert */}
        {!result.validation.isValid && result.validation.localizedMessage && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-4 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800"
          >
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{result.validation.localizedMessage}</span>
          </div>
        )}

        {/* Multiline Queries Textarea */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <label
              htmlFor="tester-queries-textarea"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600"
            >
              {copy.queriesLabel}
            </label>
            <div className="flex items-center gap-3 text-xs">
              <button
                type="button"
                onClick={() => setQueriesText(SAMPLE_QUERIES[lang])}
                className="font-semibold text-[#1A73E8] hover:underline"
              >
                {copy.loadSampleBtn}
              </button>
              <button
                type="button"
                onClick={() => setQueriesText('')}
                className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-rose-600"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.clearBtn}</span>
              </button>
            </div>
          </div>
          <textarea
            id="tester-queries-textarea"
            rows={7}
            value={queriesText}
            onChange={(e) => setQueriesText(e.target.value)}
            placeholder={copy.queriesPlaceholder}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-mono text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
          />
        </div>

        {/* Action Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleExplicitTestClick}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1A73E8] hover:bg-[#174EA6] text-xs font-bold text-white transition-colors"
          >
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.runBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyMatched}
            disabled={result.matchedQueries.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:border-[#1A73E8]/50 text-xs font-semibold text-slate-700 disabled:opacity-40 transition-colors"
          >
            {copiedResults ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                <span className="text-emerald-700">{copy.copiedLabel}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.copyMatchedBtn}</span>
              </>
            )}
          </button>
        </div>

        {/* Summary Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="block text-xs text-slate-500 mb-1">{copy.totalLabel}</span>
            <span className="text-xl font-extrabold font-mono tabular-nums text-slate-900">
              {result.totalQueries}
            </span>
          </div>
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
            <span className="block text-xs text-emerald-800 mb-1">{copy.matchedLabel}</span>
            <span className="text-xl font-extrabold font-mono tabular-nums text-emerald-700">
              {result.matchCount}
            </span>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="block text-xs text-slate-500 mb-1">{copy.unmatchedLabel}</span>
            <span className="text-xl font-extrabold font-mono tabular-nums text-slate-700">
              {result.unmatchedCount}
            </span>
          </div>
          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80">
            <span className="block text-xs text-blue-800 mb-1">{copy.rateLabel}</span>
            <span className="text-xl font-extrabold font-mono tabular-nums text-[#1A73E8]">
              {result.matchPercentage.toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Matched & Unmatched Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/30 p-4 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              <span>
                {copy.matchedHeading} ({result.matchCount})
              </span>
            </h4>
            {result.matchedQueries.length === 0 ? (
              <p className="text-xs text-slate-500 py-2">{copy.emptyMatched}</p>
            ) : (
              <ul className="space-y-1.5 max-h-64 overflow-y-auto pr-1 text-xs sm:text-sm font-mono text-slate-800">
                {result.matchedQueries.map((q, i) => (
                  <li key={`${q}-${i}`} className="px-2.5 py-1.5 rounded bg-white border border-emerald-200/70">
                    {q}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <XCircle className="w-4 h-4 text-slate-400" aria-hidden="true" />
              <span>
                {copy.unmatchedHeading} ({result.unmatchedCount})
              </span>
            </h4>
            {result.unmatchedQueries.length === 0 ? (
              <p className="text-xs text-slate-500 py-2">{copy.emptyUnmatched}</p>
            ) : (
              <ul className="space-y-1.5 max-h-64 overflow-y-auto pr-1 text-xs sm:text-sm font-mono text-slate-600">
                {result.unmatchedQueries.map((q, i) => (
                  <li key={`${q}-${i}`} className="px-2.5 py-1.5 rounded bg-white border border-slate-200/80">
                    {q}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <p className="text-xs text-slate-500">{copy.privacyFooter}</p>
      </div>
    </div>
  );
};
