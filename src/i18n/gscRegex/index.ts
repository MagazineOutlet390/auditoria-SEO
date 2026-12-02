import type { Language } from '../types';
import type { GscRegexPageContent } from './types';
import { GSC_REGEX_PT } from './pt';
import { GSC_REGEX_EN } from './en';
import { GSC_REGEX_ES } from './es';

export type { GscRegexPageContent, GscEditorialSection, GscPrintMetadata } from './types';

export const GSC_REGEX_CONTENT_BY_LANG: Record<Language, GscRegexPageContent> = {
  pt: GSC_REGEX_PT,
  en: GSC_REGEX_EN,
  es: GSC_REGEX_ES,
};
