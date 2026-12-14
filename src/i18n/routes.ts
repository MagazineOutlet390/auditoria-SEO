import { Language, RouteMapping } from './types';

import { hasArticleTranslation } from '../lib/blogArticles/manifest';

export const ROUTES_BY_LANG: Record<Language, RouteMapping> = {
  pt: {
    home: '/',
    localSeo: '/seo-local',
    seoServices: '/',
    googleAds: '/google-ads',
    modernization: '/modernizacao-sites',
    blog: '/blog',
    blogPost: '/blog/:slug',
    usaAgency: '/agencia-seo-eua',
    gscRegex: '/regex-google-search-console',
    freeAudit: '/ferramentas/auditoria-seo-gratuita',
    validator: '/ferramentas/validador-seo-internacional',
  },
  es: {
    home: '/es',
    localSeo: '/es/seo-local',
    seoServices: '/es',
    googleAds: '/es/google-ads',
    modernization: '/es/modernizacion-sitios',
    blog: '/es/blog',
    blogPost: '/es/blog/:slug',
    usaAgency: '/es/agencia-seo-estados-unidos',
    gscRegex: '/es/regex-google-search-console',
    freeAudit: '/es/herramientas/auditoria-seo-gratuita',
    validator: '/es/herramientas/validador-seo-internacional',
  },
  en: {
    home: '/en',
    localSeo: '/en/local-seo',
    seoServices: '/en',
    googleAds: '/en/google-ads',
    modernization: '/en/site-modernization',
    blog: '/en/blog',
    blogPost: '/en/blog/:slug',
    usaAgency: '/en/seo-agency-usa',
    gscRegex: '/en/google-search-console-regex',
    freeAudit: '/en/tools/free-seo-audit',
    validator: '/en/tools/international-seo-validator',
  },
};

/**
 * Detect language from current pathname
 */
export function getLanguageFromPathname(pathname: string): Language {
  if (pathname === '/es' || pathname.startsWith('/es/')) {
    return 'es';
  }
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return 'en';
  }
  return 'pt';
}

function isKnownRoutePathname(pathname: string): boolean {
  const clean = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return (
    clean === '' ||
    clean === '/' ||
    clean === '/es' ||
    clean === '/en' ||
    clean === '/servicos-seo' ||
    clean === '/es/servicios-seo' ||
    clean === '/en/seo-services' ||
    Object.values(ROUTES_BY_LANG).some(routes => routes.validator === clean) ||
    clean === '/seo-local' ||
    clean === '/es/seo-local' ||
    clean === '/en/local-seo' ||
    clean === '/google-ads' ||
    clean === '/es/google-ads' ||
    clean === '/en/google-ads' ||
    clean === '/modernizacao-sites' ||
    clean === '/es/modernizacion-sitios' ||
    clean === '/en/site-modernization' ||
    clean === '/agencia-seo-eua' ||
    clean === '/es/agencia-seo-estados-unidos' ||
    clean === '/en/seo-agency-usa' ||
    clean === '/blog' ||
    clean === '/es/blog' ||
    clean === '/en/blog' ||
    clean === '/regex-google-search-console' ||
    clean === '/es/regex-google-search-console' ||
    clean === '/en/google-search-console-regex' ||
    clean === '/ferramentas/auditoria-seo-gratuita' ||
    clean === '/es/herramientas/auditoria-seo-gratuita' ||
    clean === '/en/tools/free-seo-audit' ||
    /^\/blog\/[^/]+$/.test(clean) ||
    /^\/es\/blog\/[^/]+$/.test(clean) ||
    /^\/en\/blog\/[^/]+$/.test(clean)
  );
}

/**
 * Find route key (e.g. 'home', 'localSeo', etc.) for a given pathname
 */
