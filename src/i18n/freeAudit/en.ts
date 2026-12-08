import { FreeAuditPageContent } from './types';

export const FREE_AUDIT_EN: FreeAuditPageContent = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  ogLocaleAlternates: ['pt_BR', 'es_ES'],
  meta: {
    title: 'Free SEO Audit Tool | Auditoria SEO',
    description:
      'Run a free single-page SEO audit. Check HTTP status, redirects, canonical tag, meta robots, title, and H1.',
    ogTitle: 'Free SEO Audit Tool | Auditoria SEO',
    ogDescription:
      'Run a free single-page SEO audit. Check HTTP status, redirects, canonical tag, meta robots, title, and H1.',
    ogImageAlt: 'Free SEO Audit Tool — Single-page technical SEO inspection',
    breadcrumbHome: 'Home',
    breadcrumbTools: 'Tools',
    breadcrumbCurrent: 'Free SEO Audit',
    schemaAppName: 'Free SEO Audit Tool — Auditoria SEO',
    schemaAppDescription:
      'Run a free single-page SEO audit. Check HTTP status, redirects, canonical tag, meta robots, title, and H1.',
  },
  hero: {
    kicker: 'Technical Tool · On-Page Inspection',
    h1: 'Free SEO Audit',
    subtitle:
      'Paste a page URL to check its title, meta description, canonical tag, and the signals that can affect Google indexing. You can also see the HTTP status code and where the page redirects.',
    ctaButtonLabel: 'Analyze a URL',
    scopeNoteTitle: 'Query scope',
    scopeNoteBody: 'Single-URL spot check per lookup, without crawling the full domain.',
  },
  tool: {
    formTitle: 'Inspect page URL',
    urlLabel: 'Page URL to analyze',
    urlPlaceholder: 'https://www.example.com/page',
    urlHint: 'Enter a public URL starting with http:// or https://.',
    submitButton: 'Analyze page',
    analyzingButton: 'Analyzing page...',
    singlePageRule:
      'The tool analyzes one page at a time and displays the result on this screen.',
    previewDisabledTitle: 'Submission disabled in preview environment',
    previewDisabledBody:
      'Live submissions are disabled in this preview environment. No simulated data is shown as real output.',
    previewEndpointLabel: 'Configured endpoint:',
    emptyStateTitle: 'What the analysis checks',
    emptyStateBody:
      'After running a lookup, you will see the data collected from the URL in the fields below.',
    loadingLabel: 'Fetching HTTP headers, redirect chain, and page metadata...',
    turnstile: {
      label: 'Security verification (Cloudflare Turnstile)',
      pendingHint: 'Complete the Cloudflare Turnstile check before analyzing the page.',
      verifiedHint: 'Verification complete. You can now analyze a page.',
      disabledPreviewNotice:
        'Cloudflare Turnstile verification and form submission remain disabled in this preview environment.',
      missingKeyNotice:
        'Cloudflare Turnstile verification requires configuring the public site key.',
      requiredError: 'Complete the Cloudflare Turnstile verification before submitting.',
      widgetError: 'Could not validate the security check. Please try again.',
      resetNotice:
        'Verification reset after the previous attempt. Complete it again for another lookup.',
    },
    validationErrors: {
      empty: 'Enter a valid URL to analyze.',
      protocol: 'Only http:// and https:// URLs are supported.',
      invalid: 'Invalid URL format. Please verify the domain and try again.',
      private_host: 'Please enter a publicly accessible internet domain.',
    },
    apiErrors: {
      API_NOT_CONFIGURED: 'Live submissions are disabled in this preview environment.',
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
    missingInHtmlLabel: 'Missing or empty in the analyzed HTML.',
    noRedirectsLabel: 'No redirects (direct response)',
    redirectCountLabel: 'redirect(s)',
    titleMetaGuidance:
      'Check that the key information appears near the beginning. The text may be truncated in search results depending on available space.',
    http200Note:
      'The URL responded successfully to the lookup. Google indexation must be verified separately.',
    redirectDestinationPrefix: 'Final destination:',
    redirectDestinationSuffix: 'Check whether this is the expected address.',
    redirectDestinationFallbackNote:
      'Redirects occurred during the lookup. Check whether the final destination is the expected one.',
    canonicalElsewhereNote:
      'The declared canonical points to another URL. Check whether this is the preferred address.',
    h1NoneLabel: 'No H1 found in the analyzed HTML.',
    h1SingleLabel: '1 H1 found',
    multipleH1Note: 'H1 headings found',
    multipleH1Guidance:
      'Check whether the main heading is clear and whether subheadings follow a consistent hierarchy.',
    h1CountUnavailableLabel: 'H1 count unavailable in the API response.',
    h1PartialListTemplate: 'Partial list: showing {shown} of {total} reported H1 headings.',
    h1PartialEmptyTemplate:
      'Partial list: the API reported {total} H1 heading(s), but no text was returned.',
    htmlPartialNotice:
      'Partial analysis. We display the data found in the analyzed snippet. H1 count requires reading the full page.',
    missingInPartialHtmlLabel: 'Not identified in the analyzed snippet',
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
      eyebrow: 'Next step',
      heading: 'Want to know what to fix first in your website SEO?',
      description:
        'If you spotted an issue or want to understand why your most important pages are not showing up in search, a professional audit evaluates the entire site and delivers an action plan prioritized by business impact.',
      primaryLinkLabel: 'Request a professional SEO audit',
      secondaryLinkLabel: 'Explore US SEO services',
    },
  },
  editorial: {
    whatWeCheckTitle: 'What this free audit checks per query',
    whatWeCheckLead:
      'Each query reads the HTTP response and received HTML document for the requested URL, surfacing nine core signals behind response status, redirects, indexing directives, and page metadata.',
    checks: [
      {
        signal: 'HTTP Status',
        summary:
          'Response code returned by the final resolved URL after any redirects (such as 200, 404, or 500).',
        whyItMatters:
          'This status reflects how the final destination responded, separate from intermediate 301, 302, 307, or 308 codes recorded in the redirects step.',
      },
      {
        signal: 'Redirects & Final URL',
        summary:
          'Number of redirect hops recorded before reaching the resolved final URL.',
        whyItMatters:
          'Inspecting the redirect chain helps uncover unnecessary hops, routing loops, and unexpected destinations that add latency.',
      },
      {
        signal: 'Canonical',
        summary:
          'Preferred URL declared by the site itself in the <link rel="canonical"> tag of the received HTML.',
        whyItMatters:
          'Serves as a consolidation hint for URL variations, though Google may choose a different canonical URL based on other page signals.',
      },
      {
        signal: 'Meta robots & X-Robots-Tag',
        summary:
          'Indexing and link-following directives extracted from the HTML meta tag and HTTP response header.',
        whyItMatters:
          'A noindex directive instructs search engines not to show the page in search results, but Google must be able to access the URL to read that directive.',
      },
      {
        signal: 'Title & Meta description',
        summary:
          'Exact <title> and meta description tag values extracted from the received HTML document.',
        whyItMatters:
          'Helps confirm whether the page title and summary description are properly defined without unintended omissions in the server-returned HTML.',
      },
      {
        signal: 'H1',
        summary: 'Primary <h1> heading(s) extracted directly from the received HTML document.',
        whyItMatters:
          'Lets you verify the presence, count, and clarity of the main structural heading inside the HTML returned for the URL.',
      },
    ],
    scopeTitle: 'What the free spot check delivers vs. a professional SEO audit',
    scopeLead:
      'Compare what each option delivers to pick the right level of analysis for your site.',
    scopeComparison: {
      freeLabel: 'Free SEO Audit (1 page per query)',
      freeItems: [
        'Delivers an on-screen inspection of 1 URL per query.',
        'Shows the final HTTP status, resolved URL, and redirect count.',
        'Extracts canonical, meta robots, X-Robots-Tag, title, meta description, and H1 from the received HTML.',
        'Supports quick spot checks after publishing, updating, or migrating a page.',
      ],
      proLabel: 'Professional SEO Audit (Specialist-Led)',
      proItems: [
        'Delivers a full-domain assessment covering site architecture, internal linking, orphan URLs, and duplication.',
        'Evaluates Core Web Vitals, rendering behavior, XML sitemaps, and robots.txt rules.',
        'Identifies keyword cannibalization, search intent gaps, and technical bottlenecks.',
        'Delivers an actionable roadmap prioritized by commercial business impact.',
      ],
    },
    faqTitle: 'Frequently asked questions about the Free SEO Audit',
    faqLead: 'Clear answers regarding scope, status codes, and how to interpret results.',
    faqs: [
      {
        question: 'Does this tool crawl my entire website at once?',
        answer:
          'No. The tool analyzes one page per lookup — the submitted URL and any redirects leading to its final destination. Evaluating every URL across a domain requires a full-site crawl or a comprehensive technical SEO audit.',
      },
      {
        question: 'Are inspection results saved or turned into indexable pages?',
        answer:
          'No. Results render strictly in your browser view during the current session without creating query-string URLs or public report pages.',
      },
      {
        question: 'Does an HTTP 200 status mean my page is indexed?',
        answer:
          'An HTTP 200 status means the URL responded successfully to the lookup. To find out whether a URL on your site is indexed, check the URL Inspection tool in Google Search Console.',
      },
      {
        question: 'What is the difference between Meta robots and X-Robots-Tag?',
        answer:
          'Meta robots lives inside the HTML <head> (<meta name="robots">), whereas X-Robots-Tag is sent in the HTTP response headers. In either case, Google must be able to access the URL without being blocked to read directives such as noindex.',
      },
    ],
  },
  footerLabel: 'Free SEO Audit (URL)',
};
