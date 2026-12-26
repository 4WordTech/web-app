# SEO checklists

What to check and what good looks like. Verify against delivered HTML. "Not defects" in SKILL.md overrides anything here.

## Contents

1. [Crawling](#1-crawling)
2. [Indexing and canonicals](#2-indexing-and-canonicals)
3. [Sitemap](#3-sitemap)
4. [URLs, status codes and redirects](#4-urls-status-codes-and-redirects)
5. [Rendering](#5-rendering)
6. [Titles and descriptions](#6-titles-and-descriptions)
7. [Content and trust](#7-content-and-trust)
8. [Headings and semantic HTML](#8-headings-and-semantic-html)
9. [Links and architecture](#9-links-and-architecture)
10. [Images and video](#10-images-and-video)
11. [Structured data](#11-structured-data)
12. [Social previews](#12-social-previews)
13. [Site identity](#13-site-identity)
14. [Core Web Vitals and performance](#14-core-web-vitals-and-performance)
15. [Mobile and page experience](#15-mobile-and-page-experience)
16. [AI search](#16-ai-search)
17. [Local, shop and international](#17-local-shop-and-international)
18. [HTTPS and headers](#18-https-and-headers)
19. [Framework notes](#19-framework-notes)
20. [Measurement and off-site](#20-measurement-and-off-site)
21. [Spam policy risks](#21-spam-policy-risks)

---

## 1. Crawling

- [ ] `/robots.txt` returns 200 as plain text and does not block the site, or the CSS, JS, images and social images needed to render it
- [ ] Only low-value areas are blocked: internal search, cart, endless filters. It is not used to hide private content
- [ ] `Sitemap:` line has the correct absolute URL
- [ ] Groups are understood: a crawler obeys only its most specific matching group. A bot with its own group **ignores every rule under `*`**, so shared rules must be repeated
- [ ] Staging and preview sites are protected by login or `noindex`, and production did not inherit either
- [ ] The CDN, firewall or bot protection does not challenge or block wanted crawlers
- [ ] No endless URL spaces: calendars, filter combinations, session IDs
- [ ] Large sites (tens of thousands of URLs): server logs show crawlers spending time on useful pages

## 2. Indexing and canonicals

- [ ] Every page that should rank has no `noindex` in the robots meta **or** the `X-Robots-Tag` header
- [ ] Pages that should not rank (thank-you, internal search, thin archives) use `noindex` and are **not** blocked in robots.txt, or the `noindex` is never seen
- [ ] No unintended `nosnippet`, `max-snippet:0` or `max-image-preview:none`. `max-image-preview:large` suits image-led pages
- [ ] Exactly one canonical per page, absolute, in the server HTML, to a 200 indexable URL
- [ ] Canonicals are self-referencing on preferred pages. No inherited layout canonical points every page at the homepage
- [ ] Signals agree: redirects, canonical, sitemap, internal links and `og:url` all use the same URL
- [ ] Protocol, host, trailing slash and letter case each resolve to one version
- [ ] JavaScript does not change the canonical
- [ ] Paginated pages canonicalise to themselves, not to page 1
- [ ] Parameter URLs canonicalise to the clean version when the content is the same

## 3. Sitemap

- [ ] Valid XML with absolute URLs, at most 50,000 URLs or 50 MB uncompressed per file. An index if split
- [ ] Contains every canonical, indexable 200 URL and nothing else. Compare with the route list both ways
- [ ] Generated from the same data as the routes, so new pages appear automatically
- [ ] `lastmod` is the real date of the last significant change. **Build time on every URL (`new Date()`) is wrong** and teaches Google to ignore it. Omit it when unknown
- [ ] Image, video, news or `hreflang` entries only where they apply

## 4. URLs, status codes and redirects

- [ ] Short, readable, lowercase, hyphenated and stable
- [ ] Unknown URLs, including unknown dynamic slugs, return a real 404, not 200 and not a redirect to the homepage
- [ ] The 404 page helps people continue
- [ ] Permanent moves use 301 or 308 in one hop. No chains or loops
- [ ] Old URLs with traffic or links redirect to the closest equivalent
- [ ] Removed content with no replacement returns 404 or 410
- [ ] No 5xx. Planned downtime uses 503
- [ ] No important content exists only behind a `#fragment`

## 5. Rendering

- [ ] Main content, headings, links, metadata and JSON-LD are in the raw HTML. Many AI crawlers do not run JavaScript
- [ ] Raw and rendered versions agree on title, canonical, robots and main content
- [ ] No `noindex` in raw HTML that JavaScript later removes: Google may skip rendering
- [ ] Content hidden for animation (`opacity: 0`) becomes visible without scrolling or scripts
- [ ] Tabs and accordions keep their content in the DOM
- [ ] No console or hydration error removes content
- [ ] Consent banners, pop-ups and geolocation do not replace content for crawlers

## 6. Titles and descriptions

- [ ] Present, unique, and specific to the page. Name the subject first, brand once at the end
- [ ] Wording matches what people search for and what the page delivers. No repeated keywords or boilerplate
- [ ] The title and main heading agree, so Google has less reason to rewrite the title
- [ ] The important words come early enough to survive truncation
- [ ] Brand is not duplicated by a title template
- [ ] Descriptions summarise the page and give a concrete reason to click. Google may choose its own snippet

## 7. Content and trust

- [ ] Each important page has one clear purpose and satisfies it without another search
- [ ] Pages do not compete for the same intent. Merge or differentiate overlaps
- [ ] Specific and original: real examples, process, numbers, prices, constraints, first-hand experience
- [ ] No placeholder, sample or unverifiable claims presented as real
- [ ] Location or service pages differ in substance, not only in a swapped name
- [ ] Clear who wrote it, who runs the site, and how to contact them. Authors link to a real profile
- [ ] Claims that need support have it. Health, money, legal and safety topics need the most care
- [ ] Dates are visible where they matter, and honest. Update the date only after a real change
- [ ] AI-assisted text is checked, accurate and adds something
- [ ] Spelling, facts, prices and contact details are correct and agree across pages
- [ ] Obvious visitor questions with no page or answer are listed as content gaps. State what the suggestion is based on. Do not invent search volumes

## 8. Headings and semantic HTML

- [ ] A visible main heading says what the page is about
- [ ] Subheadings describe their sections. Someone reading only headings understands the page
- [ ] `header`, `nav`, `main`, `article`, `footer`, lists and tables used for what they are
- [ ] Text is real text, not baked into images or canvas
- [ ] `<html lang>` is correct
- [ ] The `<head>` is valid. A stray invalid element can end it early and push metadata into the body

## 9. Links and architecture

- [ ] Links are `<a href>` with resolvable URLs. Not `onClick`, `button` or `span`
- [ ] Every indexable page has at least one contextual internal link. No orphans
- [ ] Important pages are close to the homepage and linked most
- [ ] Anchor text describes the destination. Linked images have `alt`
- [ ] Related pages link to each other: service to case study to article to contact
- [ ] Internal links go straight to the final URL, with no redirects or 404s
- [ ] Breadcrumbs where the site has depth
- [ ] "Load more" and infinite scroll have real paginated URLs behind them
- [ ] Paid links use `rel="sponsored"`, user links `ugc`, untrusted links `nofollow`. Internal links are not `nofollow`
- [ ] Broken outbound links

## 10. Images and video

- [ ] Content images use `<img>`, not CSS backgrounds, with concise, contextual `alt`. Decorative ones use `alt=""`
- [ ] Descriptive filenames, near relevant text
- [ ] Correct dimensions, modern formats, responsive `srcset` and `sizes`
- [ ] Main image loads eagerly with high priority. Those below the fold load lazily
- [ ] Key videos have a dedicated page or prominent place, a thumbnail, a crawlable file or embed, and captions or a transcript

## 11. Structured data

Google's gallery lists these types: Article, Breadcrumb, Carousel, Course list, Dataset, Discussion forum, Education Q&A, Employer aggregate rating, Event, Image metadata, Job posting, Local business, Math solver, Movie, Organization, Product, Profile page, Q&A, Recipe, Review snippet, Software app, Speakable, Subscription and paywalled content, Vacation rental, Video.

| Page | Consider |
|------|----------|
| Homepage | `Organization` (or a specific subtype) and `WebSite` |
| Any page with hierarchy | `BreadcrumbList` matching the real path |
| Article | `Article` or `BlogPosting` |
| Author or team member | `ProfilePage` with `Person` |
| Product | `Product` with `Offer` |
| Physical location | Specific `LocalBusiness` subtype |
| Vacancy | `JobPosting`, removed when it closes |
| Service | `Service` is valid vocabulary but has no Google rich result. Say so |

- [ ] JSON-LD parses, is in the server HTML, and escapes `<`
- [ ] It describes what is visible on that page, with the same values
- [ ] Required properties are present. Recommended ones only when true
- [ ] Entities connect through stable `@id` values. No conflicting duplicates of the same entity
- [ ] URLs and images are absolute and reachable. Dates use ISO 8601 with a timezone
- [ ] `sameAs` lists only real official profiles
- [ ] Reviews and ratings are genuine, visible and not self-serving. A business's reviews of itself on its own site do not earn stars
- [ ] `Offer` prices, currency and availability are current
- [ ] Pages with markup are not blocked or `noindex`
- [ ] Checked with the Rich Results Test (Google eligibility) and validator.schema.org (vocabulary), or listed as not validated

## 12. Social previews

- [ ] `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`, `og:image` on every shareable page
- [ ] Image URL is absolute on the production host, returns 200 without login, about 1200×630, readable when small, reasonable in size
- [ ] `og:image:alt`, width and height set
- [ ] `twitter:card` is `summary_large_image`. Other Twitter tags may fall back to Open Graph
- [ ] Articles include published and modified times
- [ ] Key pages have a relevant image rather than one generic one
- [ ] Metadata is available to bots that do not run JavaScript

## 13. Site identity

- [ ] Homepage `WebSite` markup has `name` and `url`, matching `og:site_name` and visible branding
- [ ] Favicon linked from the homepage: square, stable URL, crawlable, larger than 48×48. Google's documented formats are BMP, GIF, ICO, PNG, JPEG, PPM and TIFF, so **offer a PNG or ICO beside an SVG**
- [ ] Apple touch icon. Manifest with name, colours and 192 and 512 px icons if installable
- [ ] Name, address, phone and email agree across the site, markup and external profiles

## 14. Core Web Vitals and performance

A page passes when the 75th percentile meets all three, for mobile and desktop separately.

| Metric | Good | Common causes when it fails |
|--------|------|-----------------------------|
| LCP | ≤ 2.5 s | Slow server, late-discovered or lazy main image, blocking CSS or fonts, client-only rendering, entrance animation hiding the main element |
| INP | ≤ 200 ms | Long tasks, heavy hydration, expensive handlers, third-party scripts |
| CLS | ≤ 0.1 | Media without dimensions, font swaps, late banners, animating layout properties |
| TTFB (supporting) | ≤ 0.8 s | No caching, redirects, cold starts, distant server |

- [ ] The LCP element is identified on each template, found in the initial HTML, and prioritised
- [ ] JavaScript per route is reasonable. Third parties are deferred or removed
- [ ] Fonts are self-hosted, subset, few in number, with a matched fallback
- [ ] Text responses use Brotli or gzip. Hashed assets are cached long-term
- [ ] Static pages are served from cache. The back/forward cache is not blocked
- [ ] Preload and preconnect only for what is truly critical
- [ ] Pages stay usable on a mid-range phone and slow network

Core Web Vitals are used in ranking, but relevance matters more. Do not chase a perfect score.

## 15. Mobile and page experience

- [ ] `width=device-width, initial-scale=1`, and zoom is allowed
- [ ] Mobile has the same content, links, metadata and structured data as desktop. Google indexes the mobile version
- [ ] No horizontal scrolling. Text is readable. Targets are at least 24×24 px, ideally about 44
- [ ] No intrusive pop-up covers the content on arrival
- [ ] The main action is easy to find and works
- [ ] Contrast, focus, labels and keyboard use are sound. These matter for people; do not claim they are ranking factors

## 16. AI search

Google's position: this is still SEO. No special files, markup, writing style or content chunking are needed. A page must be indexed and eligible for a snippet, and the site must not be excluded by the generative AI control in Search Console.

**Crawler access is a business decision.** Report the current effect and ask. Do not change it silently.

| Token | Purpose | robots.txt |
|-------|---------|------------|
| `Googlebot` | Search, including AI features in Search | Honoured |
| `Google-Extended` | Gemini training and some grounding. Does not affect Search | Honoured (a token, not a visitor in logs) |
| `Bingbot` | Bing and Copilot | Honoured |
| `OAI-SearchBot` | ChatGPT search results | Honoured |
| `GPTBot` | OpenAI training | Honoured |
| `ChatGPT-User` | Fetches when a user asks | May not apply |
| `Claude-SearchBot` | Claude search results | Honoured |
| `ClaudeBot` | Anthropic training | Honoured |
| `Claude-User` | Fetches when a user asks | Honoured |
| `PerplexityBot` | Perplexity search results | Documented as respected |
| `Perplexity-User` | Fetches when a user asks | Generally ignored |

- [ ] Search bots are allowed if the owner wants visibility. Allowing `GPTBot` or `ClaudeBot` alone does **not** address the search bots
- [ ] Training bots are allowed or blocked on purpose
- [ ] The CDN's AI bot setting matches robots.txt. Confirm with logs when available
- [ ] No `nosnippet` or low `max-snippet` limiting AI features by accident
- [ ] Content is clear, specific and quotable because it is useful: direct answers, definitions, facts with sources, original data
- [ ] The business is described consistently across the site and trusted profiles
- [ ] If `llms.txt` exists, it is accurate and its links work. Do not credit it with search benefits

## 17. Local, shop and international

Skip with a reason when they do not apply.

**Local**
- [ ] Real address or service area, phone, hours and map on the site. Specific `LocalBusiness` markup
- [ ] Google Business Profile and Bing Places claimed and consistent (owner action)
- [ ] Location pages only for places really served, with unique content

**Shop**
- [ ] `Product` data matches the page and any merchant feed: price, availability, identifiers, shipping, returns
- [ ] Variants, filters and out-of-stock products have a deliberate URL and index policy
- [ ] Category pages have useful content and crawlable product links

**International**
- [ ] One URL per language or region. No forced redirect by IP
- [ ] `hreflang` is reciprocal, self-referencing, uses valid codes, points to canonical 200 URLs, and has `x-default` where useful
- [ ] Content, metadata and currency are properly localised

## 18. HTTPS and headers

- [ ] All pages on HTTPS with a valid certificate. HTTP redirects permanently in one hop. No mixed content
- [ ] HSTS, CSP, `nosniff`, frame protection and `Referrer-Policy` are set, and the CSP does not break rendering or analytics. This is security, not a ranking lever
- [ ] No hacked content, injected links or unexpected indexed pages

## 19. Framework notes

**Next.js App Router** (check the installed version's docs)
- [ ] `metadataBase` is the production origin, never localhost or a preview URL
- [ ] Each page exports its own metadata. **Merging is shallow**: a page that sets `openGraph` replaces the parent's whole object, losing its images and site name
- [ ] Canonical set per page, not once in the root layout
- [ ] Title template applied once. A layout's template does not apply to a page in the same segment
- [ ] `generateMetadata` handles missing items and shares its fetch with the page
- [ ] Dynamic pages stream metadata into `<body>` for browsers and Googlebot. Bots that cannot run JavaScript get it in `<head>` through `htmlLimitedBots`. Setting that option replaces the default list. Test with a bot user agent before calling metadata missing
- [ ] `sitemap.ts`, `robots.ts`, `opengraph-image` and icons return the right output in a production build
- [ ] `generateStaticParams` covers public slugs. Unknown ones return 404
- [ ] Main content is not trapped in client-only components or `ssr: false`
- [ ] Preview deployments are not indexable

**Other server-rendered frameworks:** same checks through their own head and sitemap tools.
**Client-only apps:** prerender or server-render public pages. Missing routes need a real 404 or `noindex`.
**Static HTML:** look for copied `<head>` blocks with the wrong title, canonical or social tags.

## 20. Measurement and off-site

Mostly owner actions. Mark "Unknown" without access.

- [ ] Google Search Console and Bing Webmaster Tools verified, sitemap submitted
- [ ] Page indexing, Core Web Vitals, structured data, manual actions and security reports reviewed
- [ ] Generative AI performance report and control checked in Search Console
- [ ] Queries with many impressions and few clicks, and pages just off the first page, reviewed for quick gains
- [ ] Analytics records real goals such as enquiries, and respects consent
- [ ] IndexNow considered for faster discovery by Bing and other participating engines. Google does not use it
- [ ] Legitimate mentions: clients, partners, directories people use, industry sites. Never bought links
- [ ] Record a baseline before big changes. Results can take weeks

## 21. Spam policy risks

- [ ] Cloaking, sneaky redirects, hidden text or links
- [ ] Doorway pages, scaled low-value content, scraping, thin affiliation, abused expired domains
- [ ] Keyword stuffing, link schemes, undisclosed paid links
- [ ] Third-party content published to exploit the site's reputation
- [ ] Back button hijacking: scripts that alter browser history so people cannot leave
- [ ] Misleading functionality, malware, hacked content, unmoderated user spam
- [ ] Fake or undisclosed incentivised reviews, and markup for invisible or false content
