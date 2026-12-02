import type { Language } from '../types';

export interface GscEditorialSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeExamples?: Array<{ label: string; code: string; note?: string }>;
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

export interface GscPrintMetadata {
  id: 'print1' | 'print2' | 'print3';
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface GscRegexPageContent {
  lang: Language;
  htmlLang: string;
  ogLocale: string;
  ogLocaleAlternates: string[];
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogImageAlt: string;
    breadcrumbHome: string;
    breadcrumbBlog: string;
    breadcrumbCurrent: string;
    publishedAt: string;
    updatedAt: string;
    schemaAppName: string;
    schemaAppDescription: string;
  };
  hero: {
    kicker: string;
    h1: string;
    subtitle: string;
    authorPrefix: string;
    updatedLabel: string;
    readingTimeLabel: string;
    coverImage: {
      src: string;
      width: number;
      height: number;
      alt: string;
    };
    introParagraphs: string[];
    tocTitle: string;
  };
  generatorSection: {
    id: string;
    heading: string;
    lead: string;
    quickStepsTitle: string;
    quickSteps: string[];
  };
  sections: {
    whatIsRegex: GscEditorialSection;
    howToUse: GscEditorialSection;
    re2Engine: GscEditorialSection;
    asciiUnicodeAccents: GscEditorialSection;
    longTailVsLength: GscEditorialSection;
    commercialOpportunities: GscEditorialSection;
    contentOpportunities: GscEditorialSection;
    brandedVsNonBranded: GscEditorialSection;
    urlAnalysis: GscEditorialSection;
    librarySection: {
      id: string;
      heading: string;
      lead: string;
    };
    testerSection: {
      id: string;
      heading: string;
      lead: string;
    };
    postMiningGrowth: GscEditorialSection;
    prioritizationMatrix: GscEditorialSection;
    cannibalizationMapping: GscEditorialSection;
    calculatorSection: {
      id: string;
      heading: string;
      lead: string;
    };
    videoSection: {
      id: string;
      heading: string;
      lead: string;
      videoTitle: string;
      attributionNote: string;
      timestampsHeading: string;
      timestampsSummaryNote: string;
      timestamps: Array<{ time: string; label: string }>;
      watchOnYoutubeLabel: string;
      playButtonLabel: string;
    };
    limitationsAndMistakes: GscEditorialSection;
    faqSection: {
      id: string;
      heading: string;
      lead: string;
      items: Array<{ question: string; answer: string }>;
    };
    referencesSection: {
      id: string;
      heading: string;
      lead: string;
      items: Array<{ title: string; source: string; url: string; note: string }>;
    };
  };
  prints: {
    zoomLabel: string;
    closeLabel: string;
    print1: GscPrintMetadata;
    print2: GscPrintMetadata;
    print3: GscPrintMetadata;
  };
  authorBox: {
    heading: string;
    name: string;
    role: string;
    bio: string;
  };
  contextualCta: {
    kicker: string;
    heading: string;
    description: string;
    primaryLabel: string;
    secondaryLabel: string;
    secondaryRouteKey: 'localSeo' | 'usaAgency';
  };
  relatedLinks: {
    heading: string;
    items: Array<{ title: string; description: string; to: string }>;
  };
}
