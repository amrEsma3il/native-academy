# Native Academy: working rules

Read this, then PROGRESS.md and CONTENT_MAP.md, at the start of every session.

## Hard rules
1. Write only inside `_study/native-academy/`. Never touch the Flutter app: lib/, android/, ios/, test/, pubspec.* or anything else outside this folder. Reading the repo is fine.
   Exception (approved 2026-11-07): you may append a session entry to `~/Documents/PROJECT_CONTEXT.md`. Nothing else outside `_study/native-academy/` may be written.
2. Git is read-only: status, diff, log. Never commit, checkout, branch, stash, reset or push. The user handles git.
3. Before every gate, run `git status --porcelain` in the repo root and compare with the baseline in PROGRESS.md. Report explicitly whether anything outside `_study/native-academy/` changed; if something did, stop and report it.
4. Do not build the native apps for the user. The site teaches, specifies and gives tasks; the user writes the code.
5. Accuracy over volume. Never invent APIs, versions, dates or URLs. Verify against official sources and record `verified_on`. If something cannot be verified, use `<Verify />` (⚠ verify badge) or `verify: [...]` in concept data instead of guessing. Cite only URLs that were actually opened (Apple: fetched as DocC JSON, cited by the human URL, DECISIONS D-009).
6. No placeholders (TODO, lorem, "coming soon", TBD, قريبًا). A lesson is either complete or stays `status: planned` in curriculum.yaml and has no page.
7. Record every non-obvious choice in DECISIONS.md.
8. Never run `flutter pub get`, build, clean or anything that rewrites files in the repo.
9. Dependencies: newest release at least 14 days old, exact pins, `npm install --before=<cutoff>` (D-002).
10. No bidi control characters anywhere. Direction comes from markup (`dir`, `<bdi>`, CSS). Arabic is stored in logical order and NFC. The terminal shows Arabic reversed, so compare Arabic by code point, not by eye.

## Workflow
- One lesson pair (ar + en) per step. Update PROGRESS.md after every step.
- Use subagents for read-only research and fact-checks; record results in `research/part-<x>.md`.
- Swift snippets: `swiftc -typecheck` in the scratchpad. Kotlin language snippets (Part B on): `kotlinc`. Android/Compose/UIKit framework snippets: verified against docs only. Dart/Flutter snippets: `flutter analyze` in a fresh `flutter create` project outside the repo. List every checked snippet in the research file.
- After each Part: run `npm run check`, take screenshots, compare git status with the baseline, report, and STOP for approval.

## Lesson template (both languages, same slug, headings, tasks and quiz)
Front-matter: `kind: lesson`, goal, level, timeMinutes, prerequisites, status, appliesTo, verified_on, concepts, feedsInto. Level, time and prerequisites must match curriculum.yaml.

1. Header (automatic: LessonHeader from front-matter)
2. `## In one sentence`, with an analogy
3. `## Why it exists, and a short history`
4. `## Step by step` (define terms before use)
5. `## See it`: Mermaid, hand-made SVG figure and/or a widget
6. `## Flutter vs Android vs iOS`: `<ConceptTable ids=[…]>` plus `<Tabs syncKey="platform">` with Flutter / Android / iOS code
7. `## Flutter-dev gotchas`: `<Callout type="gotcha|pitfall|legacy|history|verify|tip">`, `<RepoSnapshot keys=[…]>` for repo facts
8. `## Run it yourself`: numbered steps per platform
9. `## Tasks`: warmup, core and challenge `<Task>`s, each with `<Criteria>`, `<Hint>` and `<Solution>`
10. `## Quiz`: 5–8 `<Question>`s
11. `## Further reading`: verified links only
12. `## Feeds into`: `<FeedsInto>` (milestones from front-matter)

Reference lesson: `src/content/docs/{en,ar}/fundamentals/app-startup-first-frame.mdx`.

## Language rules
- Arabic is written natively, not translated sentence by sentence.
- Technical terms stay in English, with an Arabic gloss on first use: "الـ process (العملية)".
- Western digits (0–9) in both languages. Code comments in English.
- Code, terminal output, file trees and identifiers stay LTR (handled by markup; see D-018).
- Repo versions are never hard-coded in lessons: use appliesTo and RepoSnapshot.

## Checks (`npm run check`)
`astro check` → `astro build` → `scripts/check-all.mjs` → Playwright (`scripts/run-e2e.mjs`).
check-all: parity, frontmatter, content, placeholders, links, rtl, data, contentmap, bidi. Run a subset with `node scripts/check-all.mjs rtl bidi`.
Screenshots: `npm run screenshots` → `test-results/screenshots/` (look at them).
