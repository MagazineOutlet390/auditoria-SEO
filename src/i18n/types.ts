export type Language = 'pt' | 'es' | 'en';

export interface RouteMapping {
  home: string;
  localSeo: string;
  seoServices: string;
  googleAds: string;
  modernization: string;
  blog: string;
  blogPost: string;
  usaAgency: string;
  gscRegex: string;
}

export interface NavLinkItem {
  name: string;
  path: string;
  isUsa?: boolean;
}
