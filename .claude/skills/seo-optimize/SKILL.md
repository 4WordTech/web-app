---
name: seo-optimize
description: >-
  Audits and improves website SEO: crawling and indexing, robots.txt, sitemaps,
  canonicals, redirects, titles, descriptions, content quality, internal links,
  images, structured data (JSON-LD), Open Graph, Core Web Vitals, mobile,
  hreflang, and visibility in AI search (AI Overviews, ChatGPT, Claude,
  Perplexity). Audits write one report file (Report/seo.md). Use when the user
  mentions SEO, search rankings, meta tags, sitemaps, page speed, rich results,
  social previews, AI search visibility or getting more visitors, asks for an SEO
  audit or report, or types /seo-optimize. Also use when creating or editing a
  public page, layout, route or its metadata in any framework, so SEO is built
  in; that mode writes no report.
argument-hint: "[audit | fix | page path or URL]"
---

# SEO optimization

Help real people find, open and trust the site. Work from evidence in the **delivered HTML**, separate search engine rules from folklore, and spend effort where it changes results.

## Output contract

- An audit creates or changes one report file: `Report/seo.md`. Same path every run, no date in the name.
- If it exists, read it first, then **overwrite** it. Git holds the history. Never append a second report to it.
- No companion files: no per-page notes, JSON, Lighthouse output or screenshots in the repo. Raw output goes to the system temp or session scratch directory.
- If subagents are used, they return findings as text. Only the main session writes the report.
- Build mode writes no report.

## Choose the mode

