# SEO report template

Write to `Report/seo.md`, replacing any previous version. Create `Report/` if needed. This is the only file the audit produces.

- Keep the section order. If something does not apply, say why in one line.
- Number findings `SEO-1`, `SEO-2` and so on. A finding still open from the last report keeps its ID; never reuse the ID of a fixed one.
- Priority labels: `CRITICAL`, `HIGH`, `MEDIUM`, `LOW`. Basis labels: `Rule`, `Standard`, `Practice`.
- Status labels: `Pass`, `Issue`, `N/A`, `Not checked`. Use `Pass` only for something actually checked.
- Replace every `<…>`.

````markdown
# SEO report: <site>

| | |
|---|---|
| **Date** | <YYYY-MM-DD> |
| **Commit** | <short hash and branch> |
| **Tested against** | <local production build, live site, or both, with origins> |
| **Stack** | <framework, installed version, rendering mode> |
| **Coverage** | <N of M indexable URLs fetched; templates covered> |

## Verdict

<Two to four sentences: can the site be found and indexed, what holds it back most, what is in good shape.>

| CRITICAL | HIGH | MEDIUM | LOW |
|---|---|---|---|
| <n> | <n> | <n> | <n> |

## Do these first

<Up to 10, by impact against effort.>

| # | Action | Finding | Who | Effort |
|---|---|---|---|---|
| 1 | <action> | SEO-1 | <Code / Owner> | <S / M / L> |

## Health by area

| Area | Status | Key evidence |
|---|---|---|
| Crawling | <status> | <evidence> |
| Indexing and canonicals | | |
| Sitemap | | |
| URLs, status codes, redirects | | |
| Rendering | | |
| Titles and descriptions | | |
| Content and trust | | |
| Headings and semantic HTML | | |
| Links and architecture | | |
| Images and video | | |
| Structured data | | |
| Social previews | | |
| Site identity | | |
| Core Web Vitals and performance | | |
| Mobile and page experience | | |
| AI search | | |
| Local, shop, international | | |
| HTTPS and headers | | |
| Framework | | |
| Measurement and off-site | | |
| Spam policy risks | | |

## Page inventory

<Every indexable URL. On large sites, one row per template plus the exceptions.>

| URL | Status | Title | Description | Canonical | Main heading | Schema | Links in | Findings |
|---|---|---|---|---|---|---|---|---|
| `/` | 200 | <text> | <OK / issue> | <self / other> | <text> | <types> | <n> | <IDs> |

## Performance

| Template | Device | LCP | INP (field) or TBT (lab) | CLS | TTFB | Source |
|---|---|---|---|---|---|---|
| <URL> | <Mobile> | <value> | <value> | <value> | <value> | <Field p75, Lab median of 3, or Not measured and why> |

## Findings

<Highest priority first. Use this block for CRITICAL, HIGH and MEDIUM.>

### SEO-1 · HIGH · <what is wrong, in one line>

- **Affects:** <URLs or template, and source `path:line`>
- **Basis:** <Rule, Standard or Practice, with the source link for a Rule>
- **Evidence:** <what the delivered page showed>
- **Why it matters:** <effect on discovery, clicks or visitors>
- **Fix:** <specific change, with proposed wording or code where useful>
- **Verify:** <how to confirm it worked>

### LOW

| ID | Affects | Issue | Fix |
|---|---|---|---|
| SEO-9 | <URL or path> | <issue> | <fix> |

## Crawler access

| Crawler | Purpose | robots.txt result | CDN or logs |
|---|---|---|---|
| <token> | <search / training / user request> | <allowed / blocked> | <confirmed / not checked> |

## Content opportunities

<Specific gaps or improvements, each with its reason. No invented search volumes.>

| Page or topic | Visitor need | Suggestion | Based on |
|---|---|---|---|
| <page> | <need> | <suggestion> | <evidence> |

## Owner actions

<What code cannot do: accounts, profiles, real evidence, legal text, DNS.>

- [ ] <action>: <why>

## Since the last report

- **Fixed:** <ID, title, how it was verified>
- **Still open:** <IDs>
- **Withdrawn:** <ID and why>

<Or "First report.">

## Not checked

- <item>: <reason, and how to check it>
````
