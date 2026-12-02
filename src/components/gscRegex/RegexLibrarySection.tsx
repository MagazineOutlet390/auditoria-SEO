import React, { useMemo, useState } from 'react';
import type { Language } from '../../i18n/types';
import {
  LIBRARY_CATEGORIES,
  REGEX_LIBRARY_BY_LANG,
  type RegexLibraryCategoryId,
  type RegexLibraryEntry,
} from '../../lib/gscRegex/libraryData';
import { trackAnalyticsEvent } from '../../lib/analytics';
import { Search, Copy, Check, FlaskConical, AlertCircle } from 'lucide-react';

interface RegexLibrarySectionProps {
  lang: Language;
  onLoadInTester: (pattern: string, filterType: 'matches' | 'not_matches') => void;
}

const LABELS: Record<
  Language,
  {
    searchPlaceholder: string;
    filterLabel: string;
    objective: string;
    explanation: string;
    example: string;
    limitations: string;
    copy: string;
    copied: string;
    loadTester: string;
    matchesLabel: string;
    notMatchesLabel: string;
    queryScope: string;
    pageScope: string;
    emptyResult: string;
  }
> = {
  pt: {
    searchPlaceholder: 'Buscar expressão por palavra-chave, objetivo ou sintaxe...',
    filterLabel: 'Filtrar categoria:',
    objective: 'Objetivo',
    explanation: 'Explicação técnica',
    example: 'Exemplo de consulta/URL',
    limitations: 'Limitações documentadas',
    copy: 'Copiar',
    copied: 'Copiado!',
    loadTester: 'Carregar no testador',
    matchesLabel: 'Corresponde à regex',
    notMatchesLabel: 'Não corresponde à regex',
    queryScope: 'Consulta',
    pageScope: 'Página',
    emptyResult: 'Nenhuma expressão encontrada para essa busca.',
  },
  en: {
    searchPlaceholder: 'Search patterns by keyword, goal, or syntax...',
    filterLabel: 'Category filter:',
    objective: 'Objective',
    explanation: 'Technical explanation',
    example: 'Example match',
    limitations: 'Documented limitations',
    copy: 'Copy',
    copied: 'Copied!',
    loadTester: 'Load in tester',
    matchesLabel: 'Matches regex',
    notMatchesLabel: "Doesn't match regex",
    queryScope: 'Query',
    pageScope: 'Page',
    emptyResult: 'No regex patterns matched your current filter.',
  },
  es: {
    searchPlaceholder: 'Buscar expresión por palabra clave, objetivo o sintaxis...',
    filterLabel: 'Filtrar categoría:',
    objective: 'Objetivo',
    explanation: 'Explicación técnica',
    example: 'Ejemplo de coincidencia',
    limitations: 'Limitaciones documentadas',
    copy: 'Copiar',
    copied: '¡Copiado!',
    loadTester: 'Cargar en el probador',
    matchesLabel: 'Coincide con la regex',
    notMatchesLabel: 'No coincide con la regex',
    queryScope: 'Consulta',
    pageScope: 'Página',
    emptyResult: 'No se encontraron expresiones para esa búsqueda.',
  },
};

export const RegexLibrarySection: React.FC<RegexLibrarySectionProps> = ({
  lang,
  onLoadInTester,
}) => {
  const copy = LABELS[lang];
  const categories = LIBRARY_CATEGORIES[lang];
  const entries = REGEX_LIBRARY_BY_LANG[lang];

  const [selectedCategory, setSelectedCategory] = useState<RegexLibraryCategoryId>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredEntries = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return entries.filter((entry) => {
      if (selectedCategory !== 'all' && entry.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.code.toLowerCase().includes(q) ||
        entry.objective.toLowerCase().includes(q) ||
        entry.explanation.toLowerCase().includes(q)
      );
    });
  }, [entries, selectedCategory, searchTerm]);

  const handleCopy = async (entry: RegexLibraryEntry) => {
    try {
      await navigator.clipboard.writeText(entry.code);
      setCopiedId(entry.id);
      trackAnalyticsEvent('regex_copy', {
        page_language: lang,
        category: entry.category,
        cta_location: 'regex_library',
      });
      setTimeout(() => setCopiedId((prev) => (prev === entry.id ? null : prev)), 2000);
    } catch {
      // Non-blocking fallback
    }
  };

  const handleSelectTester = (entry: RegexLibraryEntry) => {
    trackAnalyticsEvent('regex_library_select', {
      page_language: lang,
      category: entry.category,
      action_type: 'load_in_tester',
    });
    onLoadInTester(entry.code, entry.recommendedFilter);
  };

  return (
    <div className="space-y-6">
      {/* Search + Category Controls */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
        <div className="relative">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={copy.searchPlaceholder}
            aria-label={copy.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={copy.filterLabel}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedCategory === cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                trackAnalyticsEvent('regex_library_select', {
                  page_language: lang,
                  category: cat.id,
                  action_type: 'category_filter',
                });
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-[#1A73E8]/50 hover:text-[#1A73E8]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results list */}
      {filteredEntries.length === 0 ? (
        <div className="p-8 rounded-2xl border border-slate-200 bg-white text-center text-sm text-slate-500">
          {copy.emptyResult}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredEntries.map((entry) => {
            const catLabel = categories.find((c) => c.id === entry.category)?.label || entry.category;
            const filterLabel =
              entry.recommendedFilter === 'not_matches' ? copy.notMatchesLabel : copy.matchesLabel;
            const scopeLabel = entry.recommendedScope === 'page' ? copy.pageScope : copy.queryScope;
            const isCopied = copiedId === entry.id;

            return (
              <article
                key={entry.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  {/* Unboxed metadata header */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                    <span className="font-bold text-[#1A73E8]">{catLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {scopeLabel}: <strong className="text-slate-700">{filterLabel}</strong>
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    {entry.name}
                  </h3>

                  <pre className="p-3 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs sm:text-sm overflow-x-auto select-all border border-slate-800">
                    <code>{entry.code}</code>
                  </pre>

                  <dl className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <div>
                      <dt className="font-bold text-slate-900 inline">{copy.objective}: </dt>
                      <dd className="inline">{entry.objective}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-slate-900 inline">{copy.explanation}: </dt>
                      <dd className="inline">{entry.explanation}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-slate-900 inline">{copy.example}: </dt>
                      <dd className="inline font-mono text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded">
                        {entry.example}
                      </dd>
                    </div>
                    <div className="pt-1 flex items-start gap-1.5 text-xs text-slate-600">
                      <AlertCircle
                        className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-semibold text-slate-800 inline">{copy.limitations}: </dt>
                        <dd className="inline">{entry.limitations}</dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectTester(entry)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-[#1A73E8]/50 hover:text-[#1A73E8] text-xs font-semibold text-slate-700 transition-colors"
                  >
                    <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.loadTester}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(entry)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1A73E8] hover:bg-[#174EA6] text-xs font-semibold text-white transition-colors"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.copy}</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
