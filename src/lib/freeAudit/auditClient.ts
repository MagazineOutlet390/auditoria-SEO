import {
  AuditApiConfig,
  FreeAuditError,
  FreeAuditResult,
  RedirectHop,
  TurnstileConfig,
  UrlValidationResult,
} from './types';

export const SEO_AUDIT_TURNSTILE_ACTION = 'seo_audit' as const;

const PRIVATE_OR_LOCAL_HOSTNAME_RE =
  /^(localhost|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+|0\.0\.0\.0|\[::1?\]|::1)$/i;

function readRawAuditApiEnv(): string {
  const fromImportMeta =
    typeof import.meta !== 'undefined' &&
    typeof import.meta.env !== 'undefined' &&
    typeof import.meta.env.VITE_SEO_AUDIT_API_URL === 'string'
      ? import.meta.env.VITE_SEO_AUDIT_API_URL
      : '';

  if (fromImportMeta.trim()) {
    return fromImportMeta.trim();
  }

  const fromProcess =
    typeof process !== 'undefined' &&
    typeof process.env !== 'undefined' &&
    typeof process.env.VITE_SEO_AUDIT_API_URL === 'string'
      ? process.env.VITE_SEO_AUDIT_API_URL
      : '';

  return fromProcess.trim();
}

export function normalizeAuditApiBaseUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  try {
    const parsed = new URL(trimmed);
    const isLocalHttp =
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1');

    if (parsed.protocol !== 'https:' && !isLocalHttp) {
      return '';
    }

    const cleanPathname = parsed.pathname.replace(/\/+$/, '');
    return `${parsed.origin}${cleanPathname}`;
  } catch {
    return '';
  }
}

export function getAuditApiConfig(overrideBaseUrl?: string): AuditApiConfig {
  const raw = typeof overrideBaseUrl === 'string' ? overrideBaseUrl : readRawAuditApiEnv();
  const apiBaseUrl = normalizeAuditApiBaseUrl(raw);
  const isConfigured = Boolean(apiBaseUrl);

  return {
    apiBaseUrl,
    endpointUrl: isConfigured ? `${apiBaseUrl}/v1/audit` : '',
    isConfigured,
  };
}

function readRawTurnstileSiteKeyEnv(): string {
  const fromImportMeta =
    typeof import.meta !== 'undefined' &&
    typeof import.meta.env !== 'undefined' &&
    typeof import.meta.env.VITE_SEO_AUDIT_TURNSTILE_SITE_KEY === 'string'
      ? import.meta.env.VITE_SEO_AUDIT_TURNSTILE_SITE_KEY
      : '';

  if (fromImportMeta.trim()) {
    return fromImportMeta.trim();
  }

  const fromProcess =
    typeof process !== 'undefined' &&
    typeof process.env !== 'undefined' &&
    typeof process.env.VITE_SEO_AUDIT_TURNSTILE_SITE_KEY === 'string'
      ? process.env.VITE_SEO_AUDIT_TURNSTILE_SITE_KEY
      : '';

  return fromProcess.trim();
}

export function normalizeTurnstileSiteKey(rawKey: string): string {
  const trimmed = rawKey.trim();
  if (!trimmed) return '';

  // Reject unreplaced placeholders such as <CHAVE DO SITE> or <SITE_KEY>
  if (/^<[^>]+>$/.test(trimmed)) {
    return '';
  }

  const upper = trimmed.toUpperCase();
  if (
    upper === 'CHAVE_DO_SITE' ||
    upper === 'CHAVE DO SITE' ||
    upper === 'YOUR_SITE_KEY'
  ) {
    return '';
  }

  if (/\s/.test(trimmed)) {
    return '';
  }

  return trimmed;
}

export function getTurnstileConfig(overrideSiteKey?: string): TurnstileConfig {
  const raw =
    typeof overrideSiteKey === 'string' ? overrideSiteKey : readRawTurnstileSiteKeyEnv();
  const siteKey = normalizeTurnstileSiteKey(raw);

  return {
    siteKey,
    action: SEO_AUDIT_TURNSTILE_ACTION,
    isConfigured: Boolean(siteKey),
  };
}

export function validateAuditTargetUrl(rawInput: string): UrlValidationResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { valid: false, reason: 'empty' };
  }

  if (/\s/.test(trimmed)) {
    return { valid: false, reason: 'invalid' };
  }

  const hasExplicitScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
  if (hasExplicitScheme && !/^https?:\/\//i.test(trimmed)) {
    return { valid: false, reason: 'protocol' };
  }

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { valid: false, reason: 'protocol' };
    }

    const hostname = parsed.hostname.toLowerCase();
    if (PRIVATE_OR_LOCAL_HOSTNAME_RE.test(hostname) || hostname.endsWith('.local')) {
      return { valid: false, reason: 'private_host' };
    }

    if (!hostname.includes('.') || hostname.startsWith('.') || hostname.endsWith('.')) {
      return { valid: false, reason: 'invalid' };
    }

    return {
      valid: true,
      normalizedUrl: parsed.toString(),
    };
  } catch {
    return { valid: false, reason: 'invalid' };
  }
}

