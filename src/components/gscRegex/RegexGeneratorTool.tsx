import React, { useMemo, useState } from 'react';
import type { Language } from '../../i18n/types';
import {
  generateGscRegex,
  type GscRegexGoalId,
  type GeneratorParams,
  type GeneratorCaseMode,
} from '../../lib/gscRegex/generator';
import { trackAnalyticsEvent } from '../../lib/analytics';
import {
  Copy,
  Check,
  RotateCcw,
  FlaskConical,
  AlertTriangle,
  Sliders,
  Info,
} from 'lucide-react';

interface RegexGeneratorToolProps {
  lang: Language;
  onSendToTester: (pattern: string, preferredFilter?: 'matches' | 'not_matches') => void;
}

interface GoalOption {
  id: GscRegexGoalId;
  group: 'length' | 'terms' | 'intent' | 'urls';
  label: Record<Language, string>;
}

const GOAL_OPTIONS: GoalOption[] = [
  {
    id: 'minWords',
    group: 'length',
    label: {
      pt: 'Quantidade mínima de palavras',
      en: 'Minimum word count',
      es: 'Cantidad mínima de palabras',
    },
  },
  {
    id: 'maxWords',
    group: 'length',
    label: {
      pt: 'Quantidade máxima de palavras',
      en: 'Maximum word count',
      es: 'Cantidad máxima de palabras',
    },
  },
  {
    id: 'exactWords',
    group: 'length',
    label: {
      pt: 'Quantidade exata de palavras',
      en: 'Exact word count',
      es: 'Cantidad exacta de palabras',
    },
  },
  {
    id: 'wordRange',
    group: 'length',
    label: {
      pt: 'Intervalo de quantidade de palavras',
      en: 'Word count range',
      es: 'Rango de cantidad de palabras',
    },
  },
  {
    id: 'startsWith',
    group: 'terms',
    label: {
      pt: 'Consultas que começam com termo',
      en: 'Queries starting with term',
      es: 'Consultas que comienzan con término',
    },
  },
  {
    id: 'endsWith',
    group: 'terms',
    label: {
      pt: 'Consultas que terminam com termo',
      en: 'Queries ending with term',
      es: 'Consultas que terminan con término',
    },
  },
  {
    id: 'contains',
    group: 'terms',
    label: {
      pt: 'Consultas que contêm termo',
      en: 'Queries containing term',
      es: 'Consultas que contienen término',
    },
  },
  {
    id: 'exactMatch',
    group: 'terms',
    label: {
      pt: 'Correspondência exata',
      en: 'Exact query match',
      es: 'Coincidencia exacta',
    },
  },
  {
    id: 'multipleTerms',
    group: 'terms',
    label: {
      pt: 'Correspondência de múltiplos termos (AND)',
      en: 'Multiple required terms (AND)',
      es: 'Múltiples términos obligatorios (AND)',
    },
  },
  {
    id: 'orOperator',
    group: 'terms',
    label: {
      pt: 'Operador OR (qualquer termo)',
      en: 'OR operator (any term)',
      es: 'Operador OR (cualquier término)',
    },
  },
  {
    id: 'questions',
    group: 'intent',
    label: {
      pt: 'Consultas interrogativas (perguntas)',
      en: 'Interrogative queries (questions)',
      es: 'Consultas interrogativas (preguntas)',
    },
  },
  {
    id: 'commercialIntent',
    group: 'intent',
    label: {
      pt: 'Intenção comercial',
      en: 'Commercial intent',
      es: 'Intención comercial',
    },
  },
  {
    id: 'informationalIntent',
    group: 'intent',
    label: {
      pt: 'Intenção informacional',
      en: 'Informational intent',
      es: 'Intención informacional',
    },
  },
  {
    id: 'localIntent',
    group: 'intent',
    label: {
      pt: 'Intenção local / geográfica',
      en: 'Local / geographic intent',
      es: 'Intención local / geográfica',
    },
  },
  {
    id: 'branded',
    group: 'intent',
    label: {
      pt: 'Consultas de marca (Branded)',
      en: 'Branded queries',
      es: 'Consultas de marca (Branded)',
    },
  },
  {
    id: 'nonBranded',
    group: 'intent',
    label: {
      pt: 'Consultas sem marca (Non-Branded)',
      en: 'Non-branded queries',
      es: 'Consultas sin marca (Non-Branded)',
    },
  },
  {
    id: 'urlFilter',
    group: 'urls',
    label: {
      pt: 'Filtragem de URLs / parâmetros',
      en: 'URL / parameter filtering',
      es: 'Filtrado de URLs / parámetros',
    },
  },
  {
    id: 'directoryFilter',
    group: 'urls',
    label: {
      pt: 'Filtragem de diretórios / pastas',
      en: 'Directory / subfolder filtering',
      es: 'Filtrado de directorios / carpetas',
    },
  },
  {
    id: 'custom',
    group: 'urls',
    label: {
      pt: 'Padrão personalizado (validação RE2)',
      en: 'Custom pattern (RE2 validation)',
      es: 'Patrón personalizado (validación RE2)',
    },
  },
];

