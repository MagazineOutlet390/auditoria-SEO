import type { Language } from '../../i18n/types';
import {
  compileRe2Pattern,
  escapeRegexLiteral,
  GSC_REGEX_MAX_LENGTH,
  type Re2ValidationResult,
} from './re2Engine';

export type GscRegexGoalId =
  | 'minWords'
  | 'maxWords'
  | 'exactWords'
  | 'wordRange'
  | 'startsWith'
  | 'endsWith'
  | 'contains'
  | 'exactMatch'
  | 'multipleTerms'
  | 'orOperator'
  | 'questions'
  | 'commercialIntent'
  | 'informationalIntent'
  | 'localIntent'
  | 'branded'
  | 'nonBranded'
  | 'urlFilter'
  | 'directoryFilter'
  | 'custom';

export type GeneratorCaseMode = 'default' | 'sensitive' | 'insensitive_explicit';

export interface GeneratorParams {
  goal: GscRegexGoalId;
  uiLang: Language;
  patternLang: Language;
  minWords: number;
  maxWords: number;
  exactWords: number;
  keyword: string;
  multiTermsRaw: string;
  customLocation: string;
  directoryPath: string;
  customPattern: string;
  caseInsensitive: boolean;
  caseMode?: GeneratorCaseMode;
}

export interface GeneratedRegexResult {
  pattern: string;
  recommendedFilter: 'matches' | 'not_matches';
  recommendedScope: 'query' | 'page';
  validation: Re2ValidationResult;
  explanation: string;
  filterGuidance: string;
  heuristicNotice?: string;
  sampleQueries: string[];
}

