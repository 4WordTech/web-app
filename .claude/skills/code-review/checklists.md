# Code review checklists

Prompts for what to look for, not a list of findings. Skip what does not apply. Anything you spot still goes through verification in SKILL.md.

## Contents

1. [Security and trust boundaries](#1-security-and-trust-boundaries)
2. [Correctness and data flow](#2-correctness-and-data-flow)
3. [React](#3-react)
4. [Next.js App Router](#4-nextjs-app-router)
5. [Error handling and resilience](#5-error-handling-and-resilience)
6. [Forms and user-facing behaviour](#6-forms-and-user-facing-behaviour)
7. [Accessibility](#7-accessibility)
8. [Performance](#8-performance)
9. [TypeScript](#9-typescript)
10. [CSS and styling](#10-css-and-styling)
11. [Tests](#11-tests)
12. [Dependencies, config and delivery](#12-dependencies-config-and-delivery)
13. [Structure](#13-structure)
14. [Dead code and duplication](#14-dead-code-and-duplication)
15. [Reuse and simplification](#15-reuse-and-simplification)
16. [Comments and documentation](#16-comments-and-documentation)

---

## 1. Security and trust boundaries

Mapped to OWASP Top 10:2025.

**Access control (A01)**
- [ ] Every protected page, route handler and server action checks authentication itself. A layout, page or proxy check does not protect an action
- [ ] Ownership is checked, not only login: can user A pass user B's ID?
- [ ] Role and price-like values come from the server, never the client
- [ ] Server-side fetches of user-supplied URLs are allowlisted (SSRF), including redirects
- [ ] Redirect targets from query params are restricted to same-origin paths (`//evil.com` and backslash forms included)
- [ ] State changes never happen on GET. Cookie-authenticated route handlers have CSRF protection
- [ ] CORS does not reflect arbitrary origins, especially with credentials

**Misconfiguration (A02)**
- [ ] Security headers set: CSP, HSTS, `nosniff`, frame protection, `Referrer-Policy`, `Permissions-Policy`
- [ ] CSP allows what the app needs and no wildcard it does not. Note `unsafe-inline` or `unsafe-eval` in production
- [ ] No debug routes, verbose errors, public source maps or default credentials in production
- [ ] `images.remotePatterns` is not open to any host

**Supply chain (A03)**: see section 12

**Secrets and cryptography (A04)**
- [ ] No keys, tokens or passwords in source, config, fixtures or git history. Check `git log --all -- '.env*'`
- [ ] `.env*` ignored. Nothing secret behind `NEXT_PUBLIC_`, `VITE_` or similar
- [ ] Tokens use `crypto`, not `Math.random()`. Passwords use a slow hash. Secrets are compared in constant time

**Injection (A05)**
- [ ] SQL and NoSQL queries are parameterised. No shell command built from input
- [ ] `dangerouslySetInnerHTML`, `innerHTML` and rendered markdown are sanitised or fully trusted
- [ ] JSON-LD or JSON placed in a `<script>` escapes `<` as `\u003c`
- [ ] User-supplied `href` and `src` reject `javascript:` and unexpected `data:` URLs
- [ ] Email headers (subject, reply-to, name) cannot carry line breaks. HTML email escapes user input
- [ ] File paths from input cannot escape their directory. Uploads check size, type and name

**Design and abuse (A06)**
- [ ] Public endpoints that send email, write data or cost money are rate limited
- [ ] The rate limiter works on the real host: in-memory counters reset and do not share state across serverless instances, and keys must not trust a spoofable `X-Forwarded-For`
- [ ] In-memory maps are bounded. Request bodies and string lengths are capped
- [ ] Regexes run on user input cannot backtrack catastrophically

**Authentication and sessions (A07)**
- [ ] Cookies are `HttpOnly`, `Secure`, `SameSite`. Sessions expire, rotate at login and end at logout
- [ ] Login and reset responses do not reveal whether an account exists

**Integrity and logging (A08, A09)**
- [ ] Webhook signatures are verified against the raw body and replays are rejected
- [ ] Third-party scripts are necessary and pinned or integrity-checked where possible
- [ ] Failures that matter are logged. Logs contain no secrets, tokens or needless personal data

**Exceptional conditions (A10)**
- [ ] Auth and validation fail closed: an exception never results in access or silent success
- [ ] Error responses do not leak stack traces, paths or provider messages

**Features that call an LLM**
- [ ] Untrusted text cannot trigger privileged tools. Model output is validated before being rendered or executed. Spend is capped

## 2. Correctness and data flow

- [ ] Conditions: inverted checks, `&&` and `||` precedence, off-by-one, wrong comparison boundary
- [ ] `0`, `""`, `NaN` and `false` handled where truthiness is used. `??` versus `||` chosen on purpose
- [ ] Empty, one-item, very large and duplicate inputs
- [ ] `find`, `[0]`, `.at()`, `Map.get` and regex matches that may return `undefined`
- [ ] Missing `await`, unhandled promises, `async` callbacks inside `forEach`
- [ ] `Promise.all` where one failure should not discard the rest
- [ ] Races: double submit, out-of-order responses, check-then-act, shared module-level state across requests
- [ ] Mutation of props, shared constants, or arrays via `sort` and `reverse`
- [ ] `sort` comparators return numbers and are consistent
- [ ] Dates: timezone shifts from `new Date("YYYY-MM-DD")`, locale formatting that differs between server and client, daylight saving
- [ ] Numbers: float money, `parseInt` and `Number("")` surprises, division by zero, rounding
- [ ] Strings: Unicode, trimming, case-insensitive comparison, URL encoding
- [ ] Switches and unions handle every case
- [ ] Both sides agree: field names, enum values, units, limits and status codes match between client, server and content
- [ ] Every internal link, anchor, image path and redirect resolves
- [ ] Visible facts agree everywhere they appear (prices, emails, counts). No placeholder content in production

## 3. React

- [ ] Hooks run unconditionally and in the same order
- [ ] Effects that are not needed: derived state, resetting state on prop change (use `key`), event logic, chains of effects, notifying parents
- [ ] Effects that remain have correct dependencies and clean up listeners, timers, observers, animation frames and requests
- [ ] No stale closures in timers, listeners and async callbacks
- [ ] Fetches in effects ignore or abort outdated responses
- [ ] Subscriptions to browser stores use `useSyncExternalStore` or handle the server snapshot
- [ ] Keys are stable and unique. Index keys only on lists that never reorder
- [ ] No component defined inside another component (it remounts every render)
- [ ] No side effects, mutation or ref reads during render
- [ ] Inputs do not switch between controlled and uncontrolled
- [ ] `{count && <X/>}` does not render `0`
- [ ] Hydration matches: no `Date.now()`, `Math.random()`, `window` or locale output in the first render. `suppressHydrationWarning` is not hiding a real mismatch
- [ ] Works under Strict Mode's double-run effects
- [ ] Context values do not re-render large trees needlessly

## 4. Next.js App Router

Check the installed version's docs first.

- [ ] `"use client"` sits as low as possible. Server-only code never reaches a client bundle; sensitive modules import `server-only`
- [ ] Props passed to client components are serialisable and contain no private fields
- [ ] Server actions are treated as public POST endpoints: validate arguments, authenticate, authorise, and return only what the UI needs
- [ ] `params` and `searchParams` are awaited where the version requires it, and validated as user input
- [ ] Unknown slugs call `notFound()`. `generateStaticParams` and `dynamicParams` match the intent
- [ ] `redirect()` and `notFound()` are not swallowed by a surrounding `try/catch`
- [ ] Proxy or middleware matchers cover what they should, are not the only auth check, and skip static assets
- [ ] Caching is deliberate: no per-user data in a shared cache; mutations revalidate the right path or tag
- [ ] Nothing accidentally makes a static route dynamic (`cookies()`, `headers()`, uncached fetch in a layout)
- [ ] Independent fetches run in parallel. Slow ones sit behind `<Suspense>`
- [ ] Server components call shared functions directly instead of fetching the app's own route handlers
- [ ] Route handlers validate method, content type and body, return correct statuses, and suit the chosen runtime
- [ ] `error`, `global-error`, `not-found` and `loading` exist where useful. Error boundaries are client components and offer a retry
- [ ] `next/link` for internal navigation, `next/image` with correct `sizes`, `next/font` for fonts, `next/script` with a sensible strategy
- [ ] `Suspense` wraps `useSearchParams` in static pages
- [ ] Config has no deprecated options, ignored type errors or ignored lint errors

## 5. Error handling and resilience

- [ ] No empty `catch`, and no catch that logs and then reports success
- [ ] External calls check `response.ok`, set a timeout, and handle malformed JSON
- [ ] Retries are limited, back off, and are safe to repeat
- [ ] Missing environment variables fail clearly, not as `undefined` in a request
- [ ] A failed optional service (analytics, email copy) does not break the main flow
- [ ] Users see a useful message and a way forward. Their input survives the failure
- [ ] `localStorage`, clipboard and other browser APIs are guarded: private mode, denied permission, unsupported
- [ ] Partial failure leaves consistent state

## 6. Forms and user-facing behaviour

- [ ] The server validates everything the client validates, with the same limits
- [ ] Pending, success, error and empty states all exist. Double submission is prevented
- [ ] Correct `type`, `name`, `autocomplete` and `inputmode`. Enter submits
- [ ] Buttons inside forms that do not submit have `type="button"`
- [ ] Spam protection does not silently drop real users (honeypot filled by autofill, too-strict timing)
- [ ] The success message is true: the request was really stored or sent
- [ ] Works on small screens, with long content, at 200% zoom, and with back and forward navigation
- [ ] `mailto:`, `tel:` and external links are correct

## 7. Accessibility

WCAG 2.2 AA. Report what blocks or misleads people first.

- [ ] Every action works by keyboard, in a logical order, with no trap
- [ ] Focus is visible and not hidden behind sticky headers
- [ ] Menus and dialogs move focus in, contain it when modal, close on Escape, and return focus
- [ ] Buttons for actions, links for navigation. No click handlers on `div`
- [ ] Every control has an accessible name that includes its visible label. Icon-only buttons are labelled
- [ ] Inputs have real labels. Errors are tied with `aria-describedby`, marked `aria-invalid`, and announced
- [ ] Status changes use a live region that exists before the message
- [ ] ARIA is valid and needed: states update, `aria-controls` points to a real ID, no focusable content inside `aria-hidden`
- [ ] IDs are unique, including when a component renders twice
- [ ] Contrast at least 4.5:1 for text, 3:1 for large text and control boundaries. Meaning never by colour alone
- [ ] Touch targets at least 24×24 CSS px, or spaced to compensate
- [ ] `prefers-reduced-motion` respected in CSS and JavaScript. Motion longer than 5 seconds can be paused
- [ ] Content revealed by animation is still available if JavaScript fails or motion is reduced
- [ ] Headings and landmarks describe the page. There is a skip link and one `main`
- [ ] Meaningful images have alt text. Decorative ones are hidden
- [ ] Zoom is not disabled. Content reflows at 320 px

## 8. Performance

Report only what has a noticeable cost, and say how you know.

- [ ] No oversized client bundle: large libraries for small tasks, whole-library imports, client components that could be server components
- [ ] Main image prioritised and never lazy-loaded. Other images lazy, sized and modern formats
- [ ] Fonts limited to the weights used
- [ ] Scroll, resize and pointer handlers are passive or throttled. No layout thrashing
- [ ] Animations use `transform` and `opacity`, and stop off-screen or in hidden tabs
- [ ] No N+1 queries, unbounded queries, sequential awaits that could be parallel, or missing pagination
- [ ] No quadratic work on lists that can grow
- [ ] No leaks: listeners, intervals, observers, growing caches
- [ ] Third-party scripts are deferred and still needed
- [ ] Memoisation exists where it helps, not everywhere

## 9. TypeScript

- [ ] `strict` is on. No unexplained `any`, `@ts-ignore`, `as unknown as`, or `!` on values that can be missing
- [ ] External data (requests, JSON, env, storage) is validated at runtime, not merely cast
- [ ] Impossible states are unrepresentable where it is simple: discriminated unions over groups of optional flags
- [ ] Types derive from one source rather than being restated
- [ ] Unions are checked exhaustively
- [ ] Exported functions have clear, honest return types

## 10. CSS and styling

- [ ] Tokens are used instead of repeated raw values. The design system document is followed
- [ ] Class names built dynamically are visible to Tailwind's scanner
- [ ] No conflicting utilities, `!important` battles or unexplained `z-index` escalation
- [ ] No horizontal overflow. Long words wrap. `100vh` problems on mobile are handled
- [ ] Hover-only content has a touch and keyboard equivalent
- [ ] Unused selectors, keyframes and custom properties

## 11. Tests

- [ ] Critical paths have tests: validation, money, auth, submission handlers, parsers
- [ ] Tests would fail if the code broke. They assert behaviour, not implementation
- [ ] Failure and boundary cases are covered, not only the happy path
- [ ] No skipped, flaky, order-dependent or network-dependent tests
- [ ] With no tests at all, report **one** finding naming the few that would pay off most

## 12. Dependencies, config and delivery

- [ ] Installed versions checked against published advisories, framework first. State affected range, fixed version, and whether this app uses the vulnerable feature
- [ ] One lockfile, committed and in sync with the manifest
- [ ] Unused, duplicated, deprecated or abandoned packages. Misplaced `dependencies` and `devDependencies`
- [ ] Suspicious package names or unexpected install scripts
- [ ] Runtime version pinned (`engines` or a version file) and still supported
- [ ] Required environment variables are documented without their values
- [ ] CI runs types, lint, tests and build. Workflows use least privilege and do not expose secrets to forks
- [ ] Large binaries, build output and local files are not committed
- [ ] Scripts work on the platforms the team uses

## 13. Structure

Judge against the project's own conventions first. Next.js defaults:

| Area | Belongs in |
|------|------------|
| Routes, layouts, route handlers, metadata files | `src/app/` |
| Shared UI | `src/components/`, feature folders welcome |
| UI used by one route | `components/`, or colocated under that route. Either is fine if consistent |
| Non-UI logic, content, helpers | `src/lib/` |
| Static assets | `public/` |
| Mocks and design sources | Outside `src/`, never imported by the app |

- [ ] Pages mostly compose. Business logic lives where it can be reused and tested
- [ ] `lib/` does not import from `components/` or `app/`. No import cycles
- [ ] Files with several unrelated responsibilities. Length alone is not a defect
- [ ] Naming is consistent. Import paths match filename case exactly: a mismatch works on Windows and macOS but breaks on Linux
- [ ] Barrel files do not pull client code into server bundles or create cycles
- [ ] One source of truth for content, routes, site URL and contact details

Suggest a move only when it fixes a stated problem. Never propose a rewrite for tidiness.

## 14. Dead code and duplication

Before calling anything dead, search for imports, dynamic imports, string references, config, framework conventions, and use in CSS, scripts and docs.

- [ ] Unused files, exports, props, parameters, CSS, assets and dependencies
- [ ] Unreachable branches, permanently on or off flags, commented-out code, leftover `console.log`
- [ ] Old TODOs that describe a real defect
- [ ] The same logic or markup in several places, especially copies that have **already drifted**
- [ ] The same constant or copy text maintained in several files
- [ ] Hand-written code that repeats an existing helper or a platform feature

## 15. Reuse and simplification

- [ ] Extract when there are at least two real uses that change for the same reason. Similar-looking code with different reasons stays separate
- [ ] Each proposal names the file, the API, the call sites and what gets deleted
- [ ] Wrappers that add nothing, options nobody passes, abstractions with one user: remove them
- [ ] Deep nesting that early returns would flatten
- [ ] Components with many boolean props that composition would simplify

## 16. Comments and documentation

- [ ] Comments match the code. Misleading ones are worse than none
- [ ] Non-obvious decisions explain why
- [ ] README setup, scripts and environment steps work as written
- [ ] Docs do not describe removed features