const UI_COPY: Record<
  Language,
  {
    badge: string;
    goalLabel: string;
    patternLangLabel: string;
    minWordsLabel: string;
    maxWordsLabel: string;
    exactWordsLabel: string;
    keywordLabel: string;
    keywordPlaceholder: string;
    multiTermsLabel: string;
    multiTermsPlaceholder: string;
    brandTermsLabel: string;
    brandPlaceholder: string;
    localCityLabel: string;
    localCityPlaceholder: string;
    directoryLabel: string;
    directoryPlaceholder: string;
    customLabel: string;
    customPlaceholder: string;
    caseModeLabel: string;
    caseModeHint: string;
    caseModeOptions: Record<GeneratorCaseMode, string>;
    outputLabel: string;
    gscPathLabel: string;
    charCountSuffix: string;
    copyBtn: string;
    copiedBtn: string;
    resetBtn: string;
    testBtn: string;
    explanationHeading: string;
    samplesHeading: string;
    privacyNote: string;
  }
> = {
  pt: {
    badge: 'Execução local · Compatível com Google RE2 · Sem cadastro',
    goalLabel: 'Objetivo da filtragem no Search Console',
    patternLangLabel: 'Idioma dos termos semânticos',
    minWordsLabel: 'Mínimo de palavras',
    maxWordsLabel: 'Máximo de palavras',
    exactWordsLabel: 'Número exato de palavras',
    keywordLabel: 'Termo ou frase (escape automático)',
    keywordPlaceholder: 'Ex.: auditoria seo',
    multiTermsLabel: 'Termos separados por vírgula ou quebra de linha',
    multiTermsPlaceholder: 'seo técnico, search console, regex',
    brandTermsLabel: 'Variações da sua marca (separadas por vírgula)',
    brandPlaceholder: 'auditoria seo, auditoriaseo',
    localCityLabel: 'Cidades ou regiões adicionais (opcional)',
    localCityPlaceholder: 'campinas, sorocaba, santos',
    directoryLabel: 'Diretório ou fragmento de URL',
    directoryPlaceholder: '/blog/',
    customLabel: 'Expressão regular personalizada (RE2)',
    customPlaceholder: '^\\S+(?:\\s+\\S+){3,}$',
    caseModeLabel: 'Sensibilidade a maiúsculas e minúsculas (RE2)',
    caseModeHint: 'No Google Search Console, o filtro Regex já ignora maiúsculas e minúsculas por padrão. Use (?-i) apenas se precisar diferenciá-las em URLs.',
    caseModeOptions: {
      default: 'Padrão do GSC — ignora maiúsculas/minúsculas (sem prefixo)',
      sensitive: 'Diferenciar maiúsculas e minúsculas — prefixar (?-i)',
      insensitive_explicit: 'Forçar (?i) explícito no início da expressão',
    },
    outputLabel: 'Expressão gerada (pronta para colar no GSC)',
    gscPathLabel: 'Onde aplicar no Search Console:',
    charCountSuffix: 'caracteres (limite GSC: 4.096)',
    copyBtn: 'Copiar Regex',
    copiedBtn: 'Copiado!',
    resetBtn: 'Redefinir',
    testBtn: 'Abrir no Testador RE2',
    explanationHeading: 'Explicação técnica',
    samplesHeading: 'Exemplos de correspondência esperada',
    privacyNote: 'Processamento 100% local no navegador. Nenhum termo ou consulta é enviado a servidores externos.',
  },
  en: {
    badge: 'Client-side RE2 · Zero signup · Instant copy',
    goalLabel: 'Search Console Filtering Goal',
    patternLangLabel: 'Semantic keyword language',
    minWordsLabel: 'Minimum words',
    maxWordsLabel: 'Maximum words',
    exactWordsLabel: 'Exact word count',
    keywordLabel: 'Keyword or phrase (auto-escaped)',
    keywordPlaceholder: 'e.g., technical seo audit',
    multiTermsLabel: 'Terms separated by comma or new line',
    multiTermsPlaceholder: 'technical seo, search console, regex',
    brandTermsLabel: 'Brand variations (comma-separated)',
    brandPlaceholder: 'auditoria seo, auditoriaseo',
    localCityLabel: 'Additional cities or states (optional)',
    localCityPlaceholder: 'austin, miami, dallas',
    directoryLabel: 'Directory path or URL fragment',
    directoryPlaceholder: '/blog/',
    customLabel: 'Custom regular expression (RE2)',
    customPlaceholder: '^\\S+(?:\\s+\\S+){3,}$',
    caseModeLabel: 'Case sensitivity behavior (RE2)',
    caseModeHint: 'Google Search Console ignores case by default for both Queries and Pages. Use (?-i) only when auditing exact URL letter casing.',
    caseModeOptions: {
      default: 'GSC Default — case-insensitive (no prefix needed)',
      sensitive: 'Case-sensitive — prepend (?-i) to distinguish case',
      insensitive_explicit: 'Explicit (?i) prefix (portable across tools)',
    },
    outputLabel: 'Generated Regex (ready for Search Console)',
    gscPathLabel: 'Recommended GSC filter:',
    charCountSuffix: 'chars (GSC limit: 4,096)',
    copyBtn: 'Copy Regex',
    copiedBtn: 'Copied!',
    resetBtn: 'Reset',
    testBtn: 'Load in RE2 Tester',
    explanationHeading: 'Technical breakdown',
    samplesHeading: 'Expected matching queries',
    privacyNote: '100% browser-local execution. No terms or queries are transmitted or logged externally.',
  },
  es: {
    badge: 'Ejecución local · Motor Google RE2 · Sin registro',
    goalLabel: 'Objetivo del filtro en Search Console',
    patternLangLabel: 'Idioma de términos semánticos',
    minWordsLabel: 'Mínimo de palabras',
    maxWordsLabel: 'Máximo de palabras',
    exactWordsLabel: 'Número exacto de palabras',
    keywordLabel: 'Término o frase (escape automático)',
    keywordPlaceholder: 'Ej.: auditoría seo',
    multiTermsLabel: 'Términos separados por coma o salto de línea',
    multiTermsPlaceholder: 'seo técnico, search console, regex',
    brandTermsLabel: 'Variantes de tu marca (separadas por coma)',
    brandPlaceholder: 'auditoria seo, auditoriaseo',
    localCityLabel: 'Ciudades o regiones adicionales (opcional)',
    localCityPlaceholder: 'madrid, barcelona, valencia',
    directoryLabel: 'Directorio o fragmento de URL',
    directoryPlaceholder: '/es/blog/',
    customLabel: 'Expresión regular personalizada (RE2)',
    customPlaceholder: '^\\S+(?:\\s+\\S+){3,}$',
    caseModeLabel: 'Sensibilidad a mayúsculas y minúsculas (RE2)',
    caseModeHint: 'Por defecto, Google Search Console no distingue mayúsculas ni minúsculas. Usa (?-i) solo si necesitas distinguirlas en URLs.',
    caseModeOptions: {
      default: 'Estándar de GSC — ignora mayúsculas/minúsculas (sin prefijo)',
      sensitive: 'Distinguir mayúsculas y minúsculas — prefijo (?-i)',
      insensitive_explicit: 'Prefijo (?i) explícito al inicio del patrón',
    },
    outputLabel: 'Expresión generada (lista para GSC)',
    gscPathLabel: 'Filtro recomendado en GSC:',
    charCountSuffix: 'caracteres (límite GSC: 4.096)',
    copyBtn: 'Copiar Regex',
    copiedBtn: '¡Copiado!',
    resetBtn: 'Restablecer',
    testBtn: 'Probar en Validador RE2',
    explanationHeading: 'Explicación técnica',
    samplesHeading: 'Ejemplos de consultas coincidentes',
    privacyNote: 'Procesamiento 100% local en tu navegador. Ninguna consulta se envía fuera de tu equipo.',
  },
};