function parseTermsList(raw: string, fallback: string[]): string[] {
  const parts = raw
    .split(/[\n,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : fallback;
}

function clampWordCount(val: number, fallback = 4): number {
  if (!Number.isFinite(val) || val < 1) return fallback;
  return Math.min(25, Math.floor(val));
}

const QUESTION_PATTERNS: Record<Language, { raw: string; samples: string[] }> = {
  pt: {
    raw: '^(como|qual|quais|quando|onde|por que|quanto)(\\s|$)',
    samples: [
      'como usar regex no search console',
      'qual melhor ferramenta de auditoria seo',
      'quando atualizar um artigo antigo',
      'por que o tráfego orgânico caiu',
    ],
  },
  en: {
    raw: '^(how|what|why|when|where|who|which|can)(\\s|$)',
    samples: [
      'how to use regex in google search console',
      'what is a technical seo audit',
      'why did organic impressions drop',
      'which keywords convert best in search',
    ],
  },
  es: {
    raw: '^(cómo|como|cuál|cual|cuáles|cuando|cuándo|donde|dónde|por qué|cuánto|qué|que)(\\s|$)',
    samples: [
      'cómo usar regex en google search console',
      'cuál es el coste de una auditoría seo',
      'por qué bajan las impresiones orgánicas',
      'qué palabras clave tienen intención comercial',
    ],
  },
};

const COMMERCIAL_PATTERNS: Record<Language, { raw: string; samples: string[] }> = {
  pt: {
    raw: '(contratar|consultoria|orçamento|preço|especialista|serviços)',
    samples: [
      'contratar consultoria de seo técnico',
      'orçamento auditoria seo para ecommerce',
      'preço de consultoria seo mensal',
      'especialista em google search console',
    ],
  },
  en: {
    raw: '(hire|consultant|agency|pricing|quote|services)',
    samples: [
      'hire technical seo consultant usa',
      'seo audit pricing for saas companies',
      'b2b seo agency services quote',
      'enterprise search optimization consultant',
    ],
  },
  es: {
    raw: '(contratar|consultoría|consultoria|presupuesto|precio|especialista|agencia|servicios)',
    samples: [
      'contratar agencia seo técnica',
      'presupuesto auditoría seo empresarial',
      'precio consultoría posicionamiento web',
      'servicios de seo internacional para empresas',
    ],
  },
};

const INFORMATIONAL_PATTERNS: Record<Language, { raw: string; samples: string[] }> = {
  pt: {
    raw: '(checklist|guia|tutorial|o que é|como fazer|exemplos|template|relatório)',
    samples: [
      'checklist de auditoria seo técnica',
      'guia completo de regex para seo',
      'o que é canibalização de palavras-chave',
      'exemplos de filtros no search console',
    ],
  },
  en: {
    raw: '(checklist|audit|report|guide|template|how to|what is|examples)',
    samples: [
      'technical seo audit checklist 2026',
      'google search console regex guide',
      'keyword cannibalization report template',
      'how to segment non branded queries',
    ],
  },
  es: {
    raw: '(checklist|guía|guia|tutorial|qué es|que es|cómo hacer|como hacer|ejemplos|plantilla)',
    samples: [
      'checklist de auditoría seo técnica',
      'guía práctica de expresiones regulares seo',
      'qué es la canibalización de palabras clave',
      'ejemplos de consultas informacionales en gsc',
    ],
  },
};

const LOCAL_PATTERNS: Record<Language, { baseTerms: string[]; samples: string[] }> = {
  pt: {
    baseTerms: ['perto de mim', 'próximo', 'endereço', 'telefone', 'campinas', 'são paulo'],
    samples: [
      'agência de seo perto de mim',
      'consultoria seo são paulo',
      'especialista google meu negócio campinas',
    ],
  },
  en: {
    baseTerms: ['near me', 'nearby', 'hours', 'directions', 'austin', 'miami', 'new york'],
    samples: [
      'seo agency near me',
      'local seo services austin tx',
      'google business profile consultant miami',
    ],
  },
  es: {
    baseTerms: ['cerca de mí', 'cerca de mi', 'dirección', 'horario', 'madrid', 'cdmx', 'bogotá'],
    samples: [
      'agencia seo cerca de mí',
      'consultor seo local madrid',
      'posicionamiento google maps cdmx',
    ],
  },
};

export function generateGscRegex(params: GeneratorParams): GeneratedRegexResult {
  const {
    goal,
    uiLang,
    patternLang,
    minWords,
    maxWords,
    exactWords,
    keyword,
    multiTermsRaw,
    customLocation,
    directoryPath,
    customPattern,
    caseInsensitive,
    caseMode,
  } = params;

  const resolvedCaseMode: GeneratorCaseMode =
    caseMode ?? (caseInsensitive === false ? 'sensitive' : 'default');
  const prefix =
    resolvedCaseMode === 'sensitive'
      ? '(?-i)'
      : resolvedCaseMode === 'insensitive_explicit'
      ? '(?i)'
      : '';
  const defaultTerm =
    patternLang === 'en' ? 'seo audit' : patternLang === 'es' ? 'auditoría seo' : 'auditoria seo';
  const cleanTerm = keyword.trim() || defaultTerm;
  const escapedTerm = escapeRegexLiteral(cleanTerm);

  const defaultMulti =
    patternLang === 'en'
      ? ['technical seo', 'search console', 'regex']
      : patternLang === 'es'
      ? ['seo técnico', 'search console', 'regex']
      : ['seo técnico', 'search console', 'regex'];

  const defaultBrand = ['auditoria seo', 'auditoriaseo'];

  let pattern = '';
  let recommendedFilter: 'matches' | 'not_matches' = 'matches';
  let recommendedScope: 'query' | 'page' = 'query';
  let explanation = '';
  let filterGuidance = '';
  let heuristicNotice: string | undefined;
  let sampleQueries: string[] = [];

  const buildSampleOfLength = (count: number, langCode: Language): string => {
    const bank: Record<Language, string[]> = {
      pt: [
        'como', 'melhorar', 'posição', 'orgânica', 'no', 'google', 'search', 'console',
        'com', 'filtros', 'regex', 'técnicos', 'para', 'empresas', 'digitais', 'e',
        'consultoria', 'seo', 'especializada', 'em', 'auditoria', 'completa', 'do', 'site', 'atual',
      ],
      en: [
        'how', 'to', 'audit', 'technical', 'seo', 'issues', 'inside', 'google',
        'search', 'console', 'using', 're2', 'regex', 'filters', 'for', 'b2b',
        'enterprise', 'organic', 'traffic', 'growth', 'and', 'keyword', 'intent', 'mapping', 'today',
      ],
      es: [
        'cómo', 'mejorar', 'el', 'posicionamiento', 'orgánico', 'en', 'google', 'search',
        'console', 'usando', 'filtros', 'regex', 'técnicos', 'para', 'empresas', 'y',
        'consultoría', 'seo', 'especializada', 'en', 'auditoría', 'completa', 'del', 'sitio', 'web',
      ],
    };
    const words = bank[langCode];
    const safeCount = Math.max(1, Math.min(25, count));
    return words.slice(0, safeCount).join(' ');
  };

  switch (goal) {
    case 'minWords': {
      const n = clampWordCount(minWords, 4);
      pattern = n === 1 ? '^\\S+' : `^\\S+(?:\\s+\\S+){${n - 1},}$`;
      explanation =
        uiLang === 'en'
          ? `Requires a starting token (^\\S+) followed by at least ${n - 1} whitespace-separated token(s) through the end of the string ($), matching queries with ${n} or more tokens—preserving accented letters.`
          : uiLang === 'es'
          ? `Exige un término inicial (^\\S+) seguido de al menos ${n - 1} grupo(s) separados por espacio hasta el final ($), filtrando consultas de ${n} o más palabras sin excluir tildes.`
          : `Exige um termo inicial (^\\S+) seguido por pelo menos ${n - 1} bloco(s) separados por espaço até o fim ($), capturando consultas com ${n} ou mais palavras sem excluir acentos.`;
      sampleQueries = [
        buildSampleOfLength(n, patternLang),
        buildSampleOfLength(Math.min(25, n + 1), patternLang),
        buildSampleOfLength(Math.min(25, n + 2), patternLang),
      ];
      break;
    }

    case 'maxWords': {
      const n = clampWordCount(maxWords, 3);
      pattern = n === 1 ? '^\\S+$' : `^\\S+(?:\\s+\\S+){0,${n - 1}}$`;
      explanation =
        uiLang === 'en'
          ? `Matches single-word and multi-word queries containing up to ${n} space-separated tokens ({0,${n - 1}}) from start (^) to end ($).`
          : uiLang === 'es'
          ? `Captura consultas desde 1 hasta un máximo de ${n} palabras separadas por espacio ({0,${n - 1}}) entre inicio (^) y fin ($).`
          : `Captura consultas de 1 até no máximo ${n} palavras separadas por espaço ({0,${n - 1}}) do início (^) ao fim da string ($).`;
      sampleQueries = Array.from(
        new Set([
          buildSampleOfLength(1, patternLang),
          buildSampleOfLength(Math.max(1, Math.min(n, 2)), patternLang),
          buildSampleOfLength(n, patternLang),
        ])
      );
      break;
    }

    case 'exactWords': {
      const n = clampWordCount(exactWords, 3);
      pattern = n === 1 ? '^\\S+$' : `^\\S+(?:\\s+\\S+){${n - 1}}$`;
      explanation =
        uiLang === 'en'
          ? `Strictly anchors start (^) and end ($) to isolate queries with exactly ${n} whitespace-separated token(s).`
          : uiLang === 'es'
          ? `Ancla inicio (^) y fin ($) para aislar exclusivamente consultas de ${n} palabra(s) exacta(s).`
          : `Ancora início (^) e fim ($) para isolar exclusivamente consultas com exatamente ${n} palavra(s).`;
      sampleQueries = [buildSampleOfLength(n, patternLang)];
      break;
    }

    case 'wordRange': {
      const min = clampWordCount(minWords, 3);
      const max = Math.max(min, clampWordCount(maxWords, 5));
      pattern = `^\\S+(?:\\s+\\S+){${min - 1},${max - 1}}$`;
      explanation =
        uiLang === 'en'
          ? `Segments mid-to-long-tail queries containing between ${min} and ${max} tokens ({${min - 1},${max - 1}}).`
          : uiLang === 'es'
          ? `Segmenta consultas con una longitud entre ${min} y ${max} palabras mediante el cuantificador {${min - 1},${max - 1}}.`
          : `Segmenta consultas que possuem exatamente entre ${min} e ${max} palavras por meio do quantificador {${min - 1},${max - 1}}.`;
      sampleQueries = Array.from(
        new Set([
          buildSampleOfLength(min, patternLang),
          buildSampleOfLength(Math.floor((min + max) / 2), patternLang),
          buildSampleOfLength(max, patternLang),
        ])
      );
      break;
    }

    case 'startsWith': {
      pattern = `${prefix}^${escapedTerm}`;
      explanation =
        uiLang === 'en'
          ? `Anchored at the start (^). Escapes special characters in "${cleanTerm}" so only queries beginning with that exact literal text match.`
          : uiLang === 'es'
          ? `Anclado al inicio (^). Escapa caracteres especiales de "${cleanTerm}" para capturar solo consultas que comienzan con ese texto.`
          : `Ancorado no início (^). Realiza o escape literal de "${cleanTerm}" para retornar somente buscas que começam exatamente com esse termo.`;
      sampleQueries = [
        `${cleanTerm}`,
        `${cleanTerm} ${patternLang === 'en' ? 'guide' : patternLang === 'es' ? 'guía' : 'guia'}`,
        `${cleanTerm} ${patternLang === 'en' ? 'checklist' : 'checklist'}`,
      ];
      break;
    }

    case 'endsWith': {
      pattern = `${prefix}${escapedTerm}$`;
      explanation =
        uiLang === 'en'
          ? `Anchored at the end ($). Captures queries finishing with the literal term "${cleanTerm}"—ideal for trailing modifiers or city/year suffixes.`
          : uiLang === 'es'
          ? `Anclado al final ($). Captura búsquedas que terminan exactamente con "${cleanTerm}", útil para modificadores finales.`
          : `Ancorado no final ($). Captura pesquisas encerradas literalmente em "${cleanTerm}", útil para sufixos comerciais, anos ou cidades.`;
      sampleQueries = [
        `${patternLang === 'en' ? 'enterprise' : patternLang === 'es' ? 'agencia de' : 'serviço de'} ${cleanTerm}`,
        `${patternLang === 'en' ? 'best' : patternLang === 'es' ? 'mejor' : 'melhor'} ${cleanTerm}`,
      ];
      break;
    }

    case 'contains': {
      pattern = `${prefix}${escapedTerm}`;
      explanation =
        uiLang === 'en'
          ? `Unanchored substring pattern matching any query containing "${cleanTerm}" anywhere (Search Console applies partial match by default).`
          : uiLang === 'es'
          ? `Patrón sin anclas que coincide cuando "${cleanTerm}" aparece en cualquier posición de la consulta.`
          : `Padrão sem âncoras que localiza "${cleanTerm}" em qualquer posição da consulta (comportamento padrão parcial no Search Console).`;
      sampleQueries = [
        `${cleanTerm}`,
        `${patternLang === 'en' ? 'how to improve' : patternLang === 'es' ? 'cómo mejorar' : 'como melhorar'} ${cleanTerm}`,
        `${cleanTerm} ${patternLang === 'en' ? 'pricing' : patternLang === 'es' ? 'precio' : 'preço'}`,
      ];
      break;
    }

    case 'exactMatch': {
      pattern = `${prefix}^${escapedTerm}$`;
      explanation =
        uiLang === 'en'
          ? `Uses both ^ and $ anchors to isolate strictly the exact query "${cleanTerm}" with zero extra words before or after.`
          : uiLang === 'es'
          ? `Combina las anclas ^ y $ para aislar únicamente la consulta exacta "${cleanTerm}" sin palabras adicionales.`
          : `Combina as âncoras ^ e $ para isolar exclusivamente a consulta exata "${cleanTerm}", sem nenhum termo adicional antes ou depois.`;
      sampleQueries = [cleanTerm];
      break;
    }

    case 'multipleTerms': {
      const terms = parseTermsList(multiTermsRaw, defaultMulti.slice(0, 2));
      const escaped = terms.map((t) => escapeRegexLiteral(t));
      if (escaped.length === 1) {
        pattern = `${prefix}${escaped[0]}`;
      } else if (escaped.length === 2) {
        // Order-independent co-occurrence without RE2-unsupported lookaheads
        pattern = `${prefix}(?:${escaped[0]}.*${escaped[1]}|${escaped[1]}.*${escaped[0]})`;
      } else {
        pattern = `${prefix}${escaped.join('.*')}`;
      }
      explanation =
        escaped.length === 2
          ? uiLang === 'en'
            ? `Matches both "${terms[0]}" and "${terms[1]}" in either order using alternation (A.*B|B.*A)—staying compatible with RE2 because lookaheads are unsupported. Keep to 2–3 terms, as permutation alternatives grow factorially.`
            : uiLang === 'es'
            ? `Detecta "${terms[0]}" y "${terms[1]}" en cualquier orden mediante alternancia (A.*B|B.*A), compatible con RE2 sin lookaheads. Conviene limitarlo a 2 o 3 términos, pues las permutaciones crecen de forma factorial.`
            : `Localiza "${terms[0]}" e "${terms[1]}" em qualquer ordem via alternância (A.*B|B.*A), mantendo compatibilidade com o RE2 sem usar lookaheads. Mantenha em 2 ou 3 termos, pois as permutações crescem de forma factorial.`
          : uiLang === 'en'
          ? `Matches queries containing ${terms.length} co-occurring terms in listed order (${terms.join(' -> ')}).`
          : uiLang === 'es'
          ? `Coincide con consultas que contienen los ${terms.length} términos en orden secuencial.`
          : `Localiza consultas contendo os ${terms.length} termos na ordem informada.`;
      sampleQueries = [
        terms.join(' '),
        ...(terms.length === 2 ? [`${terms[1]} ${terms[0]}`] : []),
      ];
      break;
    }

    case 'orOperator': {
      const terms = parseTermsList(multiTermsRaw, defaultMulti);
      const escaped = terms.map((t) => escapeRegexLiteral(t));
      pattern = `${prefix}(${escaped.join('|')})`;
      explanation =
        uiLang === 'en'
          ? `Combines ${terms.length} alternatives with the pipe OR operator (|), capturing any query matching at least one term.`
          : uiLang === 'es'
          ? `Agrupa ${terms.length} alternativas mediante el operador OR (|), capturando consultas que incluyan cualquiera de ellas.`
          : `Agrupa ${terms.length} alternativas pelo operador OR (|), capturando consultas que contenham qualquer um dos termos listados.`;
      sampleQueries = terms.map((t) =>
        patternLang === 'en' ? `${t} guide` : patternLang === 'es' ? `guía de ${t}` : `como fazer ${t}`
      );
      break;
    }

    case 'questions': {
      const qData = QUESTION_PATTERNS[patternLang];
      pattern = `${prefix}${qData.raw}`;
      explanation =
        uiLang === 'en'
          ? `Anchors common interrogative openers at the start (^) followed by whitespace or end of query (\\s|$), preventing accidental partial hits inside unrelated words.`
          : uiLang === 'es'
          ? `Ancla pronombres y adverbios interrogativos al inicio (^) seguidos de espacio o fin (\\s|$) para aislar preguntas reales.`
          : `Ancora pronomes e advérbios interrogativos no início (^) seguidos de espaço ou fim (\\s|$), evitando falsos positivos no meio de outras palavras.`;
      heuristicNotice =
        uiLang === 'en'
          ? 'Semantic heuristic: captures common interrogative starters; implicit questions (e.g. "seo audit steps") require separate content filters.'
          : uiLang === 'es'
          ? 'Heurística semántica: captura preguntas iniciadas con interrogativos; dudas implícitas sin tilde o reformuladas pueden quedar fuera.'
          : 'Heurística semântica: captura perguntas iniciadas com termos interrogativos; dúvidas implícitas sem pronome inicial podem exigir filtros complementares.';
      sampleQueries = qData.samples;
      break;
    }

    case 'commercialIntent': {
      const cData = COMMERCIAL_PATTERNS[patternLang];
      pattern = `${prefix}${cData.raw}`;
      explanation =
        uiLang === 'en'
          ? `Filters queries containing explicit bottom-of-funnel / service-evaluation modifiers in English (hire, consultant, agency, pricing, quote, services).`
          : uiLang === 'es'
          ? `Filtra consultas con modificadores explícitos de evaluación comercial o contratación (contratar, consultoría, presupuesto, precio, agencia, servicios).`
          : `Filtra consultas contendo modificadores comerciais frequentes de contratação, orçamento e avaliação de serviço.`;
      heuristicNotice =
        uiLang === 'en'
          ? 'Commercial intent must be verified in context against the live SERP—some queries containing "pricing" or "agency" can be educational or job-seeking.'
          : uiLang === 'es'
          ? 'La intención comercial debe validarse frente a la SERP real: ciertos términos pueden tener intención informacional según el contexto.'
          : 'A intenção comercial deve sempre ser confirmada pelo contexto e pela SERP: termos isolados podem conter buscas informacionais ou acadêmicas.';
      sampleQueries = cData.samples;
      break;
    }

    case 'informationalIntent': {
      const iData = INFORMATIONAL_PATTERNS[patternLang];
      pattern = `${prefix}${iData.raw}`;
      explanation =
        uiLang === 'en'
          ? `Highlights top-of-funnel / educational modifiers (checklist, guide, template, audit, report, how to, what is) ideal for pillar content and linkable assets.`
          : uiLang === 'es'
          ? `Identifica modificadores educativos y de investigación (checklist, guía, tutorial, qué es, cómo hacer, plantilla) para ampliar cobertura editorial.`
          : `Identifica modificadores informacionais e de pesquisa editorial (checklist, guia, tutorial, o que é, exemplos, template) para expansão de conteúdo.`;
      heuristicNotice =
        uiLang === 'en'
          ? 'Semantic heuristic: "audit" or "checklist" can occasionally overlap with commercial tool or service comparison queries.'
          : uiLang === 'es'
          ? 'Heurística semántica: términos como "checklist" o "ejemplos" pueden superponerse ocasionalmente con búsquedas de plantillas SaaS.'
          : 'Heurística semântica: termos como "relatório" ou "checklist" podem se misturar ocasionalmente a buscas por ferramentas ou serviços.';
      sampleQueries = iData.samples;
      break;
    }

    case 'localIntent': {
      const lData = LOCAL_PATTERNS[patternLang];
      const extraCities = parseTermsList(customLocation, []);
      const combined = Array.from(new Set([...lData.baseTerms, ...extraCities])).map((t) =>
        escapeRegexLiteral(t)
      );
      pattern = `${prefix}(${combined.join('|')})`;
      explanation =
        uiLang === 'en'
          ? `Detects geographic proximity cues ("near me") and city/region modifiers to isolate Local SEO and Google Business Profile demand.`
          : uiLang === 'es'
          ? `Detecta señales de proximidad geográfica ("cerca de mí") y modificadores de ciudad para aislar demanda de SEO Local.`
          : `Detecta termos de proximidade geográfica ("perto de mim") e modificadores regionais/cidades para isolar demanda de SEO Local.`;
      heuristicNotice =
        uiLang === 'en'
          ? 'Implicit local queries (without a city word, triggered by IP/GPS) do not match keyword text filters—verify alongside landing page location.'
          : uiLang === 'es'
          ? 'Las búsquedas locales implícitas (sin ciudad escrita) dependen de la ubicación del usuario y no se detectan por texto.'
          : 'Consultas locais implícitas (disparadas por geolocalização sem o nome da cidade) não aparecem apenas com filtro textual.';
      sampleQueries =
        extraCities.length > 0
          ? [`seo ${extraCities[0]}`, ...lData.samples.slice(0, 2)]
          : lData.samples;
      break;
    }

    case 'branded': {
      const rawBrands = parseTermsList(multiTermsRaw || keyword, defaultBrand);
      const brands = rawBrands.map((b) => escapeRegexLiteral(b));
      pattern = `${prefix}(${brands.join('|')})`;
      recommendedFilter = 'matches';
      explanation =
        uiLang === 'en'
          ? `Groups your brand name and common spacing/spelling variations using OR (|) inside "Matches regex" to measure navigational brand demand.`
          : uiLang === 'es'
          ? `Agrupa el nombre de marca y sus variantes ortográficas mediante OR (|) con el filtro "Coincide con la regex".`
          : `Agrupa variações do nome da marca via operador OR (|) no filtro "Corresponde à regex" para isolar demanda navegacional e de marca.`;
      sampleQueries = rawBrands.slice(0, 2).map((b, idx) =>
        idx === 0
          ? b
          : `${b} ${patternLang === 'en' ? 'consulting' : patternLang === 'es' ? 'consultoría' : 'consultoria'}`
      );
      break;
    }

    case 'nonBranded': {
      const brands = parseTermsList(multiTermsRaw || keyword, defaultBrand).map((b) =>
        escapeRegexLiteral(b)
      );
      pattern = `${prefix}(${brands.join('|')})`;
      recommendedFilter = 'not_matches';
      explanation =
        uiLang === 'en'
          ? `Uses the exact brand pattern inside "Doesn't match regex" (RE2 does not support negative lookaheads like (?!...)), isolating pure non-branded discovery demand.`
          : uiLang === 'es'
          ? `Reutiliza el patrón de marca dentro de "No coincide con la regex" (RE2 no admite lookahead negativo (?!...)) para aislar demanda genérica sin marca.`
          : `Aplica o padrão de marca dentro de "Não corresponde à regex" — técnica recomendada em RE2 por não suportar lookahead negativo (?!...) — revelando tráfego orgânico sem marca.`;
      sampleQueries =
        patternLang === 'en'
          ? ['technical seo audit checklist', 'google search console regex guide']
          : patternLang === 'es'
          ? ['auditoría seo técnica para empresas', 'cómo usar regex en search console']
          : ['auditoria técnica seo para empresas', 'como usar regex no search console'];
      break;
    }

    case 'urlFilter': {
      recommendedScope = 'page';
      const rawUrlFragment = directoryPath.trim() || keyword.trim() || '/blog/';
      const escapedUrl = escapeRegexLiteral(rawUrlFragment);
      pattern = `${prefix}${escapedUrl}`;
      explanation =
        uiLang === 'en'
          ? `Apply under the Page filter in Search Console. Escapes regex metacharacters like dots and question marks in "${rawUrlFragment}" (slashes / do not require escaping in Search Console). Regex filters are case-insensitive by default; use (?-i) only when you need strict uppercase/lowercase URL matching.`
          : uiLang === 'es'
          ? `Aplícalo en el filtro Página. Escapa metacaracteres como puntos e interrogaciones en "${rawUrlFragment}" (la barra normal / no requiere escape en Search Console). Por defecto, Search Console ignora mayúsculas y minúsculas; antepón (?-i) solo si necesitas distinguirlas en URLs.`
          : `Aplique no filtro Página do Search Console. Faz o escape de metacaracteres como ponto e interrogação em "${rawUrlFragment}" (a barra normal / não precisa ser escapada no Search Console). Por padrão, o Search Console ignora maiúsculas e minúsculas; use (?-i) apenas se precisar diferenciar letras maiúsculas e minúsculas na URL.`;
      sampleQueries = [
        `https://auditoriaseo.com.br${rawUrlFragment.startsWith('/') ? rawUrlFragment : `/${rawUrlFragment}`}`,
      ];
      break;
    }

    case 'directoryFilter': {
      recommendedScope = 'page';
      const rawDir = directoryPath.trim() || '/blog';
      const normalized = rawDir.startsWith('/') ? rawDir : `/${rawDir}`;
      const cleanDir = normalized.endsWith('/') ? normalized.slice(0, -1) : normalized;
      pattern = `${prefix}^https?://[^/]+${escapeRegexLiteral(cleanDir)}(/|$)`;
      explanation =
        uiLang === 'en'
          ? `Matches the exact directory "${cleanDir}" right after the domain host ([^/]+), covering both "${cleanDir}/..." subpages and the directory root. Slashes do not require escaping when pasted directly into Search Console.`
          : uiLang === 'es'
          ? `Filtra exactamente el directorio "${cleanDir}" tras el dominio ([^/]+), incluyendo sus subpáginas y su raíz. La barra normal / no necesita escape dentro de Search Console.`
          : `Corresponde exatamente ao diretório "${cleanDir}" logo após o domínio ([^/]+), cobrindo subpáginas e a raiz da pasta sem precisar escapar barras normais (/) no Search Console.`;
      sampleQueries = [
        `https://auditoriaseo.com.br${cleanDir}/auditoria-tecnica-seo`,
        `https://auditoriaseo.com.br${cleanDir}`,
      ];
      break;
    }

    case 'custom': {
      pattern = customPattern;
      explanation =
        uiLang === 'en'
          ? `Validates your custom pattern directly against Google RE2 syntax and the 4,096-character Search Console limit.`
          : uiLang === 'es'
          ? `Valida tu expresión personalizada directamente con el motor RE2 y el límite de ${GSC_REGEX_MAX_LENGTH} caracteres de Search Console.`
          : `Valida sua expressão personalizada diretamente na sintaxe RE2 e no limite de ${GSC_REGEX_MAX_LENGTH} caracteres documentado pelo Google Search Console.`;
      sampleQueries = [];
      break;
    }
  }

  if (recommendedFilter === 'not_matches') {
    filterGuidance =
      uiLang === 'en'
        ? 'Select "Page" or "Query" -> Custom (regex) -> Doesn\'t match regex'
        : uiLang === 'es'
        ? 'Selecciona Consulta -> Personalizada (regex) -> No coincide con la regex'
        : 'Selecione Consulta -> Personalizada (regex) -> Não corresponde à regex';
  } else if (recommendedScope === 'page') {
    filterGuidance =
      uiLang === 'en'
        ? 'Select Page -> Custom (regex) -> Matches regex'
        : uiLang === 'es'
        ? 'Selecciona Página -> Personalizada (regex) -> Coincide con la regex'
        : 'Selecione Página -> Personalizada (regex) -> Corresponde à regex';
  } else {
    filterGuidance =
      uiLang === 'en'
        ? 'Select Query -> Custom (regex) -> Matches regex'
        : uiLang === 'es'
        ? 'Selecciona Consulta -> Personalizada (regex) -> Coincide con la regex'
        : 'Selecione Consulta -> Personalizada (regex) -> Corresponde à regex';
  }

  const { validation } = compileRe2Pattern(pattern, { lang: uiLang });

  return {
    pattern,
    recommendedFilter,
    recommendedScope,
    validation,
    explanation,
    filterGuidance,
    heuristicNotice,
    sampleQueries,
  };
}
