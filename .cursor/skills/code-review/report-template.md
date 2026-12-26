# Code review report template

Write to `Report/code-review.md`, replacing any previous version. Create `Report/` if needed. This is the only file the review produces.

- Keep the section order. If a section has nothing, write "None found." and keep the heading.
- Number findings `CR-1`, `CR-2` and so on. A finding still open from the last report keeps its ID; never reuse the ID of a fixed one.
- Severity labels: `CRITICAL`, `HIGH`, `MEDIUM`, `LOW`. Confidence labels: `Confirmed`, `Likely`.
- Replace every `<…>`.

````markdown
# Code review: <project>

| | |
|---|---|
| **Date** | <YYYY-MM-DD> |
| **Commit** | <short hash, branch, and "with uncommitted changes" if so> |
| **Scope** | <full codebase, path or diff> |
| **Stack** | <framework and installed versions> |
| **Coverage** | <N of M files read in full; anything not read is listed under Coverage and limits> |

## Verdict

<Two to four sentences: is it safe to ship, what is the biggest risk, what is in good shape.>

| CRITICAL | HIGH | MEDIUM | LOW |
|---|---|---|---|
| <n> | <n> | <n> | <n> |

## Do these first

<Up to 10, by severity and then least effort.>

| # | Action | Finding | Effort |
|---|---|---|---|
| 1 | <action> | CR-1 | <S / M / L> |

## Automated checks

| Check | Result | Notes |
|---|---|---|
| <types, lint, tests, build, audit, unused code, cycles> | <Passed / Failed / Not run> | <key output or reason> |

## Findings

<Highest severity first. Use this block for CRITICAL, HIGH and MEDIUM.>

### CR-1 · HIGH · <what is wrong, in one line>

- **Where:** `path/file.ts:42` <and other locations with the same cause>
- **Category:** <Security / Correctness / React / Next.js / Error handling / Accessibility / Performance / Types / Styling / Tests / Dependencies / Structure / Duplication / Docs>
- **Confidence:** <Confirmed: how it was proved. Or Likely: what is assumed>
- **Evidence:** <what the code does, with a short excerpt if it helps>
- **Failure scenario:** <input or steps → wrong result>
- **Fix:** <specific change; short code sample if it makes the fix clearer>

### LOW

| ID | Where | Issue | Fix |
|---|---|---|---|
| CR-9 | `path:line` | <issue> | <fix> |

## Structure and reuse plan

<Only changes that solve a finding above or remove real duplication.>

| Change | From | To | Why | Finding |
|---|---|---|---|---|
| <move / extract / merge / delete> | `<path>` | `<path>` | <benefit> | <ID> |

## Needs confirmation

<Things the code alone cannot settle, written as questions.>

- <question> (`path:line`): <what changes depending on the answer>

## Since the last review

- **Fixed:** <ID, title, how it was verified>
- **Still open:** <IDs>
- **Withdrawn:** <ID and why it was wrong or no longer applies>

<Or "First review.">

## Done well

<Up to five specific practices worth keeping, with paths.>

## Coverage and limits

- **Not read or only sampled:** <paths and reason>
- **Could not be tested here:** <hosting, production env, third-party services>
- SEO is covered separately by `seo-optimize`.
````
