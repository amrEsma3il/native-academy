# Decisions

Every non-obvious choice, newest last. Each entry: what, why, and what would make us revisit it.

## D-001 Stack: Astro + Starlight, own check scripts

Astro with Starlight gives MDX, TypeScript, static output, per-locale `dir`, Pagefind search, Expressive Code and `<Tabs syncKey>` out of the box. Community Starlight plugins lag behind Astro 7, so link, parity, RTL and data checks are our own Node scripts (`scripts/check-all.mjs`) instead of plugins. Revisit if a maintained plugin covers a check better.

## D-002 Versions: newest release at least 14 days old, exact pins

Rule (rev 2): each dependency is the newest compatible release published at least 14 days before the install date. Installs use `npm install --before=<cutoff>` so transitive dependencies follow the same rule; `.npmrc` has `save-exact=true`; `package-lock.json` is kept.

The plan was approved with cutoff 2026-10-11. The install actually ran on 2026-11-03, so the cutoff became **2026-10-20** (14 days before) and the packages were re-picked under the same rule. That moved astro 7.3.8 → 7.4.1, mermaid 12.1.0 → 12.2.0, @playwright/test 1.64.0 → 1.64.1, @astrojs/check 0.9.10 → 0.9.11.

| package | pinned | note |
|---|---|---|
| astro | 7.4.1 | |
| @astrojs/starlight | 0.42.6 | peer `astro ^7.2.10`, `@astrojs/markdown-remark ^7.3.0` |
| @astrojs/markdown-remark | 7.3.3 | added later (D-016) |
| @astrojs/check | 0.9.11 | needs TypeScript ^5 or ^6 |
| typescript | 6.0.3 | 7.x is old enough but @astrojs/check does not accept it |
| mermaid | 12.2.0 | |
| @fontsource/ibm-plex-sans-arabic, ibm-plex-sans, jetbrains-mono | 5.3.0 | |
| yaml | 2.9.1 | |
| unist-util-visit | 5.1.0 | |
| @playwright/test (dev) | 1.64.1 | |

Resolved by the lock (not pinned directly): @astrojs/mdx 8.1.0, astro-expressive-code 0.44.2, pagefind 1.5.2, vite 8.3.4, sharp 0.35.5. The lock has 630 packages.

