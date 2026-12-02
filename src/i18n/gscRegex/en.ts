import type { GscRegexPageContent } from './types';

export const GSC_REGEX_EN: GscRegexPageContent = {
  lang: 'en',
  htmlLang: 'en-US',
  ogLocale: 'en_US',
  ogLocaleAlternates: ['pt_BR', 'es_ES'],
  meta: {
    title: 'Google Search Console Regex Generator & SEO Guide',
    description:
      'Discover long-tail keywords, commercial intent, and URL patterns using Regex in Google Search Console. Use our free RE2 generator, interactive tester, and SEO workflow.',
    ogTitle: 'Google Search Console Regex Generator & SEO Guide | Auditoria SEO',
    ogDescription:
      'Build and test Google Search Console RE2 regular expressions for keyword intelligence, non-branded segmentation, URL audits, and cannibalization mapping.',
    ogImageAlt:
      'Google Search Console Regex SEO Guide cover illustration showing Performance report regex filter, metrics, and interactive RE2 tools',
    breadcrumbHome: 'Home',
    breadcrumbBlog: 'Resources & Guides',
    breadcrumbCurrent: 'Google Search Console Regex',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    schemaAppName: 'Free Google Search Console Regex Generator & RE2 Tester',
    schemaAppDescription:
      'Browser-local RE2-compatible web application for building, validating, and testing regular expressions tailored to Google Search Console Performance reports.',
  },
  hero: {
    kicker: 'Complete SEO Guide · Free Interactive Tools',
    h1: 'Google Search Console: How to Use Regex to Discover Keywords and Increase Organic Traffic',
    subtitle:
      'Uncover high-specificity keywords, spot commercial buying signals, and turn Google Search Console data into practical SEO priorities with our free RE2 Regex generator.',
    authorPrefix: 'By',
    updatedLabel: 'Updated Dec 2, 2026',
    readingTimeLabel: 'Interactive tool + complete technical playbook',
    coverImage: {
      src: '/images/tools/regex-google-search-console.webp',
      width: 1600,
      height: 900,
      alt: 'Cover image of the Google Search Console Regex guide featuring Performance metrics, regex query filtering, and SEO tools for generator, RE2 tester, pattern library, and CTR calculator',
    },
    introParagraphs: [
      'Sorting Google Search Console by clicks alone only reveals the top layer of your organic traffic: branded searches, broad head terms, and obvious queries. Once a site earns impressions across hundreds or thousands of search terms, scanning rows manually misses buyer-ready phrasing, recurring customer questions, URL issues, and competing pages.',
      'Regular expression (Regex) filtering fixes that bottleneck right inside Search Console. Instead of exporting spreadsheets for every ad-hoc check or fighting single-word "contains" filters, a single Google RE2 rule isolates entire segments of search queries or URLs in seconds.',
      'Below you will find our free browser-local Regex generator, a live RE2 tester, and a 29-pattern library ready to copy with zero signup, followed by a practical workflow for turning filtered queries into content, architecture, and conversion gains.',
    ],
    tocTitle: 'Guide & tools navigation',
  },
  generatorSection: {
    id: 'regex-generator',
    heading: 'Free Google Search Console Regex Generator',
    lead:
      'Pick your filtering goal, customize word counts, terms, or directory paths, and copy a syntax-verified RE2 expression directly into Google Search Console.',
    quickStepsTitle: 'How to apply your generated pattern in under 30 seconds:',
    quickSteps: [
      'Choose a goal in the generator above (e.g., minimum word count, commercial modifiers, or brand exclusion) and click Copy Regex.',
      'Open Google Search Console -> Performance -> Search results, click "+ Add filter", select Query (or Page), and switch the dropdown to "Custom (regex)".',
      'Pick "Matches regex" to include matching rows or "Doesn\'t match regex" for exclusions (such as pure non-branded traffic) and click Apply.',
    ],
  },
  sections: {
    whatIsRegex: {
      id: 'what-is-gsc-regex',
      heading: 'What Is Regex in Google Search Console?',
      paragraphs: [
        'A regular expression (Regex) is a formal pattern-matching syntax built from literal text and special metacharacters used across information retrieval and data pipelines. Rather than matching only one static word at a time, Regex lets you describe structural patterns—such as any search query containing four or more words, any question starting with an interrogative pronoun, or any indexed URL residing inside a specific subfolder.',
        'Google introduced native Regex support to the Search Console Performance report in April 2021 for both Query and Page dimensions. For technical SEO practitioners and in-house growth teams, Regex turned Search Console from a basic reporting table into a high-precision keyword and architecture analysis tool.',
        'Unlike standard "Queries containing" filters, Regex combines logical OR alternation (|), start/end anchors (^ and $), exact repetition quantifiers ({3,}), and non-capturing groups (?:...) inside one repeatable rule that any team member can reuse across weekly audits.',
      ],
      bullets: [
        'Segment commercial, informational, comparison, and local search intent directly inside verified property telemetry.',
        'Extract real user questions surfaced before relying solely on third-party keyword volume estimates.',
        'Audit subdirectory health, tracking/query parameters (?utm_, ?sort=), and regional subfolders (/en/, /es/) in the Pages tab.',
        'Separate branded navigation from true non-branded acquisition cleanly using GSC’s built-in negative match filter.',
      ],
    },
    howToUse: {
      id: 'how-to-use-regex-gsc',
      heading: 'How to Use Regex in Google Search Console',
      paragraphs: [
        'Running Regex inside Google Search Console requires paying attention to two choices inside the filter dialog: the target dimension (Query vs. Page) and the matching operator ("Matches regex" vs. "Doesn\'t match regex"). Below we walk through the exact workflow using verified screenshots from the Auditoria SEO Search Console property.',
        'In the unsegmented Performance overview (captured Dec 2, 2026 across a 3-month window from Aug 31, 2026 to Dec 2, 2026), Search Console displays four foundational metrics: Total clicks (103), Total impressions (4.31K), Average CTR (2.4%), and Average position (46.5). Every subsequent Regex filter slices this underlying dataset.',
        'Clicks count user selections from Google Search results to your property; impressions log how many times your URL appeared for a matching search; CTR calculates clicks divided by impressions; and average position summarizes placement across recorded impressions. Regex only slices and surfaces existing historical telemetry—it never generates clicks by itself.',
      ],
      bullets: [
        'Step 1: Open Google Search Console, choose your verified property, and navigate to Performance -> Search results.',
        'Step 2: Set your date range (e.g., Last 3 months or Last 16 months for broader discovery) and click "+ Add filter" -> "Query" or "Page".',
        'Step 3: Inside the filter modal, switch the rule selector from "Queries containing" to "Custom (regex)".',
        'Step 4: Select "Matches regex" to isolate matching queries/URLs, or "Doesn\'t match regex" to exclude specific patterns such as your brand name.',
        'Step 5: Paste your expression (staying within Google’s documented 4,096-character maximum) and click "Apply".',
      ],
    },
    re2Engine: {
      id: 'how-google-re2-works',
      heading: 'How Google’s RE2 Engine Works',
      paragraphs: [
        'To guarantee predictable CPU usage across massive datasets and prevent catastrophic backtracking (ReDoS), Google Search Console runs on the open-source Google RE2 engine rather than JavaScript RegExp or full PCRE. RE2 compiles patterns into finite automata that execute in strict linear time relative to input length.',
        'That design introduces concrete syntax rules SEO teams must respect. Features frequently copied from generic PCRE/JavaScript tutorials—especially positive lookaheads (?=...), negative lookaheads (?!...), lookbehinds (?<=... / ?<!...), and backreferences (\\1, \\2)—are unsupported in RE2 and immediately trigger a syntax error inside Search Console.',
        'Google Search Console also documents that Search Console Regex filters apply partial substring matching by default. An unanchored rule like agency matches "seo agency usa", "best agency pricing", and "digital agency near me". Whenever you need prefix, suffix, or exact-match boundaries, explicitly anchor with ^ (start) and/or $ (end).',
        'Regarding letter casing, Google Search Console documentation confirms that custom Regex filters are case-insensitive by default for both Queries and Pages. Whenever you actually need strict case sensitivity—such as auditing mixed-case URLs like /SEO versus /seo—prepend (?-i) at the start of the expression. You can still write (?i) explicitly when reusing rules across external case-sensitive tools.',
      ],
      table: {
        caption: 'Core RE2 syntax building blocks verified for Google Search Console',
        headers: ['Token', 'RE2 Behavior', 'Practical SEO Example', 'Common Mistake to Avoid'],
        rows: [
          ['^ and $', 'Anchors string start (^) and string end ($)', '^technical seo audit$', 'Omitting $ when expecting exact match only'],
          ['|', 'Logical OR alternation inside or outside groups', '(pricing|quote|hire)', 'Leaving a trailing pipe (seo|) which matches every line'],
          ['(?:...)', 'Non-capturing group (clusters items cleanly)', '^(?:how|what|why)\\s', 'Confusing (?: with lookahead syntax (?= which fails'],
          ['{n,m}', 'Repetition quantifier (min n, max m)', '^\\S+(?:\\s+\\S+){2,4}$', 'Applying {3,} to single letters instead of word groups'],
          ['(?-i) / (?i)', '(?-i) enforces case-sensitive match; (?i) reinforces case-insensitive (GSC default)', '(?-i)^https?://[^/]+/.*[A-Z]', 'Assuming GSC is case-sensitive by default or appending JS /i'],
          ['\\', 'Escapes regex metacharacters as literals (not needed for forward slash /)', '\\?utm_source=', 'Leaving ? unescaped or unnecessarily escaping /'],
        ],
      },
    },
    asciiUnicodeAccents: {
      id: 'why-regex-fails-accented-words',
      heading: 'Why Some Regex Patterns Fail With Accented Words and Multilingual Queries',
      paragraphs: [
        'Even US teams running multilingual properties (/es/, /pt/) or international technical guides frequently copy ^\\w+(?:\\s+\\w+){3,}$ verbatim from English blogs without realizing how Google RE2 defines \\w. In RE2, \\w is strictly ASCII: it matches only [0-9A-Za-z_].',
        'Whenever a query includes accented characters—such as Spanish queries like "posicionamiento orgánico", Portuguese terms like "agência de seo técnico", or loanwords like "résumé"—RE2 classifies those letters under \\W (any character outside [0-9A-Za-z_], which also includes spaces and ASCII punctuation). Under anchored word-count expressions using \\w+, a single accented letter anywhere in the query causes the entire match to fail silently.',
        'We verified this behavior directly against the compiled Google RE2 engine (re2js) running inside this page using four benchmark queries:',
        '• "como fazer auditoria seo" (4 ASCII tokens): matches both ^\\w+(?:\\s+\\w+){3,}$ and ^\\S+(?:\\s+\\S+){3,}$.',
        '• "como melhorar posição orgânica" (4 tokens with accents): FAILS under ^\\w+(?:\\s+\\w+){3,}$, PASSES under ^\\S+(?:\\s+\\S+){3,}$.',
        '• "agência de seo técnico" (4 tokens with accents): FAILS under ^\\w+(?:\\s+\\w+){3,}$, PASSES under ^\\S+(?:\\s+\\S+){3,}$.',
        '• "consultoria seo para empresas" (4 ASCII tokens): matches both patterns.',
        'Switching from \\w+ to \\S+ (non-whitespace characters) or explicit Unicode letter classes such as \\p{L}+ preserves accented and international characters cleanly. Precision matters here: \\S+ is not a universal linguistic word tokenizer across scripts (punctuation attached to words stays in the token), and \\s covers standard ASCII whitespace. Still, for space-separated queries across English, Spanish, and Portuguese, ^\\S+(?:\\s+\\S+){3,}$ handles accented text reliably in RE2.',
        'Screenshot 03 below (captured Dec 2, 2026) demonstrates an active Regex filter applied across the 3-month Performance dataset for auditoriaseo.com.br (showing 18 clicks, 1.85K impressions, 1.0% CTR, and 48.8 average position). The expression used during capture was ^\\w+(?:\\s+\\w+){3,}$. Because Search Console truncates the chip label to "Consulta: Personalizada (re...", we document this limitation transparently: the screenshot records live \\w-based filtering behavior on the property rather than an empirical side-by-side comparison against \\S inside GSC, whose advantage with accented words rests on RE2’s ASCII rules and our reproducible local engine checks.',
      ],
      table: {
        caption: 'Verified RE2 syntax behavior comparing ASCII \\w against \\S, \\d, and \\p{L}',
        headers: ['Class / Expression', 'RE2 Definition', '"como fazer auditoria seo"', '"como melhorar posição orgânica"', '"agência de seo técnico"'],
        rows: [
          ['\\w / \\W', '\\w = ASCII [0-9A-Za-z_]; \\W = any non-\\w char (spaces, punctuation, accents)', 'Letters match \\w; spaces match \\W', 'ç, ã, â and spaces match \\W (breaks \\w+)', 'ê, é and spaces match \\W (breaks \\w+)'],
          ['\\s / \\S', 'ASCII whitespace vs. non-whitespace block (includes attached punctuation)', 'Tokens inside \\S+', 'ç, ã, â preserved in \\S+', 'ê, é preserved in \\S+'],
          ['\\d', 'ASCII digits [0-9] only (never matches letters)', 'No match on letters', 'No match on letters', 'No match on letters'],
          ['\\p{L}', 'Unicode Letter property (any letter incl. accents; excludes digits/spaces)', 'Matches all ASCII letters', 'Matches accented letters (ç, ã, â)', 'Matches accented letters (ê, é)'],
          ['^\\w+(?:\\s+\\w+){3,}$', 'Requires 4+ purely ASCII tokens', 'Matches (true)', 'Excluded (false)', 'Excluded (false)'],
          ['^\\S+(?:\\s+\\S+){3,}$', 'Requires 4+ space-separated tokens', 'Matches (true)', 'Matches (true)', 'Matches (true)'],
        ],
      },
    },
    longTailVsLength: {
      id: 'discover-long-tail-keywords-regex',
      heading: 'How to Discover Long-Tail Keywords With Regex',
      paragraphs: [
        'A persistent myth in SEO tutorials is equating "4+ words" automatically with "long-tail keyword." Technically, long-tail describes the demand distribution curve—specific queries with lower individual search volume compared to broad head terms—not sheer character or token length.',
        'A hyper-specific two-word query such as "re2 lookahead" can sit further out on the demand tail than a broad five-word consumer phrase searched thousands of times daily. Even so, word-count filters (^\\S+(?:\\s+\\S+){3,}$ for 4+ words, ^\\S+(?:\\s+\\S+){4,}$ for 5+ words, or ^\\S+(?:\\s+\\S+){2,4}$ for targeted ranges) remain the fastest practical heuristic in Google Search Console to strip away noisy one-word head terms and expose qualified questions, technical modifiers, and buyer-ready specificity.',
        'Sort those filtered long-tail slices by Impressions descending and scan terms averaging positions 8 through 25—these often indicate pages already earning topical relevance without dedicated H2 subheadings or concise answers.',
      ],
      codeExamples: [
        { label: 'Exactly 3 words (accent-friendly)', code: '^\\S+(?:\\s+\\S+){2}$' },
        { label: '4 or more words (accent-friendly)', code: '^\\S+(?:\\s+\\S+){3,}$' },
        { label: 'Targeted range: 3 to 5 words', code: '^\\S+(?:\\s+\\S+){2,4}$' },
      ],
    },
    commercialOpportunities: {
      id: 'commercial-opportunities-gsc',
      heading: 'How to Identify Commercial Opportunities in Google Search Console',
      paragraphs: [
        'Organic traffic volume means little if clicks never touch revenue-generating pages. Filtering Search Console by commercial buying modifiers—such as hire, consultant, agency, pricing, quote, or services in US English (alongside Portuguese and Spanish equivalents on international domains)—immediately isolates high-intent prospects hiding inside your query data.',
        'Treat every commercial Regex as a directional cue, never an absolute label. A query like "seo audit pricing" strongly suggests vendor evaluation, whereas "free seo audit pricing template" may carry informational intent. Always verify context against the live US SERP and inspect which page Google paired with the query in the Pages tab.',
        'Whenever commercial queries are racking up impressions on informational blog posts instead of dedicated service or landing pages, align internal anchor links, refine commercial page copy, and clarify call-to-action paths.',
      ],
      codeExamples: [
        { label: 'Commercial Intent (US English)', code: '(?i)(hire|consultant|agency|pricing|quote|services)' },
        { label: 'Commercial Intent (Portuguese)', code: '(?i)(contratar|consultoria|orçamento|preço|especialista|serviços)' },
        { label: 'Commercial Intent (Spanish)', code: '(?i)(contratar|consultoría|consultoria|presupuesto|precio|especialista|agencia|servicios)' },
      ],
    },
    contentOpportunities: {
      id: 'content-opportunities-gsc',
      heading: 'How to Identify Content Opportunities',
      paragraphs: [
        'Interrogative starters (how, what, why, when, where, who, which, can) paired with structural format modifiers (checklist, audit, report, guide, template, comparison) surface clear editorial gaps straight from your own audience.',
        'Unlike external keyword tools built from clickstream estimates, Search Console shows exact queries where Google already tested your pages in search results. Grouping related question patterns highlights recurring sub-intents that deserve dedicated H2/H3 sections, comparison tables, or standalone linkable guides.',
      ],
      codeExamples: [
        { label: 'Interrogative starters (English)', code: '(?i)^(how|what|why|when|where|who|which|can)(\\s|$)' },
        { label: 'Guides, checklists & technical formats', code: '(?i)(checklist|audit|report|guide|template)' },
      ],
    },
    brandedVsNonBranded: {
      id: 'branded-vs-non-branded-queries',
      heading: 'How to Separate Branded and Non-Branded Queries',
      paragraphs: [
        'Blending branded navigational searches with non-branded discovery skews SEO reporting. Rising offline referrals or brand PR can lift total clicks even while non-branded category rankings quietly slip.',
        'Because RE2 rejects negative lookaheads like (?!...), use one shared brand pattern across two mirrored views: apply "Matches regex" to quantify branded demand, then apply the exact same pattern with "Doesn\'t match regex" to isolate clean non-branded acquisition.',
        'Keep one subtle trap in mind when a company name uses descriptive industry words—such as "auditoria seo" ("SEO audit" in Portuguese and Spanish). That phrase carries dual meaning: it reflects navigational searches for the Auditoria SEO agency as well as generic commercial searches for an SEO audit service. Whenever your brand matches a generic industry term, inspect paired URLs and historical query context before counting every hit as pure brand loyalty.',
      ],
      codeExamples: [
        {
          label: 'Customizable Brand Pattern (pair with "Doesn\'t match regex" for Non-Branded)',
          code: '(?i)(auditoria ?seo|auditoriaseo|wesley vieira)',
          note: 'Customize for your brand variants; if your brand name overlaps a generic category phrase, verify query intent in the Pages tab.',
        },
      ],
    },
    urlAnalysis: {
      id: 'regex-for-url-analysis',
      heading: 'How to Use Regex to Analyze URLs',
      paragraphs: [
        'Applying Regex on the Page dimension exposes structural patterns across thousands of URLs in seconds. Isolate /blog/ content performance separately from money pages, benchmark /en/ vs. /es/ subfolders independently, and check whether query parameters (\\?) or numeric pagination (/page/[0-9]+) are accruing impressions under Google’s canonical URL attribution.',
        'One important distinction: seeing a parameter URL inside Performance reports shows where impressions or clicks were reported, not automatic proof of an indexing failure. Always check canonical status and index coverage inside URL Inspection before blocking parameters.',
      ],
      codeExamples: [
        { label: 'Filter international subfolders', code: '^https?://[^/]+/(en|es)(/|$)' },
        { label: 'Spot reported query parameters (escape ? as \\?)', code: '\\?' },
      ],
    },
    librarySection: {
      id: 'regex-library-seo',
      heading: 'SEO Regex Library for Google Search Console',
      lead:
        'Browse 29 documented, RE2-verified regular expressions organized into 11 workflow categories. Copy any expression directly or send it straight into the RE2 tester below.',
    },
    testerSection: {
      id: 'regex-tester-gsc',
      heading: 'Google Search Console Regex Tester',
      lead:
        'Test expressions locally against real exported queries or URLs before applying them in Search Console. Powered by browser-local re2js, defaulting to partial and case-insensitive matching (with (?-i) support) while rejecting unsupported lookarounds or backreferences.',
    },
    postMiningGrowth: {
      id: 'turn-queries-into-growth',
      heading: 'How to Turn Filtered Queries Into Organic Growth Opportunities',
      paragraphs: [
        'Discovering an interesting query through Regex does not automatically justify publishing a new blog post. Before authoring new URLs, cross-reference each query cluster against existing landing pages, current CTR, average position, and live SERP intent.',
        'Also keep strict statistical hygiene: Search Console impressions measure only visibility recorded by your specific property—never total market search volume. Additionally, Google filters out anonymized and ultra-rare queries for user privacy, and no Regex filter can reconstruct queries omitted prior to reporting.',
      ],
      bullets: [
        'High impressions across positions 6–20 (the page-2 striking-distance zone): prime candidates for title tag clarity, stronger H2 coverage, and contextual internal links on the existing URL.',
        'Commercial queries landing on informational articles: strengthen internal paths to your service pages and add clear commercial alignment.',
        'Unanswered sub-intents inside an active topic: expand the existing resource cleanly before spinning up a competing URL.',
        'Misaligned landing pages (e.g., homepage ranking for a deep technical question): tighten anchor text and site architecture.',
      ],
    },
    prioritizationMatrix: {
      id: 'keyword-prioritization-matrix',
      heading: 'How to Prioritize Keywords Found in Search Console',
      paragraphs: [
        'Evaluate every filtered keyword cluster across 12 practical criteria: impressions, clicks, CTR, average position, search intent, commercial relevance, paired URL, content adequacy, SERP competitiveness, conversion potential, implementation effort, and editorial overlap risk.',
      ],
      table: {
        caption: 'Keyword prioritization matrix after Regex filtering',
        headers: ['Scenario in GSC', 'Observed Signals', 'Overlap Risk', 'Recommended SEO Action'],
        rows: [
          ['Striking-Distance CTR / Rank Review (Pos. 4–12)', 'Meaningful impressions + aligned page + below-benchmark CTR for that SERP', 'Low (same URL)', 'Refine Title, Meta Description, H2 structure, and internal links'],
          ['Commercial Misalignment', 'Buying modifiers landing on generic educational guide', 'Medium if duplicated', 'Route internal links to service page and clarify commercial fit'],
          ['Missing Sub-Intent Coverage', '4+ word questions missing from current copy', 'Low when expanded inline', 'Add structured H2/H3 section, comparison table, and clear examples'],
          ['True Net-New Content Gap', 'Distinct intent unaddressed anywhere on domain + realistic SERP fit', 'Low when intent is unique', 'Build dedicated guide or service page inside semantic cluster'],
        ],
      },
    },
    cannibalizationMapping: {
      id: 'prevent-keyword-cannibalization',
      heading: 'How to Prevent Keyword Cannibalization',
      paragraphs: [
        'Seeing two URLs accrue impressions for the same query in Search Console does not automatically prove harmful cannibalization. Complementary intents—such as a service page and an in-depth guide—or broad queries shifting across dates can naturally surface multiple URLs.',
        'Intervene only when URLs rotate erratically for identical search intent, duplicate core arguments, split internal links inconsistently, and depress overall performance. Follow the eight-step mapping flow below before merging or creating pages:',
      ],
      bullets: [
        '1. Surface a high-priority query via Regex filtering.',
        '2. Isolate the exact query in Search Console.',
        '3. Switch to the Pages tab while keeping the Query filter active.',
        '4. Audit every URL accruing impressions or clicks.',
        '5. Verify dominant search intent on the live SERP.',
        '6. Assess whether one existing page already covers that intent cleanly.',
        '7. Consolidate signals and refine the strongest existing URL whenever intent overlaps.',
        '8. Launch a new URL only when distinct semantic intent clearly justifies separation.',
      ],
    },
    calculatorSection: {
      id: 'organic-potential-calculator',
      heading: 'Organic Traffic Potential Calculator',
      lead:
        'Plug in impressions and clicks from your Regex segment to simulate hypothetical click deltas under constant impressions across target CTR benchmarks.',
    },
    videoSection: {
      id: 'complementary-video-tutorial',
      heading: 'Complementary Video Tutorial',
      lead:
        'As an optional visual walkthrough alongside our RE2 guide, we embedded the external English-language tutorial "How To Use Regex (Regular Expression) In Google Search Console" by creator piotrseo. It loads on demand when clicked.',
      videoTitle: 'How To Use Regex (Regular Expression) In Google Search Console — piotrseo',
      attributionNote:
        'External educational video produced by creator piotrseo in English (YouTube ID: 39dJubawn0U). Uses a lightweight facade so zero YouTube scripts load before user interaction.',
      timestampsHeading: 'Video chapters (piotrseo):',
      timestampsSummaryNote:
        'Chapter markers aligned with the original English video structure published by creator piotrseo.',
      timestamps: [
        { time: '02:48', label: 'Start with' },
        { time: '03:36', label: 'End with' },
        { time: '04:17', label: 'OR' },
        { time: '04:38', label: 'Combine parenthesis' },
        { time: '05:50', label: 'Long tail queries / keywords' },
        { time: '06:27', label: 'Combine parenthesis (second example)' },
        { time: '07:03', label: 'Filtering intent queries with Regex' },
        { time: '09:23', label: 'Brand vs non brand' },
        { time: '10:15', label: 'Filtering URLs using regex' },
      ],
      watchOnYoutubeLabel: 'Watch on YouTube',
      playButtonLabel: 'Load and play YouTube tutorial (English)',
    },
    limitationsAndMistakes: {
      id: 'limitations-common-mistakes',
      heading: 'Limitations and Common Mistakes When Using Regex',
      paragraphs: [
        'Avoiding common RE2 pitfalls and data interpretation errors keeps your Search Console audits accurate:',
      ],
      bullets: [
        'Using lookaheads (?= / ?!), lookbehinds (?<= / ?<!), or backreferences (\\1): Google RE2 rejects them outright. Use "Doesn\'t match regex" for exclusions.',
        'Using ASCII \\w+ across multilingual or accented queries: switch to \\S+ or \\p{L}+ so non-ASCII letters never drop silently.',
        'Forgetting partial match defaults: unanchored terms match substrings anywhere unless bounded with ^ and $.',
        'Leaving ?, ., or + unescaped in URL filters (? acts as an optional quantifier unless written as \\?). Note that forward slashes (/) do NOT require backslash escaping in Search Console.',
        'Exceeding Google Search Console’s 4,096-character expression ceiling with oversized city or brand lists.',
        'Confusing GSC impressions with total search volume or expecting Regex to uncover privacy-anonymized queries.',
      ],
    },
    faqSection: {
      id: 'faq-gsc-regex',
      heading: 'Frequently Asked Questions',
      lead: 'Practical answers regarding RE2 syntax rules, accented queries, and Search Console reporting limits.',
      items: [
        {
          question: 'Does Google Search Console support JavaScript or Python regular expressions?',
          answer:
            'No. Google Search Console uses the Google RE2 engine for linear-time execution, which excludes lookaheads, lookbehinds, backreferences, and possessive quantifiers. Expressions are also capped at 4,096 characters.',
        },
        {
          question: 'Why does ^\\S+(?:\\s+\\S+){3,}$ outperform ^\\w+(?:\\s+\\w+){3,}$ on accented queries?',
          answer:
            'In Google RE2, \\w covers ASCII characters only ([0-9A-Za-z_]). Any accented character—common in Spanish, Portuguese, or loanwords—breaks \\w+ matching, whereas \\S+ preserves any non-whitespace characters cleanly.',
        },
        {
          question: 'How do I exclude branded searches if RE2 rejects negative lookaheads (?!...)?',
          answer:
            'Write a positive OR group of your brand variants—such as (brandname|brand name)—and select "Doesn\'t match regex" inside Search Console’s Query filter.',
        },
        {
          question: 'Are Google Search Console Regex filters case-sensitive?',
          answer:
            'No, by default Search Console Regex filters are case-insensitive for both Queries and Pages. Whenever you need strict case-sensitive matching (such as auditing uppercase URL paths like /SEO vs. /seo), prepend (?-i) to the start of your pattern.',
        },
        {
          question: 'Are queries pasted into this generator or tester stored or sent to any server?',
          answer:
            'No. All generation, RE2 validation via re2js, and CTR modeling run strictly inside your browser with zero server transmission or analytics logging of your queries.',
        },
      ],
    },
    referencesSection: {
      id: 'technical-references',
      heading: 'Technical References',
      lead: 'Primary technical documentation underpinning the syntax, engine behavior, and SEO methodology in this guide:',
      items: [
        {
          title: 'Google Search Console — Filter your data (Custom Regex rules)',
          source: 'Google Search Console Help',
          url: 'https://support.google.com/webmasters/answer/17011165',
          note: 'Official reference confirming case-insensitive matching by default, (?-i) case-sensitivity flag, RE2 syntax, and the 4,096-character limit.',
        },
        {
          title: 'Google Search Console — Performance report documentation',
          source: 'Google Search Console Help',
          url: 'https://support.google.com/webmasters/answer/7576553',
          note: 'Official reference covering clicks, impressions, CTR, average position, and canonical URL attribution.',
        },
        {
          title: 'Google RE2 — Official Syntax Specification',
          source: 'GitHub Google RE2 Wiki',
          url: 'https://github.com/google/re2/wiki/Syntax',
          note: 'Canonical specification confirming ASCII \\w scope, \\p{L} Unicode properties, (?i)/(?-i) inline flags, and unsupported PCRE lookarounds.',
        },
        {
          title: 'Regex filters in the Performance report (Launch Announcement)',
          source: 'Google Search Central Blog',
          url: 'https://developers.google.com/search/blog/2021/04/search-console-performance-report-regex',
          note: 'Official guidance explaining partial-match defaults and initial query/page Regex use cases.',
        },
        {
          title: 'Creating helpful, reliable, people-first content',
          source: 'Google Search Central',
          url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
          note: 'Search Central editorial guidance prioritizing genuine post-click usefulness over thin content.',
        },
        {
          title: 'Search Engine Optimization (SEO) Starter Guide',
          source: 'Google Search Central',
          url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
          note: 'Foundational architecture, URL cleanliness, and topic consolidation principles.',
        },
      ],
    },
  },
  prints: {
    zoomLabel: 'Expand real screenshot',
    closeLabel: 'Close preview',
    print1: {
      id: 'print1',
      src: '/images/tools/gsc-relatorio-desempenho-auditoria-seo.webp',
      width: 1672,
      height: 940,
      alt: 'Google Search Console Performance report for auditoriaseo.com.br showing 103 clicks, 4.31K impressions, 2.4% CTR, and 46.5 average position over 3 months',
      caption:
        'SCREENSHOT 01 — Real 3-month Performance overview (Aug 31, 2026 – Dec 2, 2026) on auditoriaseo.com.br in Google Search Console (UI in Portuguese): 103 clicks, 4.31K impressions ("4,31 mil"), 2.4% CTR, and 46.5 average position before applying Regex filters.',
    },
    print2: {
      id: 'print2',
      src: '/images/tools/gsc-filtro-personalizado-regex.webp',
      width: 1366,
      height: 768,
      alt: 'Google Search Console Query filter modal with Custom regex and Matches regex options active',
      caption:
        'SCREENSHOT 02 — Query modal inside Google Search Console showing where to choose "Custom (regex)" ("Personalizada (regex)") and toggle between "Matches regex" and "Doesn\'t match regex".',
    },
    print3: {
      id: 'print3',
      src: '/images/tools/gsc-resultado-filtro-regex-auditoria-seo.webp',
      width: 1672,
      height: 940,
      alt: 'Filtered Google Search Console Performance report displaying 18 clicks, 1.85K impressions, 1.0% CTR, and 48.8 average position',
      caption:
        'SCREENSHOT 03 — Captured Dec 2, 2026 with a 3-month Custom Regex Query filter applied: 18 clicks, 1.85K impressions ("1,85 mil"), 1.0% CTR, and 48.8 average position. Methodological note: the pattern applied during capture was ^\\w+(?:\\s+\\w+){3,}$, though Search Console truncates the displayed chip label. Regex segments existing search telemetry rather than creating traffic directly.',
    },
  },
  authorBox: {
    heading: 'About the Author',
    name: 'Wesley Vieira',
    role: 'Founder of Auditoria SEO & Organic Traffic Strategist',
    bio: 'Founder of Auditoria SEO, digital marketing agency specialized in Google Ads and SEO. Over 4 years as a traffic manager and SEO specialist, certified by Google.',
  },
  contextualCta: {
    kicker: 'From Telemetry to Technical Execution',
    heading: 'Uncovered opportunities in Search Console and ready to turn them into structured SEO execution?',
    description:
      'Our Regex generator, RE2 tester, and pattern library remain 100% free with zero signup. If your team needs hands-on technical audits, crawl/index fixes, or ongoing US organic growth execution, explore our specialized services.',
    primaryLabel: 'Explore US SEO Agency Services',
    secondaryLabel: 'All Audits & Recurring Plans',
    secondaryRouteKey: 'usaAgency',
  },
  relatedLinks: {
    heading: 'Related Technical SEO Resources',
    items: [
      {
        title: 'Technical SEO Audit: Complete Crawling & Indexing Guide',
        description:
          'Diagnose crawl waste, HTTP status issues, canonicals, and Core Web Vitals bottlenecks systematically.',
        to: '/en/blog/auditoria-tecnica-seo',
      },
      {
        title: 'On-Page SEO Audit: Headings, Intent & Semantic Alignment',
        description:
          'Turn Search Console query insights into high-clarity title tags, H2s, and internal linking upgrades.',
        to: '/en/blog/auditoria-seo-on-page',
      },
      {
        title: 'US Technical SEO Agency Services',
        description:
          'Explore technical SEO audits, Local SEO, GEO, and AEO execution built for competitive US markets.',
        to: '/en/seo-agency-usa',
      },
    ],
  },
};
