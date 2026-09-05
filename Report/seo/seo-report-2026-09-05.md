# SEO Audit Report — 4wordtech
Date: 2026-09-05
Scope: Full App Router site — `/`, `/services`, `/work`, `/work/[slug]`, `/about`, `/contact`, `/process`, `/pricing`, `/blog`, `/blog/[slug]`, `/careers`, `/faq`, `/privacy`, `/terms`, plus `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, `llms.txt`, security headers (local `npm run dev` verification)

## Summary
Technical SEO for 4wordtech remains strong: dynamic robots/sitemap, absolute canonicals, OG/Twitter with a 1200×630 image, security headers, AI-bot allow rules, `llms.txt`, and SSR/SSG HTML with JSON-LD. The largest ranking risk was thin blog bodies; those were replaced this session with full articles. Remaining gaps are mostly trust/content placeholders (contact/social, example work, stub legal pages) and post-deploy measurement (GSC, Lighthouse, Rich Results).

## 1. Technical SEO
- robots.txt: Served from `src/app/robots.ts`. Allows `/` for `*` and explicit AI bots (`GPTBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Bingbot`). Sitemap: `https://4wordtech.com/sitemap.xml`. Not blocked with `Disallow: /`. Verified locally at `/robots.txt`.
- Sitemap: `src/app/sitemap.ts` builds from static routes + `projects` + `posts`. Blog `lastmod` uses post dates; other URLs use generation time. No `priority`/`changefreq`. API routes excluded. Verified locally at `/sitemap.xml` (18 URLs).
- Canonicals: Absolute canonicals via `metadataBase` + `pageMetadata()` / layout. Homepage → `https://4wordtech.com`; FAQ → `https://4wordtech.com/faq`; blog posts self-reference. Tracking params N/A (no param-driven content URLs).
- URL structure: Lowercase, hyphenated, shallow (`/blog/briefing-an-it-studio`, `/work/payflow`). No query-param content traps.
- Status codes / redirects: Custom `src/app/not-found.tsx` returns real HTTP 404 (verified). No URL rename redirect map yet (N/A). HTTP→HTTPS must be enforced at host/CDN in production.
- Indexing (noindex audit): Layout sets `index, follow`. No accidental sitewide `noindex`. Low-value separation via noindex not required at current ~18 URL scale.
- Pagination / infinite scroll: N/A — no paginated listings.
- Crawl budget / indexation hygiene: N/A at this scale; no faceted crawl traps.
- Raw HTML vs rendered HTML: Titles, descriptions, canonicals, nav links, article copy, and JSON-LD present in initial HTML. Hero/ProcessStrip are client components but SSR with real text (`sr-only` titles on process steps).

## 2. Core Web Vitals & Performance
- LCP: Not measured with Lighthouse this session. Hero is typography-led (no LCP photograph); `next/font` (Inter + Geist) self-hosts/preloads. Target < 2.5s — verify on production.
- INP: Not measured. Motion used with `useReducedMotion` in several components. Target < 200ms.
- CLS: Not measured. Work visual slots reserve `min-h`; few content images. Target < 0.1.
- TTFB: Not measured against production origin. Static/prerendered marketing routes should be edge-friendly once deployed. Target < 800ms.
- Notes: Route-level code-splitting via App Router. No third-party analytics scripts yet. No CI performance budget. Prefer WebP/AVIF + descriptive filenames when real screenshots are added. Do not lazy-load any future LCP image.

## 3. On-Page SEO
- Title tags: Unique per route via Metadata API. Pattern: page title · `4wordtech` (homepage includes tagline). Lengths generally SERP-friendly.
- Meta descriptions: Unique on all public pages. Strengthened this session for FAQ, About, Process, Pricing, Careers (~more compelling, closer to ~150 chars where short).
- Heading structure: One H1 per page pattern (Hero, PageHero, blog/work detail, 404). Sections use H2/H3 in logical order.
- Content quality/duplication: Marketing pages have substantive copy. Blog posts now have full article bodies in `src/lib/content.ts` (hook → guidance → studio approach). Work case studies still marked as examples. Privacy/terms remain stub legal copy.
- Image alt text / filenames: Brand `Logo` uses descriptive `alt`; decorative graphics use `aria-hidden` / empty decorative treatment. Few content photos yet.
- Favicon & web app manifest: `icon.svg`, generated `apple-icon` (180×180), `manifest.ts` → `/manifest.webmanifest` with name, theme/background, SVG + PNG icons. No classic `favicon.ico` / dedicated 192×512 PNGs (optional polish).
- Custom 404 page: On-brand copy with links to Home / Services / Work / Contact; returns HTTP 404.
- E-E-A-T signals: About + Contact exist. Blog authored as Organization (appropriate for studio posts). Contact/social/location still marked PLACEHOLDER in `content.ts`. No visible “last updated” on evergreen marketing pages (blog shows publish date).
- Internal linking: Header + footer cover primary/secondary routes with descriptive labels. Blog ↔ CTA links; work detail has next-project links. No obvious sitemap orphans.
- Link markup: Real `<Link>` / `<a href>` navigation. External links use `rel="noopener noreferrer"`. No paid links requiring `nofollow`/`sponsored` yet.

## 4. Semantic & Accessible HTML
`lang="en"` on `<html>`. Landmarks: header / nav / main / footer. Interactive controls use buttons/links. Focus rings present on FAQ summaries and several controls. Full contrast/keyboard audit not device-tested this session. Headlines are real DOM text (not image-baked).

