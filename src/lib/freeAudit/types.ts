export interface RedirectHop {
  url: string;
  status: number | null;
}

export interface FreeAuditResult {
  requestedUrl: string;
  httpStatus: number | null;
  httpStatusText: string | null;
  finalUrl: string | null;
  redirectCount: number;
  redirects: RedirectHop[];
  hasHtml: boolean;
  isHtmlPartial: boolean;
  reason: string | null;
  title: string | null;
  metaDescription: string | null;
  canonical: string | null;
  metaRobots: string | null;
  xRobotsTag: string | null;
  h1Count: number | null;
  h1: string[];
}

export type UrlValidationErrorReason = 'empty' | 'protocol' | 'invalid' | 'private_host';

export type UrlValidationResult =
  | { valid: true; normalizedUrl: string }
  | { valid: false; reason: UrlValidationErrorReason };

export interface AuditApiConfig {
  apiBaseUrl: string;
  endpointUrl: string;
  isConfigured: boolean;
}

export interface TurnstileConfig {
  siteKey: string;
  action: 'seo_audit';
  isConfigured: boolean;
}

export type AuditRequestErrorCode =
  | 'API_NOT_CONFIGURED'
  | 'TURNSTILE_REQUIRED'
  | 'INVALID_URL'
  | 'TIMEOUT'
  | 'NETWORK'
  | 'HTTP_ERROR'
  | 'INVALID_RESPONSE';

export class FreeAuditError extends Error {
  public readonly code: AuditRequestErrorCode;
  public readonly statusCode?: number;

  constructor(code: AuditRequestErrorCode, message: string, statusCode?: number) {
    super(message);
    this.name = 'FreeAuditError';
    this.code = code;
    this.statusCode = statusCode;
  }
}
