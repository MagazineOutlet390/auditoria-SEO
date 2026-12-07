import { Language } from '../types';
import { FREE_AUDIT_PT } from './pt';
import { FREE_AUDIT_ES } from './es';
import { FREE_AUDIT_EN } from './en';
import { FreeAuditPageContent } from './types';

export type { FreeAuditPageContent } from './types';

export const FREE_AUDIT_CONTENT_BY_LANG: Record<Language, FreeAuditPageContent> = {
  pt: FREE_AUDIT_PT,
  es: FREE_AUDIT_ES,
  en: FREE_AUDIT_EN,
};
