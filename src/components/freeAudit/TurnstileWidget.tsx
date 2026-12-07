import React, { useEffect, useRef } from 'react';
import { Language } from '../../i18n/types';

export interface TurnstileRenderOptions {
  sitekey: string;
  action?: string;
  language?: string;
  theme?: 'light' | 'dark' | 'auto';
  callback?: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
  'timeout-callback'?: () => void;
}

export interface TurnstileApi {
  render: (container: HTMLElement | string, options: TurnstileRenderOptions) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let turnstileScriptPromise: Promise<TurnstileApi> | null = null;

function mapLanguageToTurnstile(lang: Language): string {
  if (lang === 'pt') return 'pt-br';
  if (lang === 'es') return 'es';
  return 'en';
}

function loadTurnstileScript(): Promise<TurnstileApi> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.reject(new Error('Turnstile cannot load outside a browser context.'));
  }

  if (window.turnstile) {
    return Promise.resolve(window.turnstile);
  }

  if (turnstileScriptPromise) {
    return turnstileScriptPromise;
  }

  turnstileScriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src^="${TURNSTILE_SCRIPT_SRC}"]`
    );

    const handleLoad = () => {
      if (window.turnstile) {
        resolve(window.turnstile);
      } else {
        turnstileScriptPromise = null;
        reject(new Error('Turnstile API unavailable after script load.'));
      }
    };

    const handleError = () => {
      turnstileScriptPromise = null;
      reject(new Error('Failed to load Cloudflare Turnstile script.'));
    };

    if (existingScript) {
      existingScript.addEventListener('load', handleLoad, { once: true });
      existingScript.addEventListener('error', handleError, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.addEventListener('load', handleLoad, { once: true });
    script.addEventListener('error', handleError, { once: true });
    document.head.appendChild(script);
  });

  return turnstileScriptPromise;
}

export interface TurnstileWidgetProps {
  siteKey: string;
  action: string;
  language: Language;
  enabled: boolean;
  resetSignal: number;
  onTokenChange: (token: string | null) => void;
  onWidgetError?: () => void;
}

export const TurnstileWidget: React.FC<TurnstileWidgetProps> = ({
  siteKey,
  action,
  language,
  enabled,
  resetSignal,
  onTokenChange,
  onWidgetError,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);

  const onTokenChangeRef = useRef(onTokenChange);
  const onWidgetErrorRef = useRef(onWidgetError);

  useEffect(() => {
    onTokenChangeRef.current = onTokenChange;
  }, [onTokenChange]);

  useEffect(() => {
    onWidgetErrorRef.current = onWidgetError;
  }, [onWidgetError]);

  useEffect(() => {
    if (!enabled || !siteKey || typeof window === 'undefined') {
      return;
    }

    let cancelled = false;
    const containerEl = containerRef.current;
    if (!containerEl) return;

    const turnstileLang = mapLanguageToTurnstile(language);

    loadTurnstileScript()
      .then((api) => {
        if (cancelled || !containerRef.current) return;

        if (widgetIdRef.current !== null) {
          try {
            api.remove(widgetIdRef.current);
          } catch {
            // Ignore cleanup failure for removed widget
          }
          widgetIdRef.current = null;
        }

        const renderedId = api.render(containerRef.current, {
          sitekey: siteKey,
          action,
          language: turnstileLang,
          theme: 'light',
          callback: (token: string) => {
            onTokenChangeRef.current(token);
          },
          'expired-callback': () => {
            onTokenChangeRef.current(null);
          },
          'error-callback': () => {
            onTokenChangeRef.current(null);
            onWidgetErrorRef.current?.();
          },
          'timeout-callback': () => {
            onTokenChangeRef.current(null);
          },
        });

        widgetIdRef.current = renderedId;
      })
      .catch(() => {
        if (!cancelled) {
          onTokenChangeRef.current(null);
          onWidgetErrorRef.current?.();
        }
      });

    return () => {
      cancelled = true;
      onTokenChangeRef.current(null);
      if (widgetIdRef.current !== null && typeof window !== 'undefined' && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup failure on unmount
        }
        widgetIdRef.current = null;
      }
    };
  }, [enabled, siteKey, action, language]);

  useEffect(() => {
    if (resetSignal === 0) return;

    onTokenChangeRef.current(null);

    if (
      enabled &&
      widgetIdRef.current !== null &&
      typeof window !== 'undefined' &&
      window.turnstile
    ) {
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        // Ignore reset failure if widget was already torn down
      }
    }
  }, [resetSignal, enabled]);

  if (!enabled || !siteKey) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      data-testid="turnstile-widget-container"
      data-action={action}
      className="min-h-[65px] flex items-center"
    />
  );
};
