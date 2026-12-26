---
name: code-review
description: >-
  Reviews the full codebase for bugs, security holes, broken data flow, React and
  Next.js mistakes, accessibility blockers, performance problems, weak structure,
  dead or duplicated code, risky dependencies and missing tests, verifies each
  finding against the code, and writes one report file (Report/code-review.md).
  Use when the user asks for a code review, codebase audit, bug hunt, security
  check, structure audit, dead-code cleanup or refactoring plan, or types
  /code-review. Also reviews a single path or a diff when asked. Does not cover
  SEO; use seo-optimize for that.
argument-hint: "[path | diff | fix]"
---

# Code review

Find the problems that matter, prove each one, and record them in **one file**. A short report of real defects beats a long one padded with guesses.

## Output contract

- The only file a review creates or changes is `Report/code-review.md`. Same path every run, no date in the name.
- If it exists, read it first, then **overwrite** it. Git holds the history. Never append a second report to it.
- No companion files: no per-pass notes, JSON, summaries or fix plans in the repo. Raw tool output goes to the system temp or session scratch directory.
- If subagents are used, they return findings as text. Only the main session writes the report.
- Do not change source code unless the user asked for fixes. See [Fix mode](#fix-mode).

## Scope

| Request | Review |
|---------|--------|
| No argument | Every tracked source, config and script file |
| A path | That path, plus its callers and dependencies for context |
| `diff`, or "my changes" | `git diff` against the merge base with the default branch, plus uncommitted and untracked files. Report only problems the change introduces or exposes |
| `fix` | Fix mode |

Exclude generated and vendored files (`node_modules`, build output, lockfile contents, binaries). SEO, metadata copy, sitemap and robots belong to `seo-optimize`.

## Workflow

Copy this list and tick it off:

```
- [ ] 1. Map the project
- [ ] 2. Run the automated checks
- [ ] 3. Read the code, highest risk first
- [ ] 4. Verify every candidate finding
- [ ] 5. Rank and deduplicate
- [ ] 6. Write Report/code-review.md
- [ ] 7. Check the report, then summarise in chat
```

### 1. Map the project

1. Read `README`, `CLAUDE.md`, `AGENTS.md`, `REVIEW.md` and `DESIGN.md` if present. Their stated rules override the defaults here.
2. List files with `git ls-files`, plus untracked files from `git status --short`. This is the coverage list: the report must account for all of it.
3. Read the manifest and configs. Record the framework and its exact **installed** version.
4. Read documentation for that version before judging framework usage. Next.js 16 ships its own in `node_modules/next/dist/docs/`. Do not flag an API from memory of an older version.
5. Identify entry points (pages, route handlers, server actions, proxy or middleware, scripts), trust boundaries (anything reading user input) and side effects (email, database, network, files).
6. Read the previous report, if any, so each old finding can be marked fixed or still open.

### 2. Run the automated checks

Use the project's own scripts and package manager. Run what exists:

| Check | Typical command |
|-------|-----------------|
| Types | `npx tsc --noEmit` |
| Lint | `npm run lint` |
| Tests | `npm test` |
| Production build | `npm run build` |
| Known vulnerabilities | `npm audit` |
| Unused files, exports, dependencies | `npx --yes knip` |
| Import cycles | `npx --yes madge --circular --extensions ts,tsx src` |

- Do not install packages into the project or edit its config to make a tool run.
- Record each as passed, failed (with the key output) or not run (with the reason). Never imply a check ran when it did not.
- Tool output is a lead, not a finding. Knip misreports framework entry files and dynamic imports; audit reports packages that never reach production. Confirm each one.

### 3. Read the code

Read whole files, not search excerpts. Work through every section of [checklists.md](checklists.md) in this order:

1. Security and trust boundaries
2. Correctness and data flow
3. Framework and React
4. Error handling and resilience
5. Accessibility and user-facing behaviour
6. Performance
7. Types, tests, dependencies and config
8. Structure, dead code, duplication and reuse

For each entry point, trace the data from input to validation, processing, side effect and response. Most serious bugs sit where two files disagree, so open both sides: the form and its handler, the type and the data, the link and the route.

If the repo is too large to read in full, read all security-sensitive code and entry points, sample the rest, and list what was not read.

### 4. Verify every candidate finding

Try to **disprove** each one before keeping it:

1. Reopen the cited lines. Does the code really do that?
2. Is it handled elsewhere: a caller, wrapper, schema, framework default or config?
3. Can the bad state be reached? Name the input or steps that lead to it.
4. Is it intentional? Check nearby comments, docs and `git log -L` or `git blame`.
5. Where cheap and safe, prove it: run the function, send a request to the local server, or grep for every caller. Never test against production or trigger real emails, payments or writes.

Then label it:

| Confidence | Meaning | Where it goes |
|------------|---------|---------------|
| **Confirmed** | Reproduced, or every step is visible in the code | Findings |
| **Likely** | Strong evidence, one assumption that is stated | Findings, with the assumption |
| **Unverified** | Depends on something not visible here (hosting, env values, business rules) | "Needs confirmation", as a question |
| Disproved or speculative | | Dropped |

Do not report:

- Formatting or anything the linter or compiler already enforces (report a failing check once)
- Personal style preferences, or alternatives that are merely different
- "Consider adding" advice with no concrete failure behind it
- Missing validation on values that only trusted code can supply
- Micro-optimisations with no measurable effect
- Hypothetical future requirements
- A rule from the checklist that does not apply to this project

### 5. Rank and deduplicate

Severity is impact combined with how easily it happens. It is separate from confidence: do not raise severity because you are unsure.

| Severity | Use when |
|----------|----------|
| **CRITICAL** | Exploitable security hole, exposed secret, data loss or corruption, or a core flow broken for most users. Fix before the next deploy |
| **HIGH** | Real users will hit wrong behaviour, a failed flow, a crash, or a barrier that blocks assistive technology users |
| **MEDIUM** | Bug on an uncommon path, missing safeguard, or debt already causing inconsistency |
| **LOW** | Real but minor: small cleanup, dead code, unclear naming that misleads |

- One root cause is one finding. List all its locations under it.
- Do not drop LOW findings for length. Put them in the compact table.
- A clean area is a valid result. Never invent findings to fill a section.

### 6. Write the report

Follow [report-template.md](report-template.md). Every CRITICAL, HIGH and MEDIUM finding needs: ID, severity, confidence, `path:line`, evidence, a failure scenario (input or steps → wrong result), and a specific fix.

Never copy a secret's value into the report. Give its location and type, and recommend rotating it.

### 7. Check, then summarise

- Every `path:line` exists and shows what the finding claims.
- The counts in the summary match the findings.
- No placeholder text remains.
- `git status --short` shows no new file from this review except `Report/code-review.md`.

In chat, give the verdict, the counts, the top few findings and the report path. Do not paste the whole report.

## Fix mode

Only when the user asks for fixes:

1. Use the current report, after checking its findings still hold. Run the review first if there is none.
2. Fix in severity order, smallest correct change first. Do not mix refactors into bug fixes.
3. Ask before anything that changes public behaviour, deletes a feature, or upgrades a major version.
4. Before deleting "dead" code, search for dynamic, string-based and config references.
5. Rerun types, lint, tests and build. Fix anything you broke.
6. Update the same `Report/code-review.md`: move fixed items to "Fixed" with how they were verified.

## Maintaining this skill

`.claude/skills/code-review/` and `.cursor/skills/code-review/` must stay identical. Edit one, then copy it over the other.
