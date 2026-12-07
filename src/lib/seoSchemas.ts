import { Language } from '../i18n/types';
import { TRANSLATIONS } from '../i18n/translations';
import { HOME_COMMERCIAL_CONTENT } from '../i18n/homeCommercial';
import { ROUTES_BY_LANG } from '../i18n/routes';
import { USA_AGENCY_DATA } from '../i18n/usaAgencyData';
import { GSC_REGEX_CONTENT_BY_LANG } from '../i18n/gscRegex';
import { FREE_AUDIT_CONTENT_BY_LANG } from '../i18n/freeAudit';
import { SITE_CONFIG } from '../data/siteData';

const DOMAIN = 'https://auditoriaseo.com.br';
const ORGANIZATION_ID = `${DOMAIN}/#organization`;

const PROVIDER_ENTITY = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Auditoria SEO',
  url: DOMAIN,
  telephone: '+55-19-98933-2087',
  email: SITE_CONFIG.commercialEmail,
  logo: {
    '@type': 'ImageObject',
    url: `${DOMAIN}/icon-512.png`,
  },
  sameAs: [SITE_CONFIG.whatsappBaseUrl, SITE_CONFIG.googleMapsProfileUrl],
};

export function buildHomeJsonLd(lang: Language, canonicalUrl: string): Record<string, unknown> {
  const t = TRANSLATIONS[lang];
  const c = HOME_COMMERCIAL_CONTENT[lang];

  const catalogServices = [
    ...c.auditsSection.items.map((item) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: item.name,
        description: item.positioning,
      },
    })),
    ...c.plansSection.plans.map((plan) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: plan.name,
        description: plan.description,
      },
    })),
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Auditoria SEO',
    url: canonicalUrl,
    inLanguage: lang === 'pt' ? 'pt-BR' : lang,
    logo: `${DOMAIN}/icon-512.png`,
    image: `${DOMAIN}/og-image.png`,
    description: t.meta.homeDescription,
    telephone: '+55-19-98933-2087',
    areaServed: lang === 'pt' ? 'BR' : ['BR', 'PY', 'AR', 'CL'],
    hasMap: SITE_CONFIG.googleMapsProfileUrl,
    founder: {
      '@type': 'Person',
      name: c.methodology.specialistName,
      jobTitle: c.methodology.specialistRole,
    },
    sameAs: [SITE_CONFIG.whatsappBaseUrl, SITE_CONFIG.googleMapsProfileUrl],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${c.auditsSection.title} & ${c.plansSection.title}`,
      itemListElement: catalogServices,
    },
  };
}

export function buildLocalSeoJsonLd(lang: Language, canonicalUrl: string): Record<string, unknown> {
  const t = TRANSLATIONS[lang];
  const serviceName =
    lang === 'es'
      ? 'SEO Local y Optimización del Perfil de Empresa en Google'
      : lang === 'en'
      ? 'Local SEO & Google Business Profile Optimization'
      : 'SEO Local e Otimização do Perfil da Empresa no Google';

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    serviceType: 'Local SEO, Google Maps Optimization & Google Business Profile Management',
    url: canonicalUrl,
    inLanguage: lang === 'pt' ? 'pt-BR' : lang,
    provider: {
      ...PROVIDER_ENTITY,
      hasMap: SITE_CONFIG.googleMapsProfileUrl,
    },
    areaServed: lang === 'pt' ? 'BR' : ['BR', 'PY', 'AR', 'CL'],
    description: t.meta.localSeoDescription,
  };
}

export function buildGoogleAdsJsonLd(lang: Language, canonicalUrl: string): Record<string, unknown> {
  const t = TRANSLATIONS[lang];
  const gData = t.googleAdsPage;
  const serviceName =
    lang === 'es'
      ? 'Estructuración Profesional de Campañas en Google Ads'
      : lang === 'en'
      ? 'Professional Google Ads Campaign Structuring'
      : 'Estruturação Profissional de Campanhas no Google Ads';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: serviceName,
        serviceType: 'Google Ads Campaign Setup & Conversion Tracking',
        url: canonicalUrl,
        inLanguage: lang === 'pt' ? 'pt-BR' : lang,
        provider: PROVIDER_ENTITY,
        areaServed: lang === 'pt' ? 'BR' : ['BR', 'PY', 'AR', 'CL'],
        description: t.meta.googleAdsDescription,
      },
      {
        '@type': 'FAQPage',
        mainEntity: gData.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function buildModernizationJsonLd(
  lang: Language,
  canonicalUrl: string
): Record<string, unknown> {
  const t = TRANSLATIONS[lang];
  const pData = t.modernizationPage;
  const serviceName =
    lang === 'es'
      ? 'Modernización, Reconstrucción y Alojamiento de Sitios Web'
      : lang === 'en'
      ? 'Website Modernization, Rebuilding & Cloudflare Edge Hosting'
      : 'Modernização, Reconstrução e Hospedagem de Sites';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: serviceName,
        serviceType: 'Website Modernization, Migration & Performance Optimization',
        url: canonicalUrl,
        inLanguage: lang === 'pt' ? 'pt-BR' : lang,
        provider: PROVIDER_ENTITY,
        areaServed: ['BR', 'PY', 'AR', 'CL'],
        description: t.meta.modernizationDescription,
      },
      {
        '@type': 'FAQPage',
        mainEntity: pData.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function buildBlogListJsonLd(lang: Language, canonicalUrl: string): Record<string, unknown> {
  const t = TRANSLATIONS[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: t.meta.blogTitle,
    description: t.meta.blogDescription,
    url: canonicalUrl,
    inLanguage: lang === 'pt' ? 'pt-BR' : lang,
    publisher: PROVIDER_ENTITY,
  };
}

export function buildUsaAgencyJsonLd(lang: Language, canonicalUrl: string): Record<string, unknown> {
  const data = USA_AGENCY_DATA[lang];
  const homeRel = ROUTES_BY_LANG[lang].home;
  const homeUrl = `${DOMAIN}${homeRel === '/' ? '' : homeRel}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...PROVIDER_ENTITY,
        sameAs: [SITE_CONFIG.googleMapsProfileUrl],
        founder: {
          '@id': `${DOMAIN}/#person-wesley-vieira`,
        },
      },
      {
        '@type': 'Person',
        '@id': `${DOMAIN}/#person-wesley-vieira`,
        name: data.specialist.name,
        jobTitle: data.specialist.role,
        worksFor: {
          '@id': ORGANIZATION_ID,
        },
        url: canonicalUrl,
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: data.meta.title,
        description: data.meta.description,
        inLanguage: data.meta.htmlLang,
        isPartOf: {
          '@type': 'WebSite',
          url: DOMAIN,
          name: 'Auditoria SEO',
        },
        about: {
          '@id': `${canonicalUrl}#service`,
        },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${DOMAIN}/images/usa/og-seo-agency-usa.jpg`,
          width: 1200,
          height: 630,
        },
      },
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: data.meta.serviceName,
        serviceType: data.meta.serviceType,
        url: canonicalUrl,
        inLanguage: data.meta.htmlLang,
        description: data.meta.schemaDescription,
        provider: {
          '@id': ORGANIZATION_ID,
        },
        areaServed: {
          '@type': 'Country',
          name: 'United States',
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: data.services.title,
          itemListElement: data.services.items.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.name,
              description: service.description,
            },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: data.meta.breadcrumbHome,
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: data.meta.breadcrumbCurrent,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: data.faq.items.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function buildGscRegexJsonLd(lang: Language, canonicalUrl: string): Record<string, unknown> {
  const data = GSC_REGEX_CONTENT_BY_LANG[lang];
  const homeRel = ROUTES_BY_LANG[lang].home;
  const homeUrl = `${DOMAIN}${homeRel === '/' ? '' : homeRel}`;
  const blogUrl = `${DOMAIN}${ROUTES_BY_LANG[lang].blog}`;
  const ogImageUrl = `${DOMAIN}${data.hero.coverImage.src}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...PROVIDER_ENTITY,
        sameAs: [SITE_CONFIG.whatsappBaseUrl, SITE_CONFIG.googleMapsProfileUrl],
      },
      {
        '@type': 'Person',
        '@id': `${DOMAIN}/#person-wesley-vieira`,
        name: data.authorBox.name,
        jobTitle: data.authorBox.role,
        worksFor: {
          '@id': ORGANIZATION_ID,
        },
        sameAs: [
          'https://www.instagram.com/wesley.google_ads/',
          'https://www.linkedin.com/in/wesley-vieira-1907572b9',
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: data.meta.title,
        description: data.meta.description,
        inLanguage: data.htmlLang,
        isPartOf: {
          '@type': 'WebSite',
          url: DOMAIN,
          name: 'Auditoria SEO',
        },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: ogImageUrl,
          width: data.hero.coverImage.width,
          height: data.hero.coverImage.height,
        },
      },
      {
        '@type': 'TechArticle',
        '@id': `${canonicalUrl}#article`,
        headline: data.hero.h1,
        description: data.meta.description,
        image: ogImageUrl,
        inLanguage: data.htmlLang,
        datePublished: data.meta.publishedAt,
        dateModified: data.meta.updatedAt,
        url: canonicalUrl,
        mainEntityOfPage: {
          '@id': `${canonicalUrl}#webpage`,
        },
        author: {
          '@id': `${DOMAIN}/#person-wesley-vieira`,
        },
        publisher: {
          '@id': ORGANIZATION_ID,
        },
      },
      {
        '@type': 'WebApplication',
        '@id': `${canonicalUrl}#tool`,
        name: data.meta.schemaAppName,
        description: data.meta.schemaAppDescription,
        url: canonicalUrl,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        isAccessibleForFree: true,
        inLanguage: data.htmlLang,
        creator: {
          '@id': ORGANIZATION_ID,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: data.meta.breadcrumbHome,
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: data.meta.breadcrumbBlog,
            item: blogUrl,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: data.meta.breadcrumbCurrent,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: data.sections.faqSection.items.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function buildFreeAuditJsonLd(lang: Language, canonicalUrl: string): Record<string, unknown> {
  const data = FREE_AUDIT_CONTENT_BY_LANG[lang];
  const homeRel = ROUTES_BY_LANG[lang].home;
  const homeUrl = `${DOMAIN}${homeRel === '/' ? '' : homeRel}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      PROVIDER_ENTITY,
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: data.meta.title,
        description: data.meta.description,
        inLanguage: data.htmlLang,
        isPartOf: {
          '@type': 'WebSite',
          url: DOMAIN,
          name: 'Auditoria SEO',
        },
        about: {
          '@id': `${canonicalUrl}#tool`,
        },
      },
      {
        '@type': 'WebApplication',
        '@id': `${canonicalUrl}#tool`,
        name: data.meta.schemaAppName,
        description: data.meta.schemaAppDescription,
        url: canonicalUrl,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'BRL',
        },
        inLanguage: data.htmlLang,
        creator: {
          '@id': ORGANIZATION_ID,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: data.meta.breadcrumbHome,
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: data.meta.breadcrumbCurrent,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: data.editorial.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}