## 5. Structured Data
- Schemas implemented: Organization + WebSite + HowTo (homepage; HowTo matches visible process steps), FAQPage (`/faq`, matches visible Q&A), BlogPosting (`/blog/[slug]` — headline, dates, org author/publisher, image, articleSection).
- Validation status: Not submitted to Google Rich Results Test (needs public deploy). Local HTML contains expected `@type` values.
- Gaps/opportunities: BreadcrumbList when UI breadcrumbs exist; Service/ProfessionalService on `/services` if desired; omit SearchAction until site search exists; do not add AggregateRating on example work.
- Visible-content parity: FAQ/Blog/Org/HowTo mirror on-page content after blog body rewrite.

## 6. Social Metadata (OG/Twitter)
Present sitewide: `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`, `og:locale` (`en_IN`), `og:image` (1200×630 via `opengraph-image`), Twitter `summary_large_image` + title/description/image. Absolute URLs resolve via `metadataBase` (local HTML correctly uses localhost origin for images during `npm run dev`). Debugger tests (Facebook/LinkedIn/X) still need the live domain.

## 7. AI Crawler Access (AEO/GEO)
- robots.txt AI bot access: Explicitly allowed (intentional, not a stale block).
- Server/CDN log confirmation: Not available in this session — confirm post-deploy.
- llms.txt present: Yes — `public/llms.txt` with site summary and key URLs.
- Raw vs rendered HTML parity: Strong (SSR/SSG).
- Extraction-friendly content structure: FAQ Q&A; services problem/solution lists; blog leads with a direct answer then detail.

## 8. Mobile & Responsive
Viewport confirmed in HTML: `width=device-width, initial-scale=1` (now explicit in `layout.tsx` viewport export + `themeColor`). Responsive Tailwind layouts and mobile nav. Tap targets / horizontal scroll not device-lab tested this session.

## 9. International SEO
N/A — single locale (`en` / OG `en_IN`). No hreflang.

## 10. Framework
Next.js App Router with static generation for marketing pages and SSG for blog/work slugs. Native Metadata API sitewide. `robots.ts` + `sitemap.ts` generated from route data. Not a client-only SPA — appropriate for organic search.

## 11. Security
- HTTPS/mixed content: Production host must force HTTPS; local verify was HTTP. No third-party mixed assets in core pages.
- Security headers: Present in `next.config.ts` and verified on local responses — HSTS, CSP, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`. CSP still allows `'unsafe-inline'` for scripts/styles (Next.js practical constraint).
- Certificate: Validate on live `4wordtech.com` (not checkable from this local audit).

## 12. Measurement & verification
- Rendered source tags confirmed: Yes (local) — title, description, canonical, robots, viewport, OG/Twitter, icons, manifest, JSON-LD; blog article body present (no “placeholder body”).
- Lighthouse Performance + SEO: Not run this session — recommend after deploy.
- Rich Results Test: Pending public URL (FAQ + homepage + one blog post).
- Live robots.txt + sitemap: Correct locally; confirm on production domain after deploy.
- Accidental noindex: No.
- Search Console / Bing Webmaster Tools: Recommend verify `4wordtech.com`, submit sitemap, monitor Coverage + Core Web Vitals.

## Issues found (prioritized)
| Priority | Issue | Page(s)/Scope | Recommended fix |
|---|---|---|---|
| High | Contact/social/location still PLACEHOLDER | Sitewide E-E-A-T | Replace placeholders in `src/lib/content.ts` with real details |
| Medium | Example work / metrics are samples | `/work`, `/work/*` | Replace with real case studies before promoting ratings schema |
| Medium | Privacy/terms stub copy | `/privacy`, `/terms` | Lawyer-reviewed policies |
| Medium | No Lighthouse/CrUX/GSC yet | Whole site | Deploy → PSI + Rich Results + Search Console/Bing |
| Low | Dedicated PNG icons 192/512 | Manifest / PWA polish | Optional icons beyond SVG + apple-touch |
| Low | No BreadcrumbList / Service schema | Interior pages | Add when UI supports breadcrumbs / richer entities |
| Low | CSP `'unsafe-inline'` | Global headers | Tighten with nonces when feasible |

## Anti-patterns checked
None found for keyword stuffing, cloaking, hidden text/links, doorway pages, bought links, invisible structured data, or robots.txt blocking pages you intend to rank. Example/placeholder work and stub legal pages remain quality risks, not manipulative anti-patterns.

## Changes made this session
- Replaced thin blog placeholder copy with full article bodies in `src/lib/content.ts`; blog page renders `post.body`
- Enriched BlogPosting JSON-LD (`image`, `articleSection`, `inLanguage`)
- Explicit viewport (`width` / `initialScale` / `themeColor`) in `src/app/layout.tsx`
- Stronger meta descriptions for FAQ, About, Process, Pricing, Careers
- Manifest now includes PNG `apple-icon` entry alongside SVG icon
- Wrote this report to `Report/seo/seo-report-2026-09-05.md`

## Next steps
1. Deploy and confirm live `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/opengraph-image`, and security headers over HTTPS.
2. Verify domain in Google Search Console + Bing Webmaster Tools; submit the sitemap.
3. Replace PLACEHOLDER contact/social fields and example work with real assets — highest remaining trust lever.
4. Run Lighthouse (Performance + SEO) and Rich Results Test on homepage, FAQ, and one blog URL.
5. Optionally add 192/512 PNG icons and tighten CSP with nonces when ready.
