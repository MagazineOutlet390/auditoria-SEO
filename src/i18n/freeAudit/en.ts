import { FreeAuditPageContent } from './types';

export const FREE_AUDIT_EN: FreeAuditPageContent = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  ogLocaleAlternates: ['pt_BR', 'es_ES'],
  meta: {
    title: 'Free SEO Audit Tool (Single-Page URL Inspector) | Auditoria SEO',
    description:
      'Analyze one page per query: inspect HTTP status code, final URL, redirect chain, title tag, meta description, canonical, meta robots, X-Robots-Tag, and H1.',
    ogTitle: 'Free SEO Audit Tool | Single-Page URL Inspector | Auditoria SEO',
    ogDescription:
      'Check critical technical SEO signals for any individual URL on screen: HTTP status, redirects, canonical tag, indexing directives, title, description, and H1.',
    ogImageAlt: 'Free SEO Audit Tool — Single-page technical SEO inspection',
    breadcrumbHome: 'Home',
    breadcrumbTools: 'Tools',
    breadcrumbCurrent: 'Free SEO Audit',
    schemaAppName: 'Free Single-Page SEO Audit Tool — Auditoria SEO',
    schemaAppDescription:
      'Free single-page technical SEO inspection tool to check HTTP status, redirect chain, final URL, canonical tag, meta robots, X-Robots-Tag, title, meta description, and H1.',
  },
  hero: {
    kicker: 'Technical Tool · On-Page Inspection',
    h1: 'Free SEO Audit',
    subtitle:
      'Inspect the core technical and indexing signals of a single URL in one lookup, with direct visibility into HTTP status, redirect hops, crawl directives, and primary on-page tags.',
    scopeNoteTitle: 'Query scope',
    scopeNoteBody:
      'This tool analyzes exactly one page per query (the submitted URL and any redirect hops leading to its final URL), without performing a full-domain crawl.',
  },
  tool: {
    formTitle: 'Inspect page URL',
    urlLabel: 'Page URL to analyze',
    urlPlaceholder: 'https://www.example.com/page',
    urlHint:
      'Enter a public URL with http:// or https://. The tool analyzes one page per query and renders results right on this screen.',
    submitButton: 'Analyze page',
    analyzingButton: 'Analyzing page...',
    singlePageRule: '1 page per query · Results render on screen without generating indexable URLs',
    previewDisabledTitle: 'Submission disabled in preview environment',
    previewDisabledBody:
      'The POST /v1/audit client integration is wired for a configurable API base URL, while live submission stays disabled until the public audit API is active. No simulated data is shown as real output.',
    previewEndpointLabel: 'Configured endpoint:',
    emptyStateTitle: 'Signals displayed after a real audit',
    emptyStateBody:
      'Once the public audit API is connected and you click Analyze page, this panel displays only real server-extracted text values across the 9 technical checks below.',
    loadingLabel: 'Fetching HTTP headers, redirect chain, and page metadata...',
    turnstile: {
      label: 'Security verification (Cloudflare Turnstile)',
      pendingHint: 'Complete the Cloudflare Turnstile check before analyzing the page.',
      verifiedHint: 'Verification complete. You can now analyze a page.',
      disabledPreviewNotice:
        'Cloudflare Turnstile verification and form submission remain disabled until the public audit API URL is configured.',
      missingKeyNotice:
        'Cloudflare Turnstile verification requires configuring the public site key.',
      requiredError: 'Complete the Cloudflare Turnstile verification before submitting.',
      widgetError: 'Could not validate the security check. Please try again.',
      resetNotice: 'Verification reset after the previous attempt. Complete it again for another lookup.',
    },
    validationErrors: {
      empty: 'Enter a valid URL to analyze.',
      protocol: 'Only http:// and https:// URLs are supported.',
      invalid: 'Invalid URL format. Please verify the domain and try again.',
      private_host: 'Please enter a publicly accessible internet domain.',
    },
    apiErrors: {
      API_NOT_CONFIGURED:
        'The public audit API is not yet available in this preview environment.',
      TURNSTILE_REQUIRED: 'Complete the Cloudflare Turnstile verification before submitting.',
      INVALID_URL: 'The submitted URL could not be validated for inspection.',
      TIMEOUT: 'The target page timed out before responding.',
      NETWORK: 'Unable to reach the audit server right now.',
      HTTP_ERROR: 'The audit service returned an error while checking the URL.',
      INVALID_RESPONSE: 'The server response could not be parsed safely.',
    },
  },
  results: {
    heading: 'Technical inspection results',
    analyzedLabel: 'Requested URL',
    charactersUnit: 'characters',
    emptyFieldLabel: 'Not found / not set',
    noRedirectsLabel: 'No redirects (direct response)',
    redirectCountLabel: 'redirect(s)',
    multipleH1Note: 'H1 heading(s) found on page',
    htmlUnavailableTitle: 'HTML analysis unavailable for this response',
    htmlUnavailableReasonLabel: 'Reason:',
    htmlUnavailableFallbackReason:
      'The server returned HTTP response metadata only, with no analyzable HTML document.',
    htmlUnavailableNote:
      'The HTTP details above are preserved; title, meta description, canonical, meta robots, and H1 are omitted because no HTML was extracted.',
    fields: {
      httpStatus: 'HTTP Status',
      finalUrl: 'Final URL',
      redirects: 'Redirects',
      title: 'Title',
      metaDescription: 'Meta description',
      canonical: 'Canonical',
      metaRobots: 'Meta robots',
      xRobotsTag: 'X-Robots-Tag',
      h1: 'H1',
    },
    proAuditCta: {
      eyebrow: 'Need to audit beyond a single URL?',
      heading: 'Request a professional full-site SEO audit',
      description:
        'This free check inspects one URL at a time. In a specialist-led professional audit, we evaluate full-domain crawlability, site architecture, Core Web Vitals, search intent, and a prioritized technical roadmap.',
      primaryLinkLabel: 'Request a professional SEO audit',
      secondaryLinkLabel: 'Chat with an SEO specialist on WhatsApp',
    },
  },
  editorial: {
    whatWeCheckTitle: 'What this free audit checks per query',
    whatWeCheckLead:
      'Each query inspects the live HTTP response and HTML document of the requested URL, surfacing the nine foundational signals behind indexing, redirect hygiene, and on-page clarity.',
    checks: [
      {
        signal: 'HTTP Status',
        summary: 'Status code returned by the final URL (such as 200, 301, 404, or 500).',
        whyItMatters:
          '4xx and 5xx responses prevent indexing, while a clean 200 confirms search engines can retrieve the page.',
      },
      {
        signal: 'Redirects & Final URL',
        summary: 'Step-by-step chain of 301/302/307/308 redirects down to the resolved URL.',
        whyItMatters:
          'Multi-hop redirect chains waste crawl budget, add latency, and weaken canonical link equity.',
      },
      {
        signal: 'Canonical',
        summary: 'Target URL declared in the HTML <link rel="canonical"> tag.',
        whyItMatters:
          'Guides Google toward the authoritative URL to index and prevents duplication across URL parameters or variants.',
      },
      {
        signal: 'Meta robots & X-Robots-Tag',
        summary: 'Indexing and link-following directives from both HTML metadata and HTTP headers.',
        whyItMatters:
          'A leftover noindex directive — in either HTML or the HTTP X-Robots-Tag header — drops the page from search results.',
      },
      {
        signal: 'Title & Meta description',
        summary: 'Exact <title> element and meta description string exposed to search engines.',
        whyItMatters:
          'Establishes topical relevance for commercial queries and directly impacts organic click-through rates (CTR).',
      },
      {
        signal: 'H1',
        summary: 'Primary <h1> heading text extracted from the rendered page structure.',
        whyItMatters:
          'Confirms clear page hierarchy and topic alignment for both users and search engine crawlers.',
      },
    ],
    scopeTitle: 'Single-page spot check vs. full professional SEO audit',
    scopeLead:
      'Knowing when a quick single-URL check suffices and when a site-wide specialist audit is warranted prevents blind spots.',
    scopeComparison: {
      freeLabel: 'Free SEO Audit (1 page per query)',
      freeItems: [
        'Inspects exactly 1 URL per query directly on screen.',
        'Checks HTTP status, redirect chain, canonical, and robots directives.',
        'Extracts title tag, meta description, and H1 heading safely as text.',
        'Built for fast validation after publishing, migrating, or updating a URL.',
      ],
      proLabel: 'Professional SEO Audit (Specialist-Led)',
      proItems: [
        'Audits the entire domain: internal linking, orphan URLs, and crawl depth.',
        'Evaluates Core Web Vitals, JavaScript rendering, sitemaps, and robots.txt.',
        'Diagnoses keyword cannibalization, thin content, and search intent gaps.',
        'Delivers a prioritized technical action plan built around commercial impact.',
      ],
    },
    faqTitle: 'Frequently asked questions about the Free SEO Audit',
    faqLead: 'Clear answers regarding single-page scope, preview behavior, and technical checks.',
    faqs: [
      {
        question: 'Does this tool crawl my entire website at once?',
        answer:
          'No. The Free SEO Audit analyzes exactly one page per query — the URL you submit and any redirects leading to its final URL. Evaluating an entire site requires a full professional technical audit.',
      },
      {
        question: 'Are inspection results saved or turned into indexable pages?',
        answer:
          'No. Results render strictly in your browser view during the current session without creating query-string URLs or public report pages.',
      },
      {
        question: 'Why might submission be disabled in the preview environment?',
        answer:
          'While the public audit backend (/v1/audit) is not yet enabled in preview, submission stays disabled intentionally so no fake or simulated scan results are presented as real output.',
      },
      {
        question: 'What is the difference between Meta robots and X-Robots-Tag?',
        answer:
          'Meta robots lives inside the HTML <head>, whereas X-Robots-Tag is transmitted inside the HTTP response headers. Both govern search indexing, so checking both avoids silent deindexing.',
      },
    ],
  },
  footerLabel: 'Free SEO Audit (URL)',
};