export function getRouteKeyFromPathname(pathname: string): keyof RouteMapping {
  // Normalize trailing slash (unless root)
  const clean = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

  if (
    clean === '' ||
    clean === '/' ||
    clean === '/es' ||
    clean === '/en' ||
    clean === '/servicos-seo' ||
    clean === '/es/servicios-seo' ||
    clean === '/en/seo-services'
  ) {
    return 'home';
  }

  if (Object.values(ROUTES_BY_LANG).some(routes => routes.validator === clean)) return 'validator';

  if (
    clean === '/seo-local' ||
    clean === '/es/seo-local' ||
    clean === '/en/local-seo'
  ) {
    return 'localSeo';
  }

  if (
    clean === '/google-ads' ||
    clean === '/es/google-ads' ||
    clean === '/en/google-ads'
  ) {
    return 'googleAds';
  }

  if (
    clean === '/modernizacao-sites' ||
    clean === '/es/modernizacion-sitios' ||
    clean === '/en/site-modernization'
  ) {
    return 'modernization';
  }

  if (
    clean === '/agencia-seo-eua' ||
    clean === '/es/agencia-seo-estados-unidos' ||
    clean === '/en/seo-agency-usa'
  ) {
    return 'usaAgency';
  }

  if (
    clean === '/regex-google-search-console' ||
    clean === '/es/regex-google-search-console' ||
    clean === '/en/google-search-console-regex'
  ) {
    return 'gscRegex';
  }

  if (
    clean === '/ferramentas/auditoria-seo-gratuita' ||
    clean === '/es/herramientas/auditoria-seo-gratuita' ||
    clean === '/en/tools/free-seo-audit'
  ) {
    return 'freeAudit';
  }

  if (clean === '/blog' || clean === '/es/blog' || clean === '/en/blog') {
    return 'blog';
  }

  if (
    /^\/blog\/[^/]+$/.test(clean) ||
    /^\/es\/blog\/[^/]+$/.test(clean) ||
    /^\/en\/blog\/[^/]+$/.test(clean)
  ) {
    return 'blogPost';
  }

  return 'home';
}

/**
 * Given a current pathname and a target language, compute the equivalent target pathname
 */
export function getEquivalentPath(currentPathname: string, targetLang: Language): string {
  if (!isKnownRoutePathname(currentPathname)) {
    return ROUTES_BY_LANG[targetLang].home;
  }

  const currentLang = getLanguageFromPathname(currentPathname);
  if (currentLang === targetLang) {
    return currentPathname;
  }

  const routeKey = getRouteKeyFromPathname(currentPathname);

  // If blog post, map or keep slug
  if (routeKey === 'blogPost') {
    const segments = currentPathname.split('/').filter(Boolean);
    const slug = segments[segments.length - 1];
    if (targetLang !== 'pt' && !hasArticleTranslation(slug, targetLang)) {
      return ROUTES_BY_LANG[targetLang].blog;
    }
    return ROUTES_BY_LANG[targetLang].blog + '/' + slug;
  }

  return ROUTES_BY_LANG[targetLang][routeKey];
}

/**
 * Generate hreflang alternates array for the current pathname
 */
export function getHreflangs(currentPathname: string, domain: string = 'https://auditoriaseo.com.br'): Array<{ lang: string; href: string }> {
  const routeKey = getRouteKeyFromPathname(currentPathname);

  if (routeKey === 'usaAgency') {
    return [
      { lang: 'en-US', href: `${domain}${ROUTES_BY_LANG.en.usaAgency}` },
      { lang: 'pt-BR', href: `${domain}${ROUTES_BY_LANG.pt.usaAgency}` },
      { lang: 'es', href: `${domain}${ROUTES_BY_LANG.es.usaAgency}` },
      { lang: 'x-default', href: `${domain}${ROUTES_BY_LANG.en.usaAgency}` },
    ];
  }

  if (routeKey === 'blogPost') {
    const segments = currentPathname.split('/').filter(Boolean);
    const slug = segments[segments.length - 1];
    return [
      { lang: 'pt-BR', href: `${domain}/blog/${slug}` },
      { lang: 'es', href: `${domain}/es/blog/${slug}` },
      { lang: 'en', href: `${domain}/en/blog/${slug}` },
      { lang: 'x-default', href: `${domain}/blog/${slug}` },
    ];
  }

  return [
    { lang: 'pt-BR', href: `${domain}${ROUTES_BY_LANG.pt[routeKey] === '/' ? '' : ROUTES_BY_LANG.pt[routeKey]}` },
    { lang: 'es', href: `${domain}${ROUTES_BY_LANG.es[routeKey]}` },
    { lang: routeKey === 'validator' ? 'en-US' : 'en', href: `${domain}${ROUTES_BY_LANG.en[routeKey]}` },
    { lang: 'x-default', href: `${domain}${ROUTES_BY_LANG.pt[routeKey] === '/' ? '' : ROUTES_BY_LANG.pt[routeKey]}` },
  ];
}