function asNullableText(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function asNullableNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return Math.trunc(value);
  }
  if (typeof value === 'string' && /^\d{3}$/.test(value.trim())) {
    return Number.parseInt(value.trim(), 10);
  }
  return null;
}

function parseH1List(rawH1: unknown, rawH1s?: unknown): string[] {
  const source = rawH1s !== undefined ? rawH1s : rawH1;
  if (typeof source === 'string') {
    const trimmed = source.trim();
    return trimmed ? [trimmed] : [];
  }
  if (Array.isArray(source)) {
    return source
      .map((item) => (typeof item === 'string' ? item.trim() : ''))
      .filter((item) => item.length > 0);
  }
  return [];
}

function parseRedirects(rawRedirects: unknown): RedirectHop[] {
  if (!Array.isArray(rawRedirects)) return [];
  const hops: RedirectHop[] = [];

  for (const entry of rawRedirects) {
    if (typeof entry === 'string') {
      const trimmed = entry.trim();
      if (trimmed) {
        hops.push({ url: trimmed, status: null });
      }
      continue;
    }

    if (entry && typeof entry === 'object') {
      const record = entry as Record<string, unknown>;
      const url = asNullableText(record.url ?? record.to ?? record.location ?? record.targetUrl);
      const status = asNullableNumber(record.status ?? record.httpStatus ?? record.statusCode);
      if (url) {
        hops.push({ url, status });
      }
    }
  }

  return hops;
}

export function normalizeAuditApiResponse(
  payload: unknown,
  requestedUrl: string
): FreeAuditResult {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new FreeAuditError('INVALID_RESPONSE', 'Unexpected audit API payload structure.');
  }

  const root = payload as Record<string, unknown>;
  const data =
    root.data && typeof root.data === 'object' && !Array.isArray(root.data)
      ? (root.data as Record<string, unknown>)
      : root;

  return {
    requestedUrl,
    httpStatus: asNullableNumber(
      data.httpStatus ?? data.http_status ?? data.status ?? data.statusCode ?? data.status_code
    ),
    httpStatusText: asNullableText(data.httpStatusText ?? data.http_status_text ?? data.statusText),
    finalUrl: asNullableText(data.finalUrl ?? data.final_url ?? data.url),
    redirects: parseRedirects(
      data.redirects ?? data.redirectChain ?? data.redirect_chain ?? data.hops
    ),
    title: asNullableText(data.title ?? data.pageTitle ?? data.page_title),
    metaDescription: asNullableText(
      data.metaDescription ?? data.meta_description ?? data.description
    ),
    canonical: asNullableText(data.canonical ?? data.canonicalUrl ?? data.canonical_url),
    metaRobots: asNullableText(data.metaRobots ?? data.meta_robots ?? data.robots),
    xRobotsTag: asNullableText(data.xRobotsTag ?? data.x_robots_tag ?? data.xRobots),
    h1: parseH1List(data.h1, data.h1s ?? data.headings_h1),
  };
}

export async function runSinglePageAudit(
  rawUrl: string,
  options: {
    turnstileToken: string;
    apiBaseUrlOverride?: string;
    timeoutMs?: number;
    signal?: AbortSignal;
  }
): Promise<FreeAuditResult> {
  const config = getAuditApiConfig(options?.apiBaseUrlOverride);
  if (!config.isConfigured || !config.endpointUrl) {
    throw new FreeAuditError(
      'API_NOT_CONFIGURED',
      'Public audit API endpoint is not configured in this preview environment.'
    );
  }

  const cleanToken = typeof options?.turnstileToken === 'string' ? options.turnstileToken.trim() : '';
  if (!cleanToken) {
    throw new FreeAuditError(
      'TURNSTILE_REQUIRED',
      'Turnstile verification token is required.'
    );
  }

  const validation = validateAuditTargetUrl(rawUrl);
  if (!validation.valid) {
    throw new FreeAuditError('INVALID_URL', `Invalid URL target (${validation.reason}).`);
  }

  const controller = new AbortController();
  const timeoutMs = options?.timeoutMs ?? 20000;
  let timedOut = false;

  const externalSignal = options?.signal;
  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  try {
    const response = await fetch(config.endpointUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        url: validation.normalizedUrl,
        turnstileToken: cleanToken,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new FreeAuditError(
        'HTTP_ERROR',
        `Audit API responded with HTTP ${response.status}.`,
        response.status
      );
    }

    let jsonBody: unknown;
    try {
      jsonBody = await response.json();
    } catch {
      throw new FreeAuditError('INVALID_RESPONSE', 'Audit API did not return valid JSON.');
    }

    return normalizeAuditApiResponse(jsonBody, validation.normalizedUrl);
  } catch (err) {
    if (err instanceof FreeAuditError) {
      throw err;
    }
    if (timedOut) {
      throw new FreeAuditError('TIMEOUT', 'Audit request timed out.');
    }
    throw new FreeAuditError('NETWORK', 'Network error contacting the audit API.');
  } finally {
    clearTimeout(timer);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }
}