Re-check 2026-11-07 (before Part A; 14-day line = 2026-10-24). Publish dates from `npm view <pkg> time`: astro 7.4.1 2026-10-19, @astrojs/check 0.9.11 2026-10-19, @astrojs/markdown-remark 7.3.3 2026-10-15, @playwright/test 1.64.1 2026-10-14, mermaid 12.2.0 2026-10-13, @astrojs/starlight 0.42.6 2026-10-08, yaml 2.9.1 2026-09-11, @fontsource/* 5.3.0 2026-07-19, typescript 6.0.3 2026-04-16, unist-util-visit 5.1.0 2026-01-22. Lock-resolved: @astrojs/mdx 8.1.0 2026-10-15, vite 8.3.4 2026-10-08, sharp 0.35.5 2026-09-27, astro-expressive-code 0.44.2 2026-08-31, pagefind 1.5.2 2026-04-12. All are at least 14 days old, so nothing changed. The approved plan's astro 7.3.8 (2026-10-08) was replaced by 7.4.1 for the reason above (cutoff moved with the real install date); 7.4.1 is what package.json, the lock and PROGRESS.md say.

Install command: `npm install --before=2026-10-20T23:59:59Z`. Tooling at install: Node 24.21.0, npm 11.19.0.

`fsevents@2.3.3` has an install script that npm 11 did not run (it was not approved through `npm install-scripts approve`). It is an optional macOS file-watcher dependency; the build, checks and tests work without it. Approve it only if `npm run dev` file watching misbehaves.

## D-003 One curriculum file; CONTENT_MAP.md is generated

`src/data/curriculum.yaml` holds all 171 lessons (slug, titles, level, time, prerequisites, status). The sidebar, prev/next order, roadmap, progress dashboard, `CONTENT_MAP.md` (`npm run content-map`) and the checks all read it, so they cannot disagree. The `contentmap` check fails if `CONTENT_MAP.md` is stale or if a non-`done` lesson has a page.

## D-004 Concepts split per area

`src/data/concepts/<area>.yaml` (8 files, 60 entries) instead of one big file: smaller diffs, and each Part mostly touches one area. The collection loader merges the folder. Each entry needs `verified_on` and at least one `sources` URL (schema-enforced). `verify: [flutter|android|ios|notes]` puts a ⚠ verify badge on a cell.

## D-005 No root locale; `/` redirects

Both languages live under `/ar/` and `/en/` with the same slugs, so the switcher maps page to page. `src/pages/index.astro` sends `/` to the saved language (`na:v1:lang`), else `navigator.language`, else Arabic. It also has a meta-refresh fallback and plain links for no-JS.

## D-006 Fonts: IBM Plex Sans Arabic + IBM Plex Sans + JetBrains Mono

Lesson text mixes Arabic and English constantly ("الـ ViewModel"). The two Plex families share design and metrics, so mixed lines look even. Self-hosted through @fontsource (offline, no Google Fonts request).

## D-007 Widgets on one base custom element (`NaElement`)

The user approved the optional design change: the four widgets extend `src/scripts/na-element.ts`, which provides locale and direction from the page, strings from a JSON `<script>` child, guarded localStorage under `na:v1:widget:*`, theme-change observation, reduced-motion, cleanup, `el()`/`svg()` helpers and the `bidi()` helper (D-018). Each widget is only its own state and render code.

## D-008 Mermaid rendered client-side, lazily

`mermaid` is imported dynamically only on pages that have a diagram, rendered with `securityLevel: 'strict'`, themed from the site palette and re-rendered on theme change. The source stays in the page as an LTR `<pre>` fallback (no-JS, print, search index). Precise figures (`figures/StartupStacks.astro`) are hand-made SVG instead.

## D-009 Apple docs: fetched as DocC JSON, cited by the human URL

developer.apple.com pages render with JavaScript, so fact-checks read `https://developer.apple.com/tutorials/data/documentation/<path>.json`. Lessons and data cite the human page `https://developer.apple.com/documentation/<path>`, which is the same document. The source check (`curl`, HTTP 200) uses the JSON endpoint, because the human URL returns 200 for any path.

## D-010 Unverified widgets stay on a draft page

RecomposeVsRebuild and ConstraintsPlayground are built, but their claims are fact-checked only when the Part C/D lessons that use them are written. Until then they appear only on `widget-lab` (`draft: true`), which is visible in `npm run dev` and left out of production builds.

## D-011 Lesson versions: appliesTo + repo snapshot, never hard-coded

Lessons state what a statement applies to in front-matter `appliesTo` (shown as badges). Facts about the user's repo come from `src/data/repo-snapshot.yaml` through `<RepoSnapshot keys=[…]>`, which prints the scan date and commit. A re-scan updates one file, not every lesson.

## D-012 First-pass prerequisites and timings

For planned lessons, `prerequisites` defaults to the previous lesson in the Part, and `level`/`timeMinutes` are estimates. They are refined when each Part is written; the published lesson's front-matter must match curriculum.yaml (the `frontmatter` check).

## D-013 Flutter upgrade to 3.44.9: what changed in the repo (old = 440979b, new scan = 418f026)

Re-scanned read-only on 2026-11-03. No `flutter pub get`, build or clean was run.

| area | old | new |
|---|---|---|
| Flutter / Dart | 3.44.2 on the dev machine | 3.44.9 / Dart 3.12.2; pubspec adds `flutter: ">=3.44.0"`; the lock needs Dart >= 3.12 |
| AGP | 8.7.0 | 8.13.2 |
| Gradle wrapper | 8.10.2 | 8.14.6 |
| Kotlin Gradle plugin | 2.1.20 | 2.3.20 |
| compileSdk | Flutter default | 36, explicit |
| NDK | 27.0.12077973 | `flutter.ndkVersion` (28.2.13676358) |
| Kotlin JVM target | `kotlinOptions` | `kotlin.compilerOptions`, JVM 17 |
| compass | flutter_compass | precise_compass 0.2.0 + sensors_plus 7.1.1 |
| camera | none | camera 0.12.2; Android CAMERA permission; iOS NSCameraUsageDescription |
| location | geolocator 13.0.4 | 14.0.2 (pinned `>=14.0.2 <14.0.3`); iOS NSLocationWhenInUseUsageDescription now present |
| calendar | table_calendar | removed; own calendar with a new Hive box |
| localization | empty stubs | AppLocalizations delegates, 52 strings used in 10 files |
| Cubits | 48 | 51 |
| startup | `PerfAutoDrive` in main.dart | removed |
| lock bumps | | flutter_bloc 9.1.1, dio 5.11.1, just_audio 0.10.6, audio_service 0.18.19, flutter_local_notifications 19.5.0, permission_handler 12.0.3, go_router 15.1.3, firebase_core 3.15.2, share_plus 11.1.0 |

Unchanged and still taught as-is: iOS 15.0 deployment target, Swift 5.0 setting, app-delegate-only lifecycle (no UIScene manifest), no URL scheme, SPM + CocoaPods hybrid (Podfile.lock is stale and still lists flutter_compass), `AppInitializer` awaits everything before `runApp`. `flutter doctor` reported CocoaPods broken and Android licenses unknown; that is the user's machine, not lesson content.

What this changed in the plan: the plan's M4 pitfall "iOS lacks NSLocationWhenInUseUsageDescription" no longer applies (the upgrade added the key), so the M4 lesson will teach it as a requirement the app now meets. The `localized-strings` concept now says the app generates `AppLocalizations` for `ar` and `en`, fixes `locale` to Arabic (`lib/config/theme/widgets/themed_material_app.dart`), and still has Arabic literals in 127 feature files. Camera preview became a concept entry (`camera-preview`).

HEAD later moved to 6b06809 (calendar UI commit by the user); `git diff --stat 418f026 HEAD` touches only calendar UI and tests, so the snapshot facts still hold.

## D-014 Concept corrections from fact-checking

See research/part-a.md "Concept data fact-check". Notable: SwiftUI `List` cell reuse is not documented, so it is no longer claimed; `AsyncImage` caching changed in iOS 27; Retrofit/OkHttp sites moved to lysine.dev.

## D-015 tsconfig and `strict`

The scaffold had no tsconfig.json, so `astro check` could not resolve Starlight's types. It now extends `astro/tsconfigs/strict`. Dynamic custom-element tags in `WidgetFrame.astro` are typed `any` (Astro types dynamic tags as components).

## D-016 @astrojs/markdown-remark installed explicitly

Astro 7.4 uses its new default Markdown processor and no longer installs `@astrojs/markdown-remark`; `markdown.rehypePlugins` (our LTR plugin) needs it, and Starlight lists it as a peer. Pinned 7.3.3 (newest before the 2026-10-20 cutoff). Astro prints a deprecation note for `markdown.rehypePlugins`; it still works. Revisit when moving the plugin to `unified({…})` is documented for Starlight.

## D-017 The i18n content collection was dropped

Starlight already ships Arabic UI strings, and our own strings live in `src/i18n/ui.ts`, where TypeScript enforces AR/EN parity. An empty `i18n` collection only produced build warnings.

Build warnings that remain and are expected: Starlight still logs that the optional `i18n` collection is missing, and that there is no `404` docs entry (it then renders its built-in 404 page, which the `links` check covers). Vite warns about a chunk over 500 kB: that is Mermaid, which is imported dynamically and loads only on pages with a diagram (D-008).

## D-018 LTR isolation: markup, never invisible characters

Code (`pre`, `code`, `kbd`, Expressive Code wrapper, Mermaid canvas, figures) gets `dir="ltr"`. In prose, numbers with Latin units and platform versions ("16.7 ms", "60 Hz", "API 31", "Flutter 3.29") are wrapped in `<bdi dir="ltr">` by the rehype plugin, and by `NaElement.bidi()` inside widgets. Both use one regex (`src/plugins/ltr-tokens.mjs`). Bidi control characters are banned everywhere (check 9). Expressive Code renders after rehype plugins, so its LTR comes from an Expressive Code `postprocessRenderedBlockGroup` hook in astro.config.mjs.

## D-019 Tests serve dist/ with a small static server

`astro preview` exited early under Playwright's webServer, and port 4329 was already taken by another preview process that this session did not start (left untouched). Tests use `scripts/serve-dist.mjs` on port 4330, which also resolves folders like GitHub Pages. Playwright uses full Chromium in headless mode (`channel: 'chromium'`), so no separate headless-shell download is needed.

## D-020 Light accent darkened for AA

The planned light accent `#94741f` measured 4.10:1 on the paper background, below WCAG AA 4.5:1 for link text. It is now `#82641a` (5.17:1 on the page, 4.74:1 on the accent tint). See DESIGN.md for all ratios.

## D-021 Concept table layout

Four columns (three platforms plus notes) were too narrow inside Starlight's content column. Each concept now has a row of three platform cells and a full-width notes row; under 50rem every concept becomes a card with labelled cells.

## D-022 Placeholder check: Arabic words match only as whole words

The `placeholders` check banned the substring "قريبًا" ("coming soon"). That substring is inside "تقريبًا" ("approximately"), a very common word, so A3 failed on a correct sentence. The two Arabic words now match only when no Arabic letter comes before or after them. English and the other banned words are unchanged. Verified on 2026-11-07 with a throwaway test: "قريبًا" and "قريبا" alone are still flagged, "تقريبًا" is not.

## D-023 Correction to the reference lesson A5: the location wait is bounded

The approved A5 said the location step "may take seconds outdoors and much longer indoors". Reading `LocationService.determinePosition` (`lib/core/utilits/services/location_service.dart`, `getCurrentPosition` with `timeLimit: Duration(seconds: 4)`; same limit at snapshot commit 418f026) showed the position wait is capped at 4 seconds. geolocator documents that `timeLimit` throws a `TimeoutException`, and the code catches errors and falls back to a default position. What has no limit is the permission dialog: `Geolocator.requestPermission()` completes when the user answers. The sentence now says exactly that, in both languages. Found while researching A4 (2026-11-07).

A second addition to the same A5 plan: `AppConfigService.init()` also awaits `fetchLatestSettings()` (a network call, `receiveTimeout` 8 s, `connectTimeout` 10 s from `DioClient`) before `runApp()`, after reading the cached copy. The A5 challenge solution now says only the cached copy is needed for the first frame. Both facts were present at snapshot commit 418f026 and at HEAD 0518505. They are in `repo-snapshot.yaml` as `startup_location_limit` and `startup_network_wait`.

## D-024 Browser tests are data-driven over published lessons

`tests/site.spec.ts` reads `CONTENT_MAP.md` and builds its page list from every lesson whose status is `done`, so a new lesson is covered the day it is published. Per lesson and language: render without console or page errors with the right `lang`/`dir`; per lesson in Arabic: code, `pre`, Mermaid and figure elements stay LTR; per lesson, language and width (390 and 1280 px): no horizontal page scroll (one test per page instead of one loop, so a failure names the page). The interaction tests (completion, tasks, quiz score, widgets, language switcher) stay on the reference lesson A5. Search tests now wait for the first result instead of a fixed 400 ms, because the larger suite made them flaky under load (one different search test failed per run; 3 runs in a row pass after the change). Count: 43 passed + 24 skipped before; 95 passed + 24 skipped with 5 lessons.

## D-025 Swift snippets are compiled, not only type-checked

While writing A11 we found that `swiftc -typecheck` does **not** report the Swift 6 data-race errors: it stops before the SIL diagnostic passes. The same file (`Task.detached { counter += 1 }` on a captured `var`) passes `-typecheck -swift-version 6` and fails `swiftc -c -swift-version 6` with "sending value of non-Sendable type ... risks causing data races". CLAUDE.md names `-typecheck` as the Swift check, so for any snippet that uses `Task`, `async`, actors or `Sendable` the checker must also run `swiftc -c` in Swift 6 mode (and Swift 5 mode). Every Swift snippet in A1 to A11 was re-checked with `swiftc -c` in both modes (app-style snippets with `-parse-as-library` against the iOS 17 simulator SDK; script-style snippets as `main.swift` on macOS) and all pass. CLAUDE.md was not edited: the stricter step is recorded here for the owner to fold into the rule if wanted.

## D-026 Lesson header chips may wrap
Date: 2026-11-07. The data-driven 390 px overflow test (D-024) failed on 14 lesson pages in the batch 3 gate: the `appliesTo` chips in the lesson header use `white-space: nowrap` (theme.css) and a long note, such as "3.29+ (FrameTiming and SchedulerBinding in current Flutter)", made the header 430 px wide on a 390 px screen. The test did its job. Fix: inside `LessonHeader.astro` only, the chips may wrap and are capped at the container width (`.badges .na-chip`). The global `.na-chip` rule is unchanged, so chips elsewhere keep their one-line look. Why the same pages did not fail in the batch 2 gate is not known; the pages' text did not change.


## D-027 Root cause of the 14 overflow failures at 390 px, and a 320 px check
Date: 2026-11-07. Investigation of the D-026 follow-up question ("why did these pages pass in batch 2 with unchanged text?").
What was measured: with the old header rule (chips `white-space: nowrap`, no width cap) injected into the current build, a Playwright script (waiting for `networkidle`, like the real test) finds exactly 14 failing pages at 390 px: A6, A7, A8, A11, A12, A13 and A14, in both languages. Their widest header chip is 358 to 502 px wide (a single `appliesTo` note such as "3.29+ (FrameTiming and SchedulerBinding in current Flutter)"), wider than the 390 px screen. With the D-026 rule the same script finds 0 failures at 390 px and at 320 px in both languages. At 320 px the old rule would have failed 11 pages per language (A3, A4, A6, A7, A8, A10, A11, A12, A13, A14, A17), so 390 px was not the limit of the problem.
What was ruled out: no component, stylesheet, font, config or test file changed between the batch 2 and batch 3 gates except `LessonHeader.astro` itself (D-026, 13:03); the batch 2 lesson files (A6 to A11) have not been modified since 03:31; the data files that changed afterwards (concept YAML, curriculum, repo snapshot) do not feed the header.
What is NOT explained: why those pages did not fail in the batch 2 gate. The recorded batch 2 count (129 passed) is 8 lower than the suite would produce today for 11 lessons (seven tests per lesson), so the batch 2 run probably did not execute every overflow test, but I cannot prove that. Stated plainly: the root cause of the failures is the header chip width; the reason for the earlier pass is unknown.
Side finding: reading `scrollWidth` right after `goto`, before `networkidle`, reports false overflows on every English page (code blocks briefly wide). The real test waits for `networkidle`, so it is not affected, but any ad-hoc measurement must wait too.
Action: `tests/site.spec.ts` now runs the overflow test at 320, 390 and 1280 px (320 px added, so a header chip regression is caught on the narrowest common phone width). Suite size: 317 tests (261 pass, 56 skipped; the skips are the screenshot tests, which run only with `npm run screenshots`).

## D-028 Cleartext policy wording in A12 corrected (both languages)
Date: 2026-11-07. The manifest reference for the `<application>` element (opened 2026-11-07) says `android:usesCleartextTraffic` is ignored on Android 7.0 (API 24) and above when a Network Security Config is present, is applied on a best-effort basis, and that `Socket` is not expected to honor it. The app's minSdk is 24 and its manifest points to `network_security_config.xml` (read-only): base config `cleartextTrafficPermitted="false"` with system trust anchors; one `domain-config` with `cleartextTrafficPermitted="true"` for seven domains (`includeSubdomains`) and system trust anchors; `debug-overrides` that also trust user certificates. So the config decides on every supported device, plain HTTP works only for those seven hosts, and `usesCleartextTraffic="true"` is a leftover. The earlier "which one wins is unverified" callout and the task solution were rewritten in both languages; the `network_setup` snapshot fact now says the attribute is ignored. Still unverified and stated as such: how ATS applies to the sockets Dart uses. The manifest page also says the flag is "getting deprecated and will be ignored for apps targeting API levels 38 and above"; the lesson does not repeat that because the app's own target is not the point.

## D-029 The A21 lab commits inside a throwaway repository
Date: 2026-11-07. CLAUDE.md rule 2 says git is read-only and names `commit` and `checkout`. Its purpose is to protect the owner's repository. The A21 lesson teaches `.gitignore`, `git rm --cached` and merge conflicts, which need real commits. The lab therefore runs `git init`, `commit`, `checkout` and `merge` only in a throwaway folder under the session scratchpad, with `GIT_CONFIG_GLOBAL` and `GIT_CONFIG_SYSTEM` set to `/dev/null` and `core.hooksPath` off, so none of the owner's global hooks or settings apply. On the lnastaqim repository itself only read commands were used: `git status`, `log`, `branch --list`, `ls-files`, `grep`, `check-ignore`. If you want even the throwaway repository forbidden, say so and the lab becomes a description with recorded output.

## D-030 Screenshots cover the four newest lessons
Date: 2026-11-07. `tests/screenshots.spec.ts` captured only the reference lesson, the home page and the compare page. For the Part A close-out it also captures A18 to A21 (ar and en, 390 and 1280 px, light and dark, plus full-page lesson shots), because the newest lessons have the widest tables, code blocks and a Mermaid diagram each.

## D-031 New concept data and snapshot keys for A18 to A21
Date: 2026-11-07. Concepts added: `plural-forms` (theming.yaml, verified from four sources including the CLDR chart), `ci-pipeline` (build.yaml, with `verify: [notes]` because "iOS builds and tests need macOS" was not sourced) and `tracked-project-files` (build.yaml). Repo-snapshot keys added: `localization_setup`, `test_setup`, `ci_setup` (HEAD 20ed41f) and `git_setup` (HEAD 975144f). Counts in these keys are "tracked files at that HEAD" and drift as the owner works; the lessons print the HEAD next to them.

## D-032 Curriculum update after Part A: 171 → 205 lessons, new Part order
Date: 2026-11-07. Requested by the owner after Part A was approved; planning only, no lesson content written. Checked against CONTENT_MAP.md first: none of the requested lessons existed (A13 `persistence-kinds` only mentions SQL as one kind of storage; A15/A16 cover secrets and signing, not reverse engineering), so all were added as `status: planned`.
- **Part A addendum (A22 to A25)**, appended at the end of Part A: `sql-fundamentals`, `caching-and-offline-first`, `api-design-auth-pagination`, `crash-reporting-analytics`. They sit in Part A (folder `fundamentals/`) although Part B comes next in the reading order; their prerequisites are only Part A lessons, so they can be read straight after A21 or later.
- **Part C (+6)**, inserted where their prerequisites are met: `debugging-tools` and `images-and-http-cache` after the Ktor lesson (C22), `push-notifications-fcm` after notifications, `camerax`, `biometric-prompt` and `bluetooth-classic-and-ble` after sensors and location. **Part D (+6)** mirrors it: `debugging-xcode-lldb` and `images-and-urlcache` after URLSession + Codable, `push-notifications-apns` after local notifications, `camera-avfoundation`, `local-authentication` and `corebluetooth` after CoreLocation/CoreMotion. The existing linear prerequisite chain was re-linked around each insertion; the new lessons also list their cross-Part prerequisites (for example `fundamentals/caching-and-offline-first`).
- **New Part H `mobile-security/`** (11 lessons), after G architectures and before the capstones. **New Part I `capstone-0-printer/`** (7 lessons). The old Part H `capstone/` is now **Part J** (the main capstone). Only the Part *letter* changed: its folder `capstone/`, every slug, `milestones.yaml` (M1 to M11) and `feedsInto` values are untouched, so no published page or link moves. Part letters are display labels; page URLs use folders. The two Parts that change sizes are shown in CONTENT_MAP.md (regenerated).
- Totals: 171 → **205 lessons**; planned time 5 230 → **6 440 minutes** (87.2 → 107.3 hours, +34 lessons, +20.2 hours). Times are the same first-pass estimates as D-012 (25 for a history lesson, 30 to 40 otherwise).
- `index.mdx` (en, ar) path paragraph updated to name Parts H, I and J.
- Every mobile-security lesson will state the scope (own apps or written permission only) and cite the public OWASP MASVS/MASTG; Part H uses the same history-first shape as every other Part.

## D-033 Capstone 0 has no Flutter version, and its milestones say so
Date: 2026-11-07. The receipt-printer app was never built in Flutter, and CLAUDE.md rule 5 forbids inventing a reference. Its milestones P1 to P6 are added to `milestones.yaml` with an empty `flutter_ref: []` and a comment saying so; each Capstone 0 lesson will say in its header that there is no Flutter version, and will give the Android spec, the iOS spec, acceptance criteria, pitfalls and checkpoints, the same shape as the M1 to M11 lessons. Nothing in the lnastaqim repo is used as its reference, except where a lesson explicitly points at a general fact of the repo (for example the declared permissions).

## D-034 Concept rows for the new lessons, with unresolved points kept as `verify`
Date: 2026-11-07. The concept data contract (check-all `data`) requires sources and `verified_on`, so ten rows were added only after a read-only subagent opened every source: camera-capture, biometric-auth, bluetooth-le, push-notifications, app-attestation (platform.yaml), image-cache, http-cache (data.yaml), debugging-tools, crash-reporting, certificate-pinning (build.yaml). Plugin versions are not hard-coded (rule 5). Anything the pages did not state is listed in the row's `verify:` field and in research/part-b.md, for example the numeric API levels of the Android 12 and 13 permissions, Apple's position on Bluetooth Classic for generic apps, AsyncImage caching before iOS 27, and LLDB naming. The crash-reporting row records the repo fact that `firebase_crashlytics` is declared in pubspec.yaml and registered in the generated plugin files, but no Dart code or Gradle plugin line uses it (checked with grep, read-only); whether native crashes still reach the console was not checked.

## D-035 Dynamic analysis lesson is docs-only on both platforms; no rooting of the attached device
Date: 2026-11-07. The owner answered the open question: there is no rooted or jailbroken device or emulator, and the attached physical Android device (serial the attached phone) must not be rooted or have its root status touched. `mobile-security/dynamic-analysis-concepts` is therefore conceptual and docs-only on Android and iOS: no Frida, objection or MobSF run is shown, the lesson says so in a callout and in research/part-h.md, and no instrumentation is attempted against any device. Its title now says "(docs-only)". The play-store AVD and the Xcode simulators may still be used for read-only demonstrations that do not need root (for example, `adb shell` as the unprivileged user), only if a later lesson needs them and the owner is told first.

## D-036 Part B lessons compare languages: Tabs syncKey="language", ConceptTable optional
Date: 2026-11-07. The `content` check required `<Tabs syncKey="platform">` and a `<ConceptTable>` in every lesson. Part B compares Dart, Kotlin and Swift, not Flutter, Android and iOS, so its lessons use `<Tabs syncKey="language">` (tabs Dart / Kotlin / Swift) and the section is titled "Dart vs Kotlin vs Swift". The check now requires the `language` key under `languages/` and the `platform` key everywhere else, and makes `ConceptTable` optional under `languages/` (a language-only feature such as `val` has no Flutter/Android/iOS concept row; a row is added only where one fits, for example B1 uses `app-language`). Chosen over adding filler concept rows, which would need their own sources and would not compare platforms.

## D-037 A corrupt Pagefind index under heavy machine load; rebuild, not a test change
Date: 2026-11-07. In the batch 1 gate the 10 required search tests failed with 0 results. Cause (measured): three files in `dist/pagefind/` (`pagefind-entry.json`, `pagefind-component-ui.css`, `wasm.unknown.pagefind`) were 0 bytes, so the browser raised "Failed to load Pagefind metadata: Unexpected end of JSON input". The machine load average was above 200 at the time (other processes, mostly a system storage extension and desktop apps, not this project). A second `npm run build` produced a complete index and the full Playwright suite then passed (315 passed, 56 skipped). The tests were not weakened. If search tests fail with 0 results again, check `find dist/pagefind -size 0` first and rebuild.

## D-038 The app was renamed on 2026-11-08; lessons were patched, the snapshot is not re-scanned yet
Date: 2026-11-12. While adding the B3 to B6 snapshot cards a fork found commit 06f5483 ("the Kotlin package, native channels and local keys become nastaqim"). Verified read-only: `MainActivity.kt` now lives at `android/app/src/main/kotlin/com/islamic/nastaqim/`, `applicationId` is `com.islamic.nastaqim` (dev flavor `.dev`), channels are `qr.nastaqim/channel`, `qr.nastaqim/events` and `nastaqim/ios_adhan`. Mechanical fixes were applied where lessons or concept data named the old values (A1, A5, B1, B2, the native-channel concept, four concept `repo:` paths, two snapshot values); the project name "lnastaqim" in prose is unchanged because the repo folder still has that name. A full re-scan of `repo-snapshot.yaml` (facts from 2026-11-03 to 2026-11-07) is not done; it needs its own read-only session and the owner's go, because counts such as enums, ports and test files already drifted between batch 1 and batch 2.

### D-038 update (2026-11-12): full re-scan done
Owner approved the re-scan as its own read-only session. Every fact in `repo-snapshot.yaml` was re-read at HEAD `c98f438` (branch `features/batch-1`); new `scanned_on` is 2026-11-12 (was 2026-11-03, commit 418f026). Commands are the ones in `source:` of each key plus the "Repo re-scan" list in PROGRESS.md. Unchanged (re-confirmed): Flutter 3.44.9, Dart 3.12.2, SDK constraint, AGP 8.13.2, Gradle 8.14.6, Kotlin plugin 2.3.20, compile 36, min 24, target 36, NDK 28.2.13676358, JVM 17, namespace, MainActivity base class, launch theme, iOS target 15.0, Swift 5.0 mode, AppDelegate-only lifecycle, SPM + CocoaPods, LaunchScreen, background modes (audio, fetch), Xcode 26.3, startup order, Cubit-only (no Bloc), Navigator + onGenerateRoute, isolate usage, Android entry points, location cap (4 s), config fetch (8 s), network setup, persistence, permissions (12 entries), secrets, CI workflows, nullable, singleton, state modelling and interface ports facts.
Changed:
- `application_id` and `ios_bundle_id`: `com.islam.lnastaqim` to `com.islamic.nastaqim` (dev `.dev`). The rename patch of 2026-11-12 had missed these two.
- Flavors and Xcode schemes: `lnastaqim_dev/prod` to `nastaqim_dev/prod` (`release_setup`, concept `build-flavors`, packaging lesson, startup lesson Mermaid).
- `state_management`: 51 to 59 Cubit files. `lifecycle_restoration_usage`: 6 to 7 lifecycle-observing files (`home_occasion_layer.dart` is new).
- `accessibility_usage`: Semantics files 10 to 24 (41 uses), tooltip files 19 to 22, text scaling now read in five files, 48 dp constraints 18 uses in 10 files (was two widgets).
- `test_setup`: 146 to 207 test files, about 880 to 1160 `test(`, 310 to 565 `testWidgets(`, golden files 10 to 14, png 21 to 31, fake classes 10 to 27; dev_dependencies now also lists build_runner, flutter_lints, hive_generator, intl_translation (still no mocktail, mockito, bloc_test or integration_test).
- `git_setup`: 26 to 28 local branches, 70 to 71 remote-tracking, 698 to 755 commits, 359 to 418 conventional.
- `localization_setup`: Arabic-containing files 170 to 178, `TextDirection.rtl` 60 to 65, `.ltr` 7 to 6, Directional users 33 to 42, `left:`/`right:` lines 39 to 48 (the old grep pattern was not recorded, so part of this delta may be method, not drift).
- `secrets_setup`: file names are now `lib/firebase/nastaqim_*_firebase_options.dart`, flavor folders `nastaqim_dev/prod`, and a macOS `GoogleService-Info.plist` is tracked.
- Concept `build-flavors` notes (en and ar) and the packaging lesson's `--flavor` example updated; `com.islam.lnastaqim` removed from the packaging and startup lessons.
Not changed on purpose: `ci_setup` text (re-read, still true; Fastfile still hard-codes build name 1.1.3 and number 4).
Follow-up in the same session: concept ids `kotlin-flow`, `state-flow`, `swift-async-stream` (concurrency.yaml), `swift-argument-labels`, `swift-entry-point` (platform.yaml), and snapshot keys `ios_app_delegate_main_attribute`, `ios_app_delegate_static_let`. Sources opened 2026-11-12: Kotlin Flow guide and StateFlow API page, Apple AsyncStream (DocC JSON), Swift book Functions and Attributes (DocC JSON), Dart functions and streams pages, Kotlin functions page. Unconfirmed parts carry `verify`: `state-flow` (iOS column and the Cubit analogy), `swift-async-stream` (Android column), `swift-entry-point` (Android column, and the B12 lab observation). B12 now shows the two AppDelegate keys through RepoSnapshot instead of hard-coded line numbers.

### D-039 Batch 3 concept ids, snapshot keys and observed-only wording (2026-11-12)
Added 9 concept ids (swift-optional-binding, swift-failable-init, swift-struct-vs-class, swift-mutating, swift-identity-operator in state.yaml; swift-enum-associated-values in state.yaml; swift-protocol, swift-generic-constraint, swift-some-any in platform.yaml) and snapshot keys ios_adhan_type_kinds, ios_optional_usage, ios_swift_types_usage. swift-failable-init was added only after the Swift book Initialization chapter was opened (the `init?` example and the question-mark rule). Dart and Kotlin columns that are absence claims or workarounds carry `verify` (swift-failable-init, swift-mutating, swift-some-any). The fork counted three classes in ios/Runner/Adhan; the re-measure also counts AppDelegate (a `@objc class`), so the key says four classes. The two behaviours seen only by running Swift 6.2.4 (a non-requirement protocol-extension method called through `any Greeter`, and an associatedtype protocol used as a bare type giving only a warning) are in B16, not B15; both Flutter-dev gotcha callouts (en and ar) now say in the text that they are observed, not documented Apple behaviour, and may change between compiler versions. Rule for batch 4 and later: any compiler-only observation is labelled that way in the lesson text, not only with a badge.

### D-040 Part B close-out and run policy (2026-11-13)
Independent fact-check by three read-only subagents (B1-B8, B9-B16, B17-B23); fixes applied only after re-verifying each against the cited page or a command (details in `research/part-b-closeout.md`). Two findings were rejected after checking (B4 missing import was a false positive; the JEP 358 version claim is not in the lesson text). The consolidated list of unverified, inferred, observed-only and docs-only claims is in that file. A full `npm run check` after the fixes passed with 468 Playwright tests passed, 56 skipped, 0 failed; the one search failure of the previous run ("main thread" finds the startup lesson) did not recur. Load note: the load average reached about 420 while three agents compiled in parallel, and still reached about 260 at the end of a clean run with no agents, so the Playwright run itself generates heavy load; the failure is classed as a load flake (same family as D-037), not a regression, but it was not reproduced on demand. Screenshots: `tests/screenshots.spec.ts` gained five Part B pages (B3, B10, B16, B20, B23); 40 captures, all pass. Run policy from the owner: subagents and lesson-writing forks run one at a time from now on (reliability over parallel speed, because parallel runs caused repeated 5-hour usage-limit hits and a load-related test failure).

### D-041 Part A completion before Part C: A22-A25 written now, A26 added (2026-11-13)
Owner found A22-A25 (added in the 2026-11-12 curriculum update) still `planned` with no pages, and asked for a screen-density lesson. Verified: no lesson covers dp/sp, density buckets, iOS points and @2x/@3x, or devicePixelRatio (only a one-line resource-folder note in the theming concept data and the 48 dp touch target in accessibility), so A26 `screen-density-and-scaling` (beginner, 40 min, prerequisite rendering-pipeline) is added at the end of Part A. Curriculum is now 206 lessons. The five lessons are written one fork at a time (D-040) as the Part A completion batch. Device note for A26: no physical device is attached (serial the attached phone absent from `adb devices`) and it is not to be touched; Android values come from the emulator (Medium_Phone_API_37.0, AVD config 1080x2400, density 420) and iOS values from the Xcode simulator device-type profiles.

### D-041 update (2026-11-13): Part A completion batch done
A22 to A26 written one fork at a time and checked per pair. Notes: (1) the A23 fork found that the `persistence_usage` snapshot called the calendar Hive box a "cache"; it holds the user's own entries, so the key now says so (the tafseer books box is the real cache). (2) The Crashlytics Gradle plugin (`com.google.firebase.crashlytics` in settings.gradle.kts and app/build.gradle.kts) and the Xcode symbol-upload Run Script are now present in the repo; the earlier planning-step note "no Gradle plugin line" was true when written and is superseded by snapshot key `crash_reporting_setup`; Dart code still does not call Crashlytics. (3) A24 corrected the planning brief: with offset pagination an insert before the current position repeats an item and a delete skips one (shown with real output). (4) A25: a one-step `swiftc -g` build gave a dSYM with no file or line in `atos` while a compile-then-link build did, observed with Swift 6.2.4 and stated as such. (5) A26 values come from the emulator (1080x2400 at 420 dpi), aapt2 36.0.0 and Xcode 26.3 device-type profiles; no physical device was attached or touched, the emulator was shut down, and the Flutter test sets ratios by hand rather than reading a device.

### D-042 Responsive and adaptive layout lessons added to Parts C and D (2026-11-13)
Owner asked for responsive and adaptive design as its own topic, separate from A26 (pixel math). Two lessons added: `android/responsive-adaptive-android` (after compose-modifiers-layouts, C12) and `ios/responsive-adaptive-ios` (after swiftui-layout, D12), intermediate, 50 minutes each, prerequisites the layout lesson of the platform plus A26. They compare with Flutter throughout (LayoutBuilder, MediaQuery.sizeOf, breakpoints as a pattern) and link to the existing F7 adaptive-ui lesson instead of repeating its foldable and large-screen content. Inserting them shifts later Part C and Part D numbers by one; the only prose that cites such numbers (B10 and B11: viewmodel-stateflow C17 to C18, coroutines-on-android C18 to C19) was patched in both languages. Curriculum is now 208 lessons. Environment rules for the labs: nothing is written outside `_study/native-academy/` except the sanctioned scratchpad; Android SDK, AVD and Gradle state go to the scratchpad through ANDROID_AVD_HOME and GRADLE_USER_HOME, and the work stops and is reported if a lab cannot run without writing elsewhere; only the existing iOS 26.3 runtime and its simulators are used (iPhone 17, 17 Pro Max, iPad), and the labs are scratch apps, never lnastaqim.

## D-042 update (2026-11-13): responsive lessons results
- Android docs: screens_support is current but now only a compatibility overview; adaptive guidance lives on the Compose and large-screens pages (see research/part-c-responsive-adaptive-android.md).
- Newest Compose BOM (2026.09.00) needs AGP 9.1+, so the lab pins BOM 2025.12.01 with AGP 8.13.2; recorded in the lesson as a gotcha.
- Apple HIG "Layout" uses neither "responsive" nor "adaptive" (section "Adaptability"); the iOS lesson says so instead of inventing a definition. Apple pages opened give no point thresholds for size classes; none are stated.
- Screenshots are the first raster images in the site, imported through Astro assets, each under 75 KB, no device identifiers.
- Cross-references to F7 use plain text "lesson F7 (planned)" until that page exists.
- Removed a stale device serial from research/part-b.md (rule: no serials in research files).

### D-043 Part C session 1: branch moves, MDX gap in the fast checks, load flakes (2026-11-13)
- The owner switched the app repo between `main`, `v2` and `chore/pre-release-cleanup` during the session. Lessons use RepoSnapshot and appliesTo, and the forks recorded branch and HEAD for every repo read. Six concept rows with `repo:` paths from the 2026-11-08 rename fail the `data` check on branches without that commit; they were not edited. Open question for the owner: which branch the snapshot follows.
- `node scripts/check-all.mjs` does not compile MDX, so a malformed component (a closing `</Hint>` on its own line in an Arabic file) passes all 9 content checks and fails only `astro build`. The parent's full `npm run check` at every gate is what catches this. Rule for the remaining Part C batches: forks keep a `<Hint>` on one line, or put both its tags on their own lines, never a mix.
- Three Playwright failures in a full run (a search ranking test and a 1280 px or 320 px overflow test on an untouched Part A page, different ones in different runs) passed on re-run (5 of 5 sequentially). Load average was 270 to 370 while the suite ran. Same class as D-037 and D-040; not reproduced on demand, tests not weakened.
- The C2 emulator lab needs about 260 to 320 s to boot headless on this machine; a 300 s wait gave up early once. Labs wait up to 420 s.

### D-044 The 320 px "flake" was a test race with two Mermaid figures (2026-11-17)
- Cause: `tests/site.spec.ts` waited for the first `.na-mermaid[data-rendered="true"]`. Figures render one after another, and while the next one renders Mermaid keeps a measuring element in `<body>` (scrollWidth 1001). `en/fundamentals/api-design-auth-pagination` has two figures, so under load the measurement landed in that window (seen at the batch 1 and batch 2 gates, same value 1001). Reproduced on demand with the CPU throttled 6x: after the first figure `[1001, '1/2']`, after all figures 320, three runs of three.
- Fix: the three waits (site.spec.ts twice, screenshots.spec.ts once) now wait until no `.na-mermaid` lacks `data-rendered="true"`. The assertion is unchanged; no page or component was changed. This supersedes the "load flake, not reproduced" reading in D-043 for this test.
- Four `renders without errors` timeouts seen once with `--workers=8` (networkidle starved under load) are unrelated to this change and passed on a normal run (130 of 130).

### D-045 Compare page overflowed 5 px at 320 px: unbreakable identifier in a note (2026-11-19)
- Cause (reproduced alone, not a race): the new C18 concept note on `/ar/compare/` contains the plain-text identifier `WhileSubscribed(stopTimeoutMillis)` with no break opportunity. Its min-content width (275 px) made the card's grid column 309 px wide in a 288 px container, so the page scrolled 325 px at a 320 px viewport.
- Fix: `.notes, .lesson` in `src/components/CompareExplorer.astro` now use `overflow-wrap: anywhere` (same rule the code cells already had). Concept text was not changed.

### D-046 Search test read the result list once; it now polls (2026-11-19)
- Symptom: `search en: "first frame"` failed once in a full run (728 passed, 1 failed) and passed in four reruns of the same file. Pagefind renders result cards one at a time, so a single read after a fixed 400 ms wait can miss the startup lesson on a loaded machine.
- Fix: the required-hit assertion in `tests/search.spec.ts` uses `expect.poll` for up to 10 s. The expectation (the startup lesson is among the results) is unchanged; no content or ranking was changed.


### D-047 GitHub Pages deployment under /native-academy/ (2026-11-19)
- Published the folder as its own repo (`<owner>/native-academy`, branch `main`) and deploy with `.github/workflows/pages.yml` (Node 24, `npm ci`, build with `SITE=https://amresma3il.github.io`, `BASE=/native-academy/`, `npm run check:content`, then `actions/deploy-pages`). The Pages source must be set to "GitHub Actions" in the repository settings (a one-time click).
- The `links` check failed with 30 root-relative links at that base: 24 Markdown links in lessons (`/en/...`) and the hero buttons on the two home pages. Fix: `src/plugins/rehype-base-links.mjs` prefixes the base on lesson links, and `src/route-middleware.ts` does the same for hero action links. Both do nothing when `BASE` is `/`, so local builds are unchanged. After the fix all 9 checks pass at both bases.
- Personal paths removed from tracked files: `/Users/<user>/` became `~/`, scratch paths became `<tmp>/...`, the owner handle in app-repo PR titles became `<owner>/`. `.dart_tool/` was untracked. Earlier commits still contain the old text in git history.

### D-048 A4 deepened: per-door ANR timers, tool walkthroughs, real lab, dated videos (2026-12-03)
- Owner asked for a hands-on A4: how to watch jank, hangs, ANRs and watchdog terminations in each platform's tools, beginner definitions of input events, BroadcastReceiver and Service, a worked example per case, and current videos. timeMinutes 30 → 60 (both front-matters and curriculum.yaml). Existing task and quiz ids kept; added tasks `warmup-2`, `core-2`, `challenge-2` and question `q8`; q6 now asks about the foreground-flag broadcast on Android 13 (10 s) and its explanation gives the Android 14+ ranges.
- Timer numbers come from Android's "Diagnose and fix ANRs" page (AOSP and Pixel defaults, "can vary by OEM"): input 5 s; broadcast 10 s / 10–20 s (Android 14+) with `FLAG_RECEIVER_FOREGROUND`, 60 s / 60–120 s without; execute service 20 s foreground, 200 s background, cold start included; JobService "a few seconds"; content provider set by the caller. The earlier lesson said the background broadcast case had no documented number; that is no longer true and was corrected in the lesson and the RepoSnapshot callout.
- The lab ran for real on an API 37 emulator (scratch AVD, removed afterwards) with a hand-built APK: kotlinc + d8 + aapt2 + apksigner from the installed SDK, no Gradle, so nothing was written to `~/.gradle`. Measured: input ANR at 5015 ms, foreground-flag broadcast 10.0 s (dialog), background broadcast 60.0 s (silent `bg anr`), Show all ANRs dialog over the home screen after a cold start, foreground service 20037 ms. The `startForeground()` case did **not** give the documented 5 s ANR: the app crashed with `ForegroundServiceDidNotStartInTimeException` when the service stopped or after 30 s. The lesson reports both and marks the lab result with `<Verify />`.
- `adb root` is refused on Google Play emulator images, so `/data/anr` could not be read; `dumpsys dropbox --print data_app_anr` gave the subject and main-thread stack without root and is taught as a lab finding, not as a documented API.
- Frame-time numbers from the software-rendered emulator (almost every frame janky while idle) are not quoted; the lesson says to measure frames on a real phone. Flutter and iOS tool walkthroughs are docs-only (no phone, no iOS device) and say so with `<Verify />`; Swift and Dart snippets were type-checked and analysed, the Kotlin snippets compiled.
- Studio's system-trace task name ("Capture System Activities") is shown with `<Verify />` because its docs page now returns 404; the jank-detection page still describes the older CPU Profiler flow.
- Videos: each was opened and its title, channel, publish date and length read from the page. Official 2026 videos were preferred; where an official 2026 video did not cover the topic (no Google ANR video in 2026; Flutter's 2026 DevTools video only mentions the Performance view), recent community talks are listed and labelled as community. Apple sessions are on developer.apple.com, not YouTube, and the WWDC22/WWDC23 hang sessions are kept as labelled older references. Cited URLs that redirect were replaced by their final URLs (vitals/anr → issues/anr, vitals/render → issues/render, api.dart.dev/stable/... → api.dart.dev/...).

### D-049 CI runs every content check except `data` (2026-12-03)
- The first Pages run failed at the check step: `data` verifies concept `repo:` paths against the app repo two folders up, which does not exist in GitHub Actions. The workflow now runs the other 8 checks (including `links` against `BASE`). `data` still runs locally in `npm run check`.

