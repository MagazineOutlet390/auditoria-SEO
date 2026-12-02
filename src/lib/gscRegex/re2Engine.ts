import { RE2JS } from 're2js';
import type { Language } from '../../i18n/types';

export const GSC_REGEX_MAX_LENGTH = 4096;

export type Re2ErrorCode =
  | 'empty'
  | 'length_exceeded'
  | 'lookahead'
  | 'lookbehind'
  | 'backreference'
  | 'syntax';

export interface Re2ValidationResult {
  isValid: boolean;
  errorCode?: Re2ErrorCode;
  rawError?: string;
  localizedMessage?: string;
  characterCount: number;
  exceedsGscLimit: boolean;
}

export interface Re2TestExecutionResult {
  validation: Re2ValidationResult;
  totalQueries: number;
  matchedQueries: string[];
  unmatchedQueries: string[];
  matchCount: number;
  unmatchedCount: number;
  matchPercentage: number;
  blankLinesIgnored: number;
}

const ERROR_MESSAGES: Record<Language, Record<Re2ErrorCode, string>> = {
  pt: {
    empty: 'Insira ou gere uma expressão regular antes de validar ou testar.',
    length_exceeded: `A expressão excede o limite de ${GSC_REGEX_MAX_LENGTH} caracteres documentado para filtros do Google Search Console.`,
    lookahead:
      'Lookahead (?= ou (?!) não é suportado pelo mecanismo RE2 do Google Search Console. Para exclusões, utilize o filtro "Não corresponde à regex".',
    lookbehind:
      'Lookbehind (?<= ou (?<!) não é suportado pelo mecanismo RE2 do Google Search Console.',
    backreference:
      'Backreferences (como \\1 ou \\2) não são suportadas pelo mecanismo RE2 por garantia de tempo linear.',
    syntax: 'Sintaxe inválida para o mecanismo RE2. Verifique parênteses, colchetes ou escapes.',
  },
  es: {
    empty: 'Ingresa o genera una expresión regular antes de validar o probar.',
    length_exceeded: `La expresión supera el límite de ${GSC_REGEX_MAX_LENGTH} caracteres documentado para filtros de Google Search Console.`,
    lookahead:
      'Lookahead (?= o (?!) no es compatible con el motor RE2 de Google Search Console. Para exclusiones, utiliza el filtro "No coincide con la regex".',
    lookbehind:
      'Lookbehind (?<= o (?<!) no es compatible con el motor RE2 de Google Search Console.',
    backreference:
      'Las retroreferencias (como \\1 o \\2) no son compatibles con RE2 debido a su ejecución lineal.',
    syntax: 'Sintaxis inválida para el motor RE2. Revisa paréntesis, corchetes o escapes.',
  },
  en: {
    empty: 'Enter or generate a regular expression before validating or testing.',
    length_exceeded: `The expression exceeds the documented ${GSC_REGEX_MAX_LENGTH}-character limit for Google Search Console filters.`,
    lookahead:
      'Lookahead assertions (?= or (?!) are not supported by Google Search Console’s RE2 engine. Use the "Doesn\'t match regex" filter for exclusions.',
    lookbehind:
      'Lookbehind assertions (?<= or (?<!) are not supported by Google Search Console’s RE2 engine.',
    backreference:
      'Backreferences (such as \\1 or \\2) are not supported by RE2 to preserve linear-time matching.',
    syntax: 'Invalid RE2 syntax. Check parentheses, character brackets, or escape characters.',
  },
};

/**
 * Escapes all regex metacharacters so user text is treated strictly as a literal string.
 */