| Mode | When | Do | Report |
|------|------|----|--------|
| **Build** | Creating or editing a page as part of other work | Apply the [page essentials](#page-essentials) to the pages touched, check the output | None |
| **Audit** | "Audit", "check", "report", or `/seo-optimize` alone | Full workflow. Do not change site code | Write `Report/seo.md` |
| **Fix** | "Fix", "optimize", "improve" | Audit if there is no current report, then fix by priority and verify | Update the same `Report/seo.md` |

## Ground rules

1. **Evidence or it is not a finding.** Give a file path or URL and what was observed. Never estimate a metric: write "Not measured".
2. **Never promise rankings**, rich results or AI citations. Eligibility is not a guarantee.
3. **Never invent facts** to fill a gap: reviews, ratings, clients, credentials, addresses, statistics or dates. Ask, or list it as input needed.
4. **Label the basis** of each finding: `Rule` (documented by a search engine), `Standard` (HTML, HTTP, WCAG) or `Practice` (sensible convention). A `Practice` finding is never above MEDIUM.
5. **Do not report folklore.** See [Not defects](#not-defects).
6. **Check anything that changes.** Rich result types, crawler names and AI search guidance were last verified in December 2026. When a finding depends on one, confirm it in the [primary sources](#primary-sources).

## Audit workflow

Copy this list and tick it off:

```
- [ ] 1. Map the site
- [ ] 2. Collect the delivered output
- [ ] 3. Work through the checklists
- [ ] 4. Measure performance
- [ ] 5. Verify and prioritise
- [ ] 6. Write Report/seo.md
- [ ] 7. Check the report, then summarise in chat
```

### 1. Map the site

1. Read the project docs, the framework config and the previous report if any.
2. Record the framework, its installed version, the rendering mode and the production origin. Read docs for that version; Next.js 16 ships them in `node_modules/next/dist/docs/`.
3. List every public route, including dynamic ones from their data source. Group by template.
4. Note what each page is for and which search it should answer. A page with no answer to that is itself a finding.
5. Identify the business type and audience. A local firm, shop, publisher and SaaS need different things.

### 2. Collect the delivered output

Source files show intent; delivered HTML shows the truth.

1. Build and run the production server (`npm run build`, then `npm start`) on a free port. A dev server is not valid for performance or headers. Stop only the server you started.
2. For **every** indexable URL, or every template plus a sample on large sites, fetch raw HTML without running JavaScript. Record: status, final URL, title, description, canonical, robots meta and `X-Robots-Tag`, `h1`, word count of main content, internal links, images without `alt`, JSON-LD types, Open Graph tags, `lang`.
3. Write any extraction script to the temp directory and use an HTML parser, not regex alone.
4. Compare across pages for duplicates, gaps, and mismatches with the sitemap and internal links.
5. Fetch `/robots.txt`, the sitemap, the manifest, icons, social images, and a URL that does not exist.
6. If the site is live and reachable, repeat the key checks there: redirects between `http`/`https` and `www`/non-`www`, headers, compression, and whether the CDN blocks crawlers. Keep local and live results separate. Read only; do not submit forms or run load.
7. Render key pages in a browser at mobile and desktop sizes when one is available, to compare the rendered DOM and see what users see.

### 3. Work through the checklists

Go through every section of [checklists.md](checklists.md). Mark a section N/A only with a reason.

### 4. Measure performance

- Prefer field data (Search Console, PageSpeed Insights, CrUX) at the 75th percentile, split by mobile and desktop.
- Otherwise run Lighthouse against the production build for each main template: `npx --yes lighthouse <url> --output=json --output-path=<temp file>`. Use the median of three runs and label it **lab**.
- Lighthouse cannot measure INP. Report Total Blocking Time as a lab proxy and say so.
- If nothing could be run, write "Not measured" with the reason.

### 5. Verify and prioritise

Recheck each candidate in the delivered HTML and try to disprove it: is it set by a parent layout, handled by the framework, or intentional? Merge findings that share a cause and list the affected URLs.

| Priority | Use when |
|----------|----------|
| **CRITICAL** | Important pages cannot be crawled, indexed or opened, or there is a spam policy or manual action risk |
| **HIGH** | Clear loss on important pages: wrong canonicals, missing or duplicate titles, content absent from HTML, failing Core Web Vitals, thin or untrue key content, broken main links |
| **MEDIUM** | Limits understanding, clicks or eligibility: weak descriptions, missing useful schema, poor internal links, broken social previews |
| **LOW** | Small improvement or polish |

Then order by impact against effort. Content, trust and indexing problems usually outrank tag polish. Say so when they do.

### 6. Write the report

Follow [report-template.md](report-template.md). Every finding needs: ID, priority, basis, affected URLs, evidence, why it matters, fix, and how to verify the fix.

Separate what code can fix from what only the owner can do: Search Console, Business Profile, real case studies, reviews, legal text, DNS.

### 7. Check, then summarise

- Every cited path or URL exists and shows what is claimed. Counts match.
- No placeholder text remains. Nothing unmeasured reads as passed.
- `git status --short` shows no new file from this audit except `Report/seo.md`.

In chat, give the verdict, counts, top actions and report path. Do not paste the whole report.

## Fix mode

1. Fix in priority order. Fix shared causes in the layout, metadata helper or data source instead of page by page.
2. Ask before changing URLs, removing or merging pages, adding `noindex`, changing crawler access, or altering claims about the business.
3. A changed URL needs a permanent redirect, updated internal links, canonical and sitemap entry in the same change.
4. Keep the site's voice and design. Do not add visible filler text for search engines.
5. Rebuild, fetch the affected pages again, and confirm the change in delivered HTML. Run types and lint.
6. Update the same `Report/seo.md`: move fixed items to "Fixed" with the evidence.

## Page essentials

For every public page, in any mode:

- [ ] Returns 200 at one clean URL, with its main content and links in the server HTML
- [ ] Unique, specific `<title>` and a description that gives a reason to click
- [ ] Self-referencing absolute canonical. No accidental `noindex`
- [ ] A clear main heading, then logical structure in semantic HTML
- [ ] Answers the visitor's question early, with accurate and specific content
- [ ] Reached by a real `<a href>` from a relevant page, with descriptive text
- [ ] Images have dimensions, suitable `alt` and `sizes`. The main image is not lazy-loaded
- [ ] Open Graph title, description, URL and an absolute image
- [ ] JSON-LD only where a supported type matches visible content
- [ ] In the sitemap if indexable, absent if not
- [ ] Works on a small screen and by keyboard

## Not defects

Do not report these as SEO problems:

- Titles or descriptions outside a character count. Google sets no limit; it truncates to fit. Around 50 to 60 and 120 to 160 characters are display guides. Report only when the important words are cut off or the text is vague
- More than one `h1`, or skipped heading levels. Raise them under accessibility if they confuse people
- Low word count on its own, or "keyword density"
- A missing `keywords` meta tag, sitemap `priority` or `changefreq`
- A missing `llms.txt`. Google ignores it and other engines do not document a need for it
- A Lighthouse score below 100 when Core Web Vitals pass
- Missing `FAQPage`, `HowTo` or `SearchAction` markup. Google no longer shows those features. Existing valid markup is harmless; never sell it as a rich result
- "Low E-E-A-T score". No such score exists. Report the concrete gap, such as no named author or no contact details
- Missing structured data types that do not match the page
- Duplicate content as a "penalty". The real issue is which URL gets chosen and diluted signals
- Missing `hreflang` on a single-language site

## Never do

Keyword stuffing, hidden text, cloaking, doorway pages, bought or exchanged links, scaled low-value pages, scraped content, fake or undisclosed incentivised reviews, markup for content users cannot see, fake freshness dates, back button hijacking, or renting the site's reputation to third-party content. If found, report as CRITICAL or HIGH and never as a tactic.

## Primary sources

- Google changes: https://developers.google.com/search/updates
- Supported rich results: https://developers.google.com/search/docs/appearance/structured-data/search-gallery
- AI search guidance: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- AI controls: https://developers.google.com/search/docs/fundamentals/gen-ai-controls
- Spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Core Web Vitals: https://web.dev/articles/vitals
- OpenAI crawlers: https://developers.openai.com/api/docs/bots
- Anthropic crawlers: https://support.claude.com/en/articles/8896518
- Perplexity crawlers: https://docs.perplexity.ai/docs/resources/perplexity-crawlers

## Maintaining this skill

`.claude/skills/seo-optimize/` and `.cursor/skills/seo-optimize/` must stay identical. Edit one, then copy it over the other.