export const RegexGeneratorTool: React.FC<RegexGeneratorToolProps> = ({
  lang,
  onSendToTester,
}) => {
  const copy = UI_COPY[lang];
  const [params, setParams] = useState<GeneratorParams>(() => ({
    goal: 'minWords',
    uiLang: lang,
    patternLang: lang,
    minWords: 4,
    maxWords: 5,
    exactWords: 3,
    keyword: '',
    multiTermsRaw: '',
    customLocation: '',
    directoryPath: lang === 'pt' ? '/blog/' : `/${lang}/blog/`,
    customPattern: '^\\S+(?:\\s+\\S+){3,}$',
    caseInsensitive: true,
    caseMode: 'default',
  }));
  const [copied, setCopied] = useState(false);

  const generated = useMemo(
    () =>
      generateGscRegex({
        ...params,
        uiLang: lang,
      }),
    [params, lang]
  );

  const updateField = <K extends keyof GeneratorParams>(key: K, value: GeneratorParams[K]) => {
    setParams((prev) => ({ ...prev, [key]: value }));
    if (key === 'goal') {
      trackAnalyticsEvent('regex_generator_use', {
        page_language: lang,
        tool_mode: String(value),
        action_type: 'goal_change',
      });
    }
  };

  const handleCopy = async () => {
    if (!generated.pattern || !generated.validation.isValid) return;
    try {
      await navigator.clipboard.writeText(generated.pattern);
      setCopied(true);
      trackAnalyticsEvent('regex_copy', {
        page_language: lang,
        tool_mode: params.goal,
        cta_location: 'regex_generator',
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored cleanly
    }
  };

  const handleReset = () => {
    setParams({
      goal: 'minWords',
      uiLang: lang,
      patternLang: lang,
      minWords: 4,
      maxWords: 5,
      exactWords: 3,
      keyword: '',
      multiTermsRaw: '',
      customLocation: '',
      directoryPath: lang === 'pt' ? '/blog/' : `/${lang}/blog/`,
      customPattern: '^\\S+(?:\\s+\\S+){3,}$',
      caseInsensitive: true,
      caseMode: 'default',
    });
  };

  const handleSendToTester = () => {
    if (!generated.pattern) return;
    trackAnalyticsEvent('regex_generator_use', {
      page_language: lang,
      tool_mode: params.goal,
      action_type: 'send_to_tester',
    });
    onSendToTester(generated.pattern, generated.recommendedFilter);
  };

  const showWordMin = params.goal === 'minWords' || params.goal === 'wordRange';
  const showWordMax = params.goal === 'maxWords' || params.goal === 'wordRange';
  const showWordExact = params.goal === 'exactWords';
  const showKeywordInput =
    params.goal === 'startsWith' ||
    params.goal === 'endsWith' ||
    params.goal === 'contains' ||
    params.goal === 'exactMatch';
  const showMultiTerms =
    params.goal === 'multipleTerms' ||
    params.goal === 'orOperator' ||
    params.goal === 'branded' ||
    params.goal === 'nonBranded';
  const showLocalInput = params.goal === 'localIntent';
  const showDirInput = params.goal === 'urlFilter' || params.goal === 'directoryFilter';
  const showCustomInput = params.goal === 'custom';
  const showPatternLang =
    params.goal === 'questions' ||
    params.goal === 'commercialIntent' ||
    params.goal === 'informationalIntent' ||
    params.goal === 'localIntent';
  const showCaseToggle =
    params.goal !== 'minWords' &&
    params.goal !== 'maxWords' &&
    params.goal !== 'exactWords' &&
    params.goal !== 'wordRange' &&
    params.goal !== 'custom';

  return (
    <div
      id="regex-generator"
      className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
    >
      {/* Top bar */}
      <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
          <Sliders className="w-4 h-4 text-[#1A73E8]" aria-hidden="true" />
          <span>
            {lang === 'en'
              ? 'Free Google Search Console Regex Generator'
              : lang === 'es'
              ? 'Generador Gratuito de Regex para Google Search Console'
              : 'Gerador Gratuito de Regex para Google Search Console'}
          </span>
        </div>
        <span className="text-xs text-slate-500 font-medium">{copy.badge}</span>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {/* Primary controls grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="gsc-regex-goal"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
            >
              {copy.goalLabel}
            </label>
            <select
              id="gsc-regex-goal"
              value={params.goal}
              onChange={(e) => updateField('goal', e.target.value as GscRegexGoalId)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
            >
              {GOAL_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label[lang]}
                </option>
              ))}
            </select>
          </div>

          {showPatternLang && (
            <div>
              <label
                htmlFor="gsc-regex-pattern-lang"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
              >
                {copy.patternLangLabel}
              </label>
              <select
                id="gsc-regex-pattern-lang"
                value={params.patternLang}
                onChange={(e) => updateField('patternLang', e.target.value as Language)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
              >
                <option value="pt">Português (Brasil)</option>
                <option value="en">English (US)</option>
                <option value="es">Español</option>
              </select>
            </div>
          )}

          {showWordMin && (
            <div>
              <label
                htmlFor="gsc-regex-min-words"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
              >
                {copy.minWordsLabel}
              </label>
              <input
                id="gsc-regex-min-words"
                type="number"
                min={1}
                max={25}
                value={params.minWords}
                onChange={(e) => updateField('minWords', Number(e.target.value) || 1)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
              />
            </div>
          )}

          {showWordMax && (
            <div>
              <label
                htmlFor="gsc-regex-max-words"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
              >
                {copy.maxWordsLabel}
              </label>
              <input
                id="gsc-regex-max-words"
                type="number"
                min={1}
                max={25}
                value={params.maxWords}
                onChange={(e) => updateField('maxWords', Number(e.target.value) || 1)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
              />
            </div>
          )}

          {showWordExact && (
            <div>
              <label
                htmlFor="gsc-regex-exact-words"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
              >
                {copy.exactWordsLabel}
              </label>
              <input
                id="gsc-regex-exact-words"
                type="number"
                min={1}
                max={25}
                value={params.exactWords}
                onChange={(e) => updateField('exactWords', Number(e.target.value) || 1)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
              />
            </div>
          )}

          {showKeywordInput && (
            <div>
              <label
                htmlFor="gsc-regex-keyword"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
              >
                {copy.keywordLabel}
              </label>
              <input
                id="gsc-regex-keyword"
                type="text"
                value={params.keyword}
                placeholder={copy.keywordPlaceholder}
                onChange={(e) => updateField('keyword', e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
              />
            </div>
          )}

          {showMultiTerms && (
            <div className="md:col-span-2">
              <label
                htmlFor="gsc-regex-multi-terms"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
              >
                {params.goal === 'branded' || params.goal === 'nonBranded'
                  ? copy.brandTermsLabel
                  : copy.multiTermsLabel}
              </label>
              <input
                id="gsc-regex-multi-terms"
                type="text"
                value={params.multiTermsRaw}
                placeholder={
                  params.goal === 'branded' || params.goal === 'nonBranded'
                    ? copy.brandPlaceholder
                    : copy.multiTermsPlaceholder
                }
                onChange={(e) => updateField('multiTermsRaw', e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
              />
            </div>
          )}

          {showLocalInput && (
            <div>
              <label
                htmlFor="gsc-regex-local-city"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
              >
                {copy.localCityLabel}
              </label>
              <input
                id="gsc-regex-local-city"
                type="text"
                value={params.customLocation}
                placeholder={copy.localCityPlaceholder}
                onChange={(e) => updateField('customLocation', e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
              />
            </div>
          )}

          {showDirInput && (
            <div>
              <label
                htmlFor="gsc-regex-directory"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
              >
                {copy.directoryLabel}
              </label>
              <input
                id="gsc-regex-directory"
                type="text"
                value={params.directoryPath}
                placeholder={copy.directoryPlaceholder}
                onChange={(e) => updateField('directoryPath', e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
              />
            </div>
          )}

          {showCustomInput && (
            <div className="md:col-span-2">
              <label
                htmlFor="gsc-regex-custom"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
              >
                {copy.customLabel}
              </label>
              <input
                id="gsc-regex-custom"
                type="text"
                value={params.customPattern}
                placeholder={copy.customPlaceholder}
                onChange={(e) => updateField('customPattern', e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
              />
            </div>
          )}
        </div>

        {showCaseToggle && (
          <div className="pt-1 space-y-1.5">
            <label
              htmlFor="gsc-regex-case-mode"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600"
            >
              {copy.caseModeLabel}
            </label>
            <select
              id="gsc-regex-case-mode"
              value={params.caseMode ?? 'default'}
              onChange={(e) => {
                const mode = e.target.value as GeneratorCaseMode;
                setParams((prev) => ({
                  ...prev,
                  caseMode: mode,
                  caseInsensitive: mode !== 'sensitive',
                }));
              }}
              className="w-full md:max-w-lg rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#1A73E8] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]/20"
            >
              <option value="default">{copy.caseModeOptions.default}</option>
              <option value="sensitive">{copy.caseModeOptions.sensitive}</option>
              <option value="insensitive_explicit">{copy.caseModeOptions.insensitive_explicit}</option>
            </select>
            <p className="text-xs text-slate-500 leading-relaxed">{copy.caseModeHint}</p>
          </div>
        )}

        {/* Result Output Terminal */}
        <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-400">
              {copy.outputLabel}
            </span>
            <span
              className={`font-mono tabular-nums ${
                generated.validation.exceedsGscLimit ? 'text-rose-400 font-bold' : 'text-slate-400'
              }`}
            >
              {generated.validation.characterCount} / {copy.charCountSuffix}
            </span>
          </div>

          <div
            className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-base sm:text-lg text-emerald-400 break-all select-all"
            aria-live="polite"
          >
            {generated.pattern || '—'}
          </div>

          {!generated.validation.isValid && generated.validation.localizedMessage && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-lg bg-rose-950/60 border border-rose-700/60 text-xs text-rose-200"
            >
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{generated.validation.localizedMessage}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="text-xs text-slate-300">
              <span className="text-slate-400 mr-1.5">{copy.gscPathLabel}</span>
              <span className="font-semibold text-blue-300">{generated.filterGuidance}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-700 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.resetBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleSendToTester}
                disabled={!generated.validation.isValid}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-blue-500/40 bg-blue-500/10 text-xs font-semibold text-blue-300 hover:bg-blue-500/20 disabled:opacity-40 transition-colors"
              >
                <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.testBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                disabled={!generated.validation.isValid}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1A73E8] hover:bg-blue-600 text-xs font-bold text-white disabled:opacity-40 transition-colors shadow-sm"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.copyBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Explanation & Expected Matches */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-1">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#1A73E8]" aria-hidden="true" />
              <span>{copy.explanationHeading}</span>
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">{generated.explanation}</p>
            {generated.heuristicNotice && (
              <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200/80 rounded-lg px-3 py-2 leading-relaxed">
                {generated.heuristicNotice}
              </p>
            )}
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              {copy.samplesHeading}
            </h3>
            {generated.sampleQueries.length > 0 ? (
              <ul className="space-y-1.5 text-sm font-mono text-slate-800">
                {generated.sampleQueries.map((sample, idx) => (
                  <li key={idx} className="px-2.5 py-1 rounded bg-white border border-slate-200/80">
                    {sample}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500">
                {lang === 'en'
                  ? 'Click "Load in RE2 Tester" to test this custom pattern against your Search Console queries.'
                  : lang === 'es'
                  ? 'Pulsa "Probar en Validador RE2" para comprobar tu patrón personalizado sobre consultas reales.'
                  : 'Clique em "Abrir no Testador RE2" para testar este padrão personalizado com suas próprias consultas.'}
              </p>
            )}
          </div>
        </div>

        <p className="text-xs text-slate-500">{copy.privacyNote}</p>
      </div>
    </div>
  );
};