export function escapeRegexLiteral(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Detects known PCRE / JS-RegExp features rejected by Google RE2 so the UI can return clear guidance.
 */
export function detectRe2IncompatibleFeature(pattern: string): Re2ErrorCode | null {
  if (/\(\?[=!]/.test(pattern)) {
    return 'lookahead';
  }
  if (/\(\?<[=!]/.test(pattern)) {
    return 'lookbehind';
  }
  // Detect numeric backreferences (\1 .. \9) not preceded by another backslash
  if (/(^|[^\\])\\[1-9]/.test(pattern)) {
    return 'backreference';
  }
  return null;
}

export function compileRe2Pattern(
  pattern: string,
  options?: { caseInsensitive?: boolean; lang?: Language }
): { compiled: RE2JS | null; validation: Re2ValidationResult } {
  const lang: Language = options?.lang || 'pt';
  const charCount = pattern.length;
  const exceedsGscLimit = charCount > GSC_REGEX_MAX_LENGTH;

  if (!pattern.trim()) {
    return {
      compiled: null,
      validation: {
        isValid: false,
        errorCode: 'empty',
        localizedMessage: ERROR_MESSAGES[lang].empty,
        characterCount: charCount,
        exceedsGscLimit: false,
      },
    };
  }

  if (exceedsGscLimit) {
    return {
      compiled: null,
      validation: {
        isValid: false,
        errorCode: 'length_exceeded',
        localizedMessage: ERROR_MESSAGES[lang].length_exceeded,
        characterCount: charCount,
        exceedsGscLimit: true,
      },
    };
  }

  const incompatible = detectRe2IncompatibleFeature(pattern);
  if (incompatible) {
    return {
      compiled: null,
      validation: {
        isValid: false,
        errorCode: incompatible,
        localizedMessage: ERROR_MESSAGES[lang][incompatible],
        characterCount: charCount,
        exceedsGscLimit: false,
      },
    };
  }

  try {
    const flags = options?.caseInsensitive ? RE2JS.CASE_INSENSITIVE : 0;
    const compiled = RE2JS.compile(pattern, flags);
    return {
      compiled,
      validation: {
        isValid: true,
        characterCount: charCount,
        exceedsGscLimit: false,
      },
    };
  } catch (err) {
    const rawError = err instanceof Error ? err.message : String(err);
    return {
      compiled: null,
      validation: {
        isValid: false,
        errorCode: 'syntax',
        rawError,
        localizedMessage: `${ERROR_MESSAGES[lang].syntax} (${rawError})`,
        characterCount: charCount,
        exceedsGscLimit: false,
      },
    };
  }
}

export function validateRe2Pattern(
  pattern: string,
  lang: Language = 'pt',
  caseInsensitive = false
): Re2ValidationResult {
  return compileRe2Pattern(pattern, { lang, caseInsensitive }).validation;
}

/**
 * Executes browser-local RE2 testing against multiline Search Console query lists.
 * Uses `matcher(line).find()` to mirror Search Console's partial-match-by-default behavior
 * unless anchored with `^` / `$`, and defaults to case-insensitive matching (GSC default)
 * unless overridden via `(?-i)` or explicit option.
 */
export function executeRe2Test(
  pattern: string,
  queriesInput: string,
  options?: {
    caseInsensitive?: boolean;
    invertMatch?: boolean;
    fullMatchOnly?: boolean;
    lang?: Language;
  }
): Re2TestExecutionResult {
  const lang: Language = options?.lang || 'pt';
  const rawLines = queriesInput.split(/\r?\n/);
  const queries: string[] = [];
  let blankLinesIgnored = 0;

  for (const raw of rawLines) {
    const trimmed = raw.trim();
    if (trimmed.length === 0) {
      blankLinesIgnored += 1;
    } else {
      queries.push(trimmed);
    }
  }

  const { compiled, validation } = compileRe2Pattern(pattern, {
    caseInsensitive: options?.caseInsensitive ?? true,
    lang,
  });

  if (!compiled || !validation.isValid) {
    return {
      validation,
      totalQueries: queries.length,
      matchedQueries: [],
      unmatchedQueries: [],
      matchCount: 0,
      unmatchedCount: 0,
      matchPercentage: 0,
      blankLinesIgnored,
    };
  }

  const matchedQueries: string[] = [];
  const unmatchedQueries: string[] = [];

  for (const query of queries) {
    const matcher = compiled.matcher(query);
    const rawMatched = options?.fullMatchOnly ? matcher.matches() : matcher.find();
    const effectiveMatch = options?.invertMatch ? !rawMatched : rawMatched;

    if (effectiveMatch) {
      matchedQueries.push(query);
    } else {
      unmatchedQueries.push(query);
    }
  }

  const totalQueries = queries.length;
  const matchCount = matchedQueries.length;
  const unmatchedCount = unmatchedQueries.length;
  const matchPercentage = totalQueries > 0 ? (matchCount / totalQueries) * 100 : 0;

  return {
    validation,
    totalQueries,
    matchedQueries,
    unmatchedQueries,
    matchCount,
    unmatchedCount,
    matchPercentage,
    blankLinesIgnored,
  };
}
