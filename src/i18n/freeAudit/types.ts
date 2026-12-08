export interface FreeAuditPageContent {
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
    breadcrumbTools: string;
    breadcrumbCurrent: string;
    schemaAppName: string;
    schemaAppDescription: string;
  };
  hero: {
    kicker: string;
    h1: string;
    subtitle: string;
    ctaButtonLabel: string;
    scopeNoteTitle: string;
    scopeNoteBody: string;
  };
  tool: {
    formTitle: string;
    urlLabel: string;
    urlPlaceholder: string;
    urlHint: string;
    submitButton: string;
    analyzingButton: string;
    singlePageRule: string;
    previewDisabledTitle: string;
    previewDisabledBody: string;
    previewEndpointLabel: string;
    emptyStateTitle: string;
    emptyStateBody: string;
    loadingLabel: string;
    turnstile: {
      label: string;
      pendingHint: string;
      verifiedHint: string;
      disabledPreviewNotice: string;
      missingKeyNotice: string;
      requiredError: string;
      widgetError: string;
      resetNotice: string;
    };
    validationErrors: {
      empty: string;
      protocol: string;
      invalid: string;
      private_host: string;
    };
    apiErrors: {
      API_NOT_CONFIGURED: string;
      TURNSTILE_REQUIRED: string;
      INVALID_URL: string;
      TIMEOUT: string;
      NETWORK: string;
      HTTP_ERROR: string;
      INVALID_RESPONSE: string;
    };
  };
  results: {
    heading: string;
    analyzedLabel: string;
    charactersUnit: string;
    emptyFieldLabel: string;
    missingInHtmlLabel: string;
    noRedirectsLabel: string;
    redirectCountLabel: string;
    titleMetaGuidance: string;
    http200Note: string;
    redirectDestinationPrefix: string;
    redirectDestinationSuffix: string;
    redirectDestinationFallbackNote: string;
    canonicalElsewhereNote: string;
    h1NoneLabel: string;
    h1SingleLabel: string;
    multipleH1Note: string;
    multipleH1Guidance: string;
    h1CountUnavailableLabel: string;
    h1PartialListTemplate: string;
    h1PartialEmptyTemplate: string;
    htmlPartialNotice: string;
    missingInPartialHtmlLabel: string;
    htmlUnavailableTitle: string;
    htmlUnavailableReasonLabel: string;
    htmlUnavailableFallbackReason: string;
    htmlUnavailableNote: string;
    fields: {
      httpStatus: string;
      finalUrl: string;
      redirects: string;
      title: string;
      metaDescription: string;
      canonical: string;
      metaRobots: string;
      xRobotsTag: string;
      h1: string;
    };
    proAuditCta: {
      eyebrow: string;
      heading: string;
      description: string;
      primaryLinkLabel: string;
      secondaryLinkLabel: string;
      whatsappMessage?: string;
    };
  };
  editorial: {
    whatWeCheckTitle: string;
    whatWeCheckLead: string;
    checks: Array<{
      signal: string;
      summary: string;
      whyItMatters: string;
    }>;
    scopeTitle: string;
    scopeLead: string;
    scopeComparison: {
      freeLabel: string;
      freeItems: string[];
      proLabel: string;
      proItems: string[];
    };
    faqTitle: string;
    faqLead: string;
    faqs: Array<{
      question: string;
      answer: string;
    }>;
  };
  footerLabel: string;
}
