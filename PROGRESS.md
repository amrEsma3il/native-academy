# Progress

Last updated: 2026-11-07. State: **Part B batch 2 (B7 to B12) done; gate passed, waiting for approval.** Batch 1 approved. Part B batches 3 and 4 NOT started. Compare the next gate against Baseline 8 below.

## Git baseline (use for every gate report)

**Current baseline**, retaken 2026-11-07 after batch 1 was approved, HEAD `3fd96da` on `fixes/batch-1` ("fix(audio): ibtihalat player fills the screen like the surah player"). The owner is still working in the repo, so expect it to move; each gate reports the difference.

```
 M ios/Runner.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved
 M ios/Runner.xcworkspace/xcshareddata/swiftpm/Package.resolved
 M lib/features/radio_stream_channels/presentation/view/radio_screen.dart
 M lib/features/radio_stream_channels/presentation/widgets/radio_controls_widget.dart
 M macos/Podfile
 M macos/Runner.xcodeproj/project.pbxproj
 M pubspec.lock
 M test/features/audio_players/player_layout_test.dart
?? docs/fixes_plan.md
```

### Previous baseline (HEAD 0518505, used for the batch 1 gate)

**Baseline 1**, retaken 2026-11-07 before Part A with `git status --porcelain` in `/Users/amresmail/work/lnastaqim`, HEAD `0518505` on `fixes/batch-1` ("fix(audio): the media notification acts on the current owner only"):

```
 M ios/Runner.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved
 M ios/Runner.xcworkspace/xcshareddata/swiftpm/Package.resolved
 M macos/Flutter/GeneratedPluginRegistrant.swift
 M macos/Podfile
 M macos/Runner.xcodeproj/project.pbxproj
 M pubspec.lock
?? docs/fixes_plan.md
?? test/features/audio_players/
```

Every gate report from now on compares against this list and this HEAD. The 2026-11-03 baseline below is kept as history only.

### Old baseline (history, 2026-11-03)

Taken 2026-11-03 with `git status --porcelain` in `/Users/amresmail/work/lnastaqim`, HEAD `418f026` on `improve/calendar-rework`, after the Flutter 3.44.9 upgrade and before writing Phase 1:

```
 M ios/Runner.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved
 M ios/Runner.xcworkspace/xcshareddata/swiftpm/Package.resolved
 M lib/features/calender/presentation/view/screens/calender_view.dart
 M lib/features/calender/presentation/widgets/calendar_day_panel.dart
 M lib/features/calender/presentation/widgets/calendar_month_view.dart
 M lib/features/calender/presentation/widgets/calendar_texts.dart
 M macos/Flutter/GeneratedPluginRegistrant.swift
 M macos/Podfile
 M macos/Runner.xcodeproj/project.pbxproj
 M pubspec.lock
 M test/features/calender/calendar_page_test.dart
?? docs/calendar_plan.md
?? lib/features/calender/presentation/widgets/calendar_entry_sheet.dart
?? lib/features/calender/presentation/widgets/entry_color_resolver.dart
?? test/features/calender/calendar_entries_ui_test.dart
?? test/features/calender/failures/
?? test/features/calender/goldens/calendar_day_panel_dark.png
?? test/features/calender/goldens/calendar_day_panel_light.png
```

`_study/` is excluded through `.git/info/exclude`, so this site never appears in git status.

Gate check, 2026-11-03 (end of Phase 1): HEAD is now `6b06809` ("feat(calendar): add marks and notes…", committed by the user during this session). The calendar entries left the list because they were committed; nothing new appeared. Current status = the baseline minus those committed calendar files:

```
 M ios/Runner.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved
 M ios/Runner.xcworkspace/xcshareddata/swiftpm/Package.resolved
 M macos/Flutter/GeneratedPluginRegistrant.swift
 M macos/Podfile
 M macos/Runner.xcodeproj/project.pbxproj
 M pubspec.lock
?? docs/calendar_plan.md
```

## Part B, batch 2 (B7 to B12) and the batch 1 addendum, gate report (2026-11-12)

Baseline 7 (session start, `git status --porcelain` plus HEAD): HEAD `534695a` ("fix(home): respect the status bar inset in the home header and hang the occasion string between the icons") on `features/batch-1`; modified: lib/features/home/presentation/view/home_view.dart; untracked: docs/backend_api_spec.md, docs/f3_investigation.md, docs/features_plan.md, docs/fixes_plan.md, docs/memorial_drawer_item_reference.html, docs/memorial_popup_design_reference.html, docs/memorial_popup_v2_reference.html, lib/features/home/presentation/widgets/home_scroll.dart, test/features/home/home_scroll_test.dart.
Baseline 8 (retaken at this gate): HEAD `4e79101` ("fix(home): keep the home top fixed when pulled down") on `features/batch-1`; modified: lib/features/calender/presentation/widgets/calendar_month_view.dart, test/features/calender/calendar_page_test.dart; untracked: the seven docs/ files above (backend_api_spec.md, f3_investigation.md, features_plan.md, fixes_plan.md and the three memorial_*_reference.html). The home files were committed and the calendar files are new modifications: all your own work on the app, not mine. Nothing outside `_study/native-academy/` was written by this work (the forks wrote only inside it and the scratchpad).

Batch 1 addendum (owner request): concepts `null-safety`, `value-class`, `singleton` added to concepts/state.yaml with sources (verified_on 2026-11-12); repo-snapshot keys `nullable_usage`, `value_class_usage`, `singleton_usage`, `state_modelling`, `interface_ports` added (counts re-measured at HEAD 534695a, commands in research/part-b-batch1-addendum.md); B3 now has `concepts: [null-safety]` (no longer empty) and B3 to B6 carry RepoSnapshot cards in both languages.

| Lesson | Slug | Status |
|---|---|---|
| B7 | kotlin-extensions-lambdas | done (en + ar); real outputs prove scope-function receivers and returns |
| B8 | kotlin-collections | done; read-only views and sequence laziness proved with printed order |
| B9 | kotlin-errors | done; no checked exceptions, Result limits |
| B10 | kotlin-coroutines-basics | done; coroutines 1.11.0 (SHA-1 re-verified 2026-11-12), thread names and structured concurrency proved |
| B11 | kotlin-flow-basics | done; cold vs hot proved; Dart Stream and Cubit compared |
| B12 | swift-first-steps | done; first Swift-led lesson, real argument-label and switch errors, `@main` vs top-level code |

Method as in batch 1 (parallel forks under isolation rules; every snippet compiled and run: Dart 3.12.2, kotlinc 2.3.20 on JRE 21, kotlinx-coroutines-core-jvm 1.11.0, Swift 6.2.4 in `-swift-version 5` and `6`). Source logs: research/part-b-batch2-*.md.

Gate: `npm run check` passed first time: astro check, build, 9 content checks, Playwright 369 passed, 56 skipped (screenshots only), 0 failed. Pagefind index complete (no zero-byte files; D-037 check).

Repo rename (found during the addendum, not requested): on 2026-11-08 commit 06f5483 renamed the Kotlin package, native channels and local keys (`com.islamic.nastaqim`, `qr.nastaqim/channel`, `qr.nastaqim/events`, `nastaqim/ios_adhan`, `lib/main_nastaqim_dev.dart`). Fixed: the stale path and channel names in A1, A5, B1, B2 and the `native-channel` concept, plus four concept `repo:` paths and two snapshot values. NOT done: a full re-scan of repo-snapshot.yaml, whose other facts were recorded between 2026-11-03 and 2026-11-07 and may have drifted; `cleanup_in_close` has a bare file name as source and `localization_setup` uses a glob. Decision for the owner: approve a read-only snapshot re-scan session (D-038).

Known gaps for the Part B close-out list (batch 2): Android lifecycle-aware Flow collection, `Dispatchers.Main`, `viewModelScope`, `repeatOnLifecycle` are docs-only (no Android environment); "Dart `Future` has no cancel" and "Dart has no `Result` type" are inferred from API pages; the StateFlow conflation result `[12, 20, 22]` depends on scheduling (stated as an observation); repo counts (7 `Future.wait`, 0 `Isolate.run`/`compute`, 3 `dart:isolate` imports, 0 `kotlinx.coroutines` imports) are not yet snapshot keys. Concept ids proposed by the forks and NOT added (B7 to B12 use `concepts: []` except where existing ids apply): `kotlin-flow`, `state-flow`, `swift-async-stream`, `swift-argument-labels`, `swift-entry-point`; snapshot keys `ios.app_delegate.main_attribute`, `ios.app_delegate.static_let`.

## Part B, batch 1 (B1 to B6), gate report (2026-11-07)

Owner answers recorded first: no rooted or jailbroken device or emulator; the attached device (41bdebfb) is not to be rooted or touched. `mobile-security/dynamic-analysis-concepts` is docs-only on both platforms (D-035).

| Lesson | Slug | Status |
|---|---|---|
| B1 | history-kotlin-and-swift | done (en + ar); hello in Dart, Kotlin, Swift run |
| B2 | kotlin-first-steps | done; Dart, Kotlin, Swift labs run; real `val`/`final` reassignment errors captured |
| B3 | kotlin-null-safety | done; null errors captured in Dart, Kotlin, Swift |
| B4 | kotlin-classes-data-objects | done; Swift 6 mode rejects the mutable `static let shared` (error shown) |
| B5 | kotlin-enums-sealed | done; missing-branch compile errors captured |
| B6 | kotlin-generics-interfaces | done; bound violation errors in all three languages |

Method: three forks wrote B1+B2, B3+B4 and B5+B6 in parallel under isolation rules (own files and own research logs only); every snippet was compiled and run (Dart 3.12.2; kotlinc 2.3.20 on JRE 21.0.12; swiftc 6.2.4 in `-swift-version 5` and `6`) and the real output is in the lessons. Logs: research/part-b-batch1-*.md, summarised in research/part-b.md. Part B comparison tabs use `syncKey="language"` and ConceptTable is optional under `languages/` (D-036).

Gate: `npm run check` passed after one retry (D-037): astro check, build, 9 content checks, Playwright 315 passed, 56 skipped (screenshots only), 0 failed. The first run had 10 search failures caused by an incomplete Pagefind index (three zero-byte files) written while the machine load average was above 200 from other processes; a rebuild produced a complete index and the whole Playwright suite then passed.

Git: Baseline 6 (retaken at this gate with `git status --porcelain` plus HEAD): HEAD `ecddddb` ("Merge pull request #76 from amrEsma3il/fixes/batch-1") on branch `v2`; the working tree is clean (empty `git status --porcelain`). Versus Baseline 5 (HEAD 98470c9, six modified files and `docs/fixes_plan.md` untracked): HEAD moved through your own commits and merge (including 5c136bb, 2adbf1c) and the previously uncommitted files are now committed or gone. These differences are your work on the app, not mine. Nothing outside `_study/native-academy/` was written by this work (the forks wrote only inside it and the scratchpad); `git status` is empty, so nothing in the repo is modified.

Known gaps for the Part B close-out list: Swift `if` expression version unlooked-up (verify badge in B2); "Swift replaced Objective-C" dropped as unsourced (verify callout in B1); Dart primary constructors need Dart 3.13 and were not run (B4, verify callout); B3 Android API calls, B4 `ThemeState` Kotlin/Swift and `AdhanPlayer.swift` Swift 6 mode were not compiled. Proposed concept ids `null-safety`, `value-class`, `singleton` and repo-snapshot keys for state modelling and ports were NOT added (B3 uses `concepts: []`); add them if you want RepoSnapshot cards there.

## Session 2026-11-07 (curriculum update and toolchain check)

Baseline 5 (session start, `git status --porcelain` plus HEAD): HEAD `98470c9` ("refactor(calendar): one entry type in the add and edit sheet"); modified: ios/Runner.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved, ios/Runner.xcworkspace/xcshareddata/swiftpm/Package.resolved, macos/Flutter/GeneratedPluginRegistrant.swift, macos/Podfile, macos/Runner.xcodeproj/project.pbxproj, pubspec.lock; untracked: docs/fixes_plan.md. Versus Baseline 4: HEAD moved from 975144f to 98470c9 and the `lib/` and `test/` modifications are gone; those are the owner's own commits, not mine.

Done: (1) curriculum update, planning only (DECISIONS D-032, D-033): 171 to 205 lessons, 6 440 min (107.3 h); order A, B, C, D, E, F, G, H mobile-security, I capstone-0-printer, J capstone (old H); new milestones P1 to P6; 10 concept rows with sources in concepts/{platform,data,build}.yaml; CONTENT_MAP.md regenerated; index.mdx updated (en, ar). (2) Toolchain check in `research/part-b.md`: kotlinc 2.3.20 (= app KGP 2.3.20), JRE 21.0.12, kotlinx-coroutines-core-jvm 1.11.0 verified by SHA-1, jadx 1.5.6 and Apktool 3.0.3 run on the installed Java.
Open: one question to the owner about a rooted device or a non-Play emulator (dynamic-analysis lesson).

## Part A, batch 4 (A18–A21) and close-out (2026-11-07)

Baseline 4 (session start and re-taken at this gate, identical): HEAD `975144f`; modified: ios/Runner.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved, ios/Runner.xcworkspace/xcshareddata/swiftpm/Package.resolved, lib/core/utilits/widgets/player_body_layout.dart, lib/features/quran_sound_player/presentation/widgets/surah_slider_widget.dart, macos/Flutter/GeneratedPluginRegistrant.swift, macos/Podfile, macos/Runner.xcodeproj/project.pbxproj, pubspec.lock, test/features/audio_players/player_layout_test.dart; untracked: docs/fixes_plan.md. These are the owner's own app changes; none were written by this work (I wrote only under `_study/native-academy/`, the scratchpad and, at the end, `~/Documents/PROJECT_CONTEXT.md`).

| Lesson | Slug | Status |
|---|---|---|
| A18 | localization-and-rtl | done (en + ar), labs run (Dart, Swift) |
| A19 | testing-pyramid | done, labs run (flutter test, Swift) |
| A20 | ci-basics | done, YAML read and quoted from the repo |
| A21 | git-for-native-projects | done, `git_lab.sh` run in a scratch repo |

Session tasks: (a) 390 px overflow root cause found (wide `appliesTo` chips with `nowrap`; D-027) and a 320 px test added; (b) cleartext wording corrected from `network_security_config.xml` (D-028); permission protection levels resolved from the Manifest.permission reference (research/part-a.md).

Close-out: four independent fact-check subagents covered A2–A21; every finding was fixed in both languages (table and the single list of unverified or docs-only claims are in `research/part-a.md`, "Part A close-out"). Screenshots: 96 files in `test-results/screenshots/` inspected (header chips wrap at 390 px; the Mermaid flowcharts render correctly in Arabic at 390 px).

Gate: `npm run check` passed: astro check, build, 9 content checks, Playwright 261 passed, 56 skipped (screenshots only). Stray `serve-dist.mjs` on port 4330 stopped. `kotlinc` is still not installed; it is needed before Part B starts (`brew install kotlin`, by the user).


## Part A, batch 2 (A6–A11)

| lesson | state | fast checks |
|---|---|---|
| A6 `app-lifecycle-process-death` | done (ar + en), 2026-11-07 | build, parity, frontmatter, content, placeholders, links, bidi, data, contentmap, rtl pass |
| A7 `rendering-pipeline` | done (ar + en), 2026-11-07 | same set passes |
| A8 `flutter-engine-vs-native-ui` | done (ar + en), 2026-11-07 | same set passes |
| A9 `memory-gc-vs-arc` | done (ar + en), 2026-11-07 | same set passes |
| A10 `memory-leaks` | done (ar + en), 2026-11-07 | same set passes |
| A11 `concurrency-models` | done (ar + en), 2026-11-07 | same set passes |

Batch 2 gate (2026-11-07): `npm run check` passed (129 passed, 24 skipped); `git status --porcelain` equals the baseline; HEAD moved 3fd96da to d02b349 by owner commits.

## Part A, batch 3 (A12–A17)

| lesson | state | fast checks |
|---|---|---|
| A12 `networking-http-json` | done (ar + en), 2026-11-07 | parity, frontmatter, content, placeholders, links, bidi, data, contentmap, rtl, build pass |
| A13 `persistence-kinds` | done (ar + en), 2026-11-07 | parity, frontmatter, content, placeholders, links, bidi, data, contentmap, rtl, build pass |
| A14 `permissions-privacy` | done (ar + en), 2026-11-07 | parity, frontmatter, content, placeholders, links, bidi, data, contentmap, rtl, build pass |
| A15 `security-basics` | done (ar + en), 2026-11-07 | parity, frontmatter, content, placeholders, links, bidi, data, contentmap, rtl, build pass |
| A16 `packaging-signing-distribution` | done (ar + en), 2026-11-07 | parity, frontmatter, content, placeholders, links, bidi, data, contentmap, rtl, build pass |
| A17 `accessibility-fundamentals` | done (ar + en), 2026-11-07 | parity, frontmatter, content, placeholders, links, bidi, data, contentmap, rtl, build pass |

A1 independent fact-check done (research/part-a.md): two unverifiable claims removed (iOS 15 release date, "App Store apps in Objective-C"), four wordings softened.

A11 added: concept `shared-mutable-state` (concurrency.yaml). Snippets checked: Dart `conc_lab.dart` (`dart analyze`, run: main isolate prints 0, isolates sum 499500). Swift actor Counter + task group prints 1000; unsafe captured-var version compiled in Swift 5 mode (five runs: 994-998 of 1000) and rejected in Swift 6 mode with a sending-closure data-race error (`swiftc -c`, D-025). Kotlin `CounterLab.kt` is docs-only (kotlinc not installed). The challenge says explicitly that whether the notification sides are separate isolates is unverified.

A10 added: concept `memory-leak` (platform.yaml); repo-snapshot key `cleanup_in_close` (read at HEAD d02b349: the owner committed again during the batch). Snippets checked: Dart LeakLab with a `cancelOnDispose` switch (`flutter analyze`), Swift Screen with leaky and `[weak self]` handlers (`swiftc` run: only `deinit safe` printed; Swift 6 typecheck). The Kotlin LeakActivity is verified against the saving-states and profiler pages only. The Flutter timer leak itself was not run on a device here: the lesson tells the learner to observe it.

A9 added: concept `automatic-memory` (platform.yaml); glossary terms ARC and Garbage collection. Snippets checked: Dart `gc_lab.dart` (`dart analyze`, and run twice: `finalized A` printed after `done allocating`, an observation only), Swift Resource/deinit (`swiftc` run on macOS: init A, using A, deinit A, after scope; Swift 6 typecheck), Swift Owner/Pet retain cycle (run: prints only `after make`). The Compose `GcLab` is verified against the docs only.

A8 added: concepts `flutter-engine-layers`, `platform-view` (platform.yaml); repo-snapshot key `platform_view_usage` (one `WebViewWidget`; `google_maps_flutter` declared in pubspec but not imported in lib/, HEAD 3fd96da). Snippets checked: Dart EngineLab with `showSemanticsDebugger` (`flutter analyze`), Swift `dumpViews` + `NativeLab` (`swiftc -typecheck`, Swift 5 and 6, iOS 15 target, `@MainActor` added to silence a Swift 6 isolation warning). The Kotlin `dumpViews` and `MainActivity` are verified against the View/ViewGroup API only. Not verified: which platform-view mode `webview_flutter` uses on Android (the lesson says so).

A7 added: concepts `frame-pipeline`, `display-refresh-rate`; repo-snapshot keys `ios_high_refresh_key`, `render_workarounds` (HEAD 3fd96da). Snippets checked: Dart FrameLab with `addTimingsCallback` (`flutter analyze`, scratch project), Swift `FrameProbe` + `FrameLab` (`swiftc -typecheck`, Swift 5 and 6, iOS 15 target). The Kotlin `Choreographer.FrameCallback` probe is verified against the Choreographer reference only. Two Impeller comments in the repo are cited as the repo's own claims, not verified.

A6 added: repo-snapshot key `lifecycle_restoration_usage` (checked at HEAD 3fd96da); concepts `app-lifecycle-events` and `state-restoration` rewritten and re-verified (AppLifecycleListener 3.13 confirmed in the 3.13 release notes; ScenePhase and SceneStorage iOS 14.0 from DocC JSON). Snippets checked: Dart `CounterPage` with RestorationMixin and a lifecycle observer (`flutter analyze`, scratch project); Swift `LifecycleLab` with `@SceneStorage` and `scenePhase` `onChange` (`swiftc -typecheck`, Swift 5 and 6, iOS 17 target). The Compose snippet (`remember` vs `rememberSaveable`) is verified against the Android saving-states page only.

## Part A, batch 1 (A1–A4)

| lesson | state | fast checks |
|---|---|---|
| A1 `history-of-mobile-os` | done (ar + en), 2026-11-07 | parity, content, placeholders, links pass |
| A2 `how-a-phone-runs-your-app` | done (ar + en), 2026-11-07 | parity, frontmatter, content, placeholders, links pass |
| A3 `processes-and-threads` | done (ar + en), 2026-11-07 | parity, frontmatter, content, placeholders, links, bidi pass |
| A4 `anr-and-watchdog` | done (ar + en), 2026-11-07 | parity, frontmatter, content, placeholders, links, bidi pass |

A1 added: concepts `app-language`, `ui-toolkit`; timeline event `iphone-sdk` (2008-03-06). Snippets checked: Swift counter and `#available` guard (`swiftc -typecheck`, iOS 15 target), Dart counter (`flutter analyze`, fresh project in the scratchpad). The Compose counter is verified against the docs only.

A2 added: concepts `app-sandbox`, `app-runtime`. Snippets checked: Swift `SandboxLabApp` (`swiftc -typecheck`, iOS 15 target), Dart `lib/main.dart` with path_provider (`flutter analyze`, scratch project). The Android `Log.d` lines use `Process.myPid()/myUid()` and `filesDir/cacheDir`, verified against the Process reference and the app-specific storage page only. Repo lines cited in the challenge task checked at HEAD 0518505 (share_fun.dart:42, dio.dart:15, unified_audio_handler.dart:668).

A3 added: concepts `event-loop`, `worker-thread`; repo-snapshot fact `isolate_usage` (checked with `git grep` at 418f026 and HEAD 0518505). Snippets checked: Dart HeavyWork (`flutter analyze`, scratch project), Swift HeavyView (`swiftc -typecheck`, Swift 5 and 6 modes, iOS 15 target), Dart isolate counter experiment (`dart run`: `inside: 1, outside: 0`). The Compose HeavyWork snippet is verified against the docs only. The `placeholders` check was narrowed so "تقريبًا" is no longer a false positive (DECISIONS D-022).

A4 added: concepts `app-not-responding`, `freeze-detection`; repo-snapshot facts `android_system_entry_points`, `startup_location_limit`, `startup_network_wait`. Snippets checked: Dart FreezeLab (`flutter analyze`, scratch project), Swift FreezeLab (`swiftc -typecheck`, Swift 5 and 6 modes, iOS 15 target). The Android StrictMode block and Compose FreezeLab are verified against the docs only (StrictMode.ThreadPolicy.Builder reference: detectAll, penaltyLog, penaltyDeath exist).
Corrections to the approved reference lesson A5 (both languages, DECISIONS D-023): the location wait is capped at 4 s (the permission dialog is not), and `AppConfigService.init()` awaits a network refresh before `runApp()`.

### Batch 1 gate report (2026-11-07)

- `npm run check`: exit 0. `astro check` 0 errors, 0 warnings (53 files); build 24 pages; `check-all` 9/9 (parity, frontmatter, content, placeholders, links, rtl, data, contentmap, bidi); Playwright 43 passed, 24 skipped (the screenshot project, run at the end of the Part).
- Published lessons: A1–A5 (5 of 21 in Part A), ar + en.
- Git comparison with the baseline (taken at HEAD `0518505`), checked at 02:35 with HEAD now `8a17339`:
  - Nothing in the app repo was written by this work. All my writes are under `_study/native-academy/` (plus scratch files in the session scratchpad, outside the repo).
  - The status differs from the baseline because the owner kept working: commit `8a17339` ("refactor(audio): a shared layout for the player screens", 02:34:13) committed `lib/core/utilits/widgets/player_body_layout.dart` and two files in `test/features/audio_players/`; `test/features/audio_players/player_layout_test.dart` was edited afterwards (02:34:35, now ` M`); `macos/Flutter/GeneratedPluginRegistrant.swift` is no longer modified (equal to HEAD).
  - Status now: ` M` ios/Runner.xcodeproj/.../Package.resolved, ` M` ios/Runner.xcworkspace/.../Package.resolved, ` M` macos/Podfile, ` M` macos/Runner.xcodeproj/project.pbxproj, ` M` pubspec.lock, ` M` test/features/audio_players/player_layout_test.dart, `??` docs/fixes_plan.md. The first five and `docs/fixes_plan.md` are identical to the baseline.
  - New baseline for the next batch: the list above at HEAD `8a17339`.
- Findings outside the lessons' own scope (details in DECISIONS D-022, D-023): the placeholder check no longer flags "تقريبًا"; the reference lesson A5 said the location wait could be unbounded, but the code caps it at 4 s (the permission dialog is the unbounded part); `AppConfigService.init()` awaits a network call (8 s receive, 10 s connect) before `runApp()` on every start.
- Not done on purpose: the independent fact-check subagent (once per Part, at the end of Part A); screenshots (end of Part).

## Done

- Docs: CLAUDE.md, PROGRESS.md, DECISIONS.md (D-001…D-021), DESIGN.md, DEPLOY.md, CONTENT_MAP.md (generated), research/part-a.md.
- Repo re-scan after the Flutter 3.44.9 upgrade → `src/data/repo-snapshot.yaml` (scanned_on 2026-11-03, commit 418f026); old vs new in DECISIONS D-013.
- Site scaffold: Astro 7.4.1 + Starlight 0.42.6, ar (rtl, default) + en, self-hosted fonts, light/dark, Pagefind search, root redirect that remembers the language.
- Components: LessonHeader, LessonComplete, Callout (6 types), Verify, ConceptTable, RepoSnapshot, Task/Criteria/Hint/Solution, Quiz/Question, FeedsInto, Mermaid, figures/StartupStacks, CompareExplorer, Roadmap, ProgressDashboard, GlossaryList, Timeline.
- Widgets on the shared `NaElement` base: LifecycleStepper, MainThreadTimeline (used in the lesson), RecomposeVsRebuild, ConstraintsPlayground (draft `widget-lab` page only, D-010).
- Data: curriculum.yaml (171 lessons, 8 Parts), 60 concepts (all with sources + verified_on), glossary (21), timeline (16 verified events), milestones (M1–M11), repo snapshot.
- Reference lesson `fundamentals/app-startup-first-frame` in en and ar, every template section.
- Pages: home, roadmap, progress, compare, glossary, timeline (ar + en).
- Checks: `scripts/check-all.mjs` (9 checks), `scripts/content-map.mjs`, Playwright (`tests/site.spec.ts`, `tests/search.spec.ts`, `tests/screenshots.spec.ts`) through `scripts/run-e2e.mjs`, served by `scripts/serve-dist.mjs`.
- `npm run check` passes (see the gate report in the conversation).

## Next (after approval)

Part A, one lesson pair at a time, in curriculum order: `history-of-mobile-os` first. Before Part A's gate, a fact-check subagent covers that Part's claims → research/part-a.md.

Open items:
- `kotlinc` is not installed yet; needed from Part B (`brew install kotlin`, by the user).
- Optional: approve the `fsevents` install script (D-002) only if dev-server file watching misbehaves.

## Resume from zero

```sh
cd /Users/amresmail/work/lnastaqim/_study/native-academy
npm ci                      # or: npm install --before=2026-10-20T23:59:59Z (keeps the D-002 rule)
npm run dev                 # http://localhost:4321/ar/  (widget-lab draft: /en/widget-lab/)
npm run check               # astro check + build + content checks + Playwright
npm run screenshots         # test-results/screenshots/*.png
npm run content-map         # after editing src/data/curriculum.yaml
node scripts/check-all.mjs rtl bidi   # a subset of checks
```

Playwright uses the installed full Chromium (`npx playwright install chromium` if it is missing).

## Repo re-scan (read-only)

Never run `flutter pub get`, build or clean in the repo.

```sh
cd /Users/amresmail/work/lnastaqim
git status --porcelain; git log --oneline -3
flutter --version
grep -E "^(  )?(flutter|sdk):" pubspec.yaml
cat android/gradle/wrapper/gradle-wrapper.properties | grep distributionUrl
grep -nE "com.android.application|org.jetbrains.kotlin" android/settings.gradle.kts
grep -nE "compileSdk|minSdk|targetSdk|ndkVersion|jvmTarget|namespace|applicationId" android/app/build.gradle.kts
grep -n "IPHONEOS_DEPLOYMENT_TARGET\|SWIFT_VERSION" ios/Runner.xcodeproj/project.pbxproj | sort -u
/usr/libexec/PlistBuddy -c Print ios/Runner/Info.plist | head -60
sed -n 1,80p lib/core/bootstrap/app_initializer.dart
```

Then update `src/data/repo-snapshot.yaml` (scanned_on, commit, facts) and record the old-vs-new differences in DECISIONS.md.

A12 added: concept `transport-security-policy` (data.yaml, verify: flutter); repo-snapshot key `network_setup` (read at HEAD d02b349). Snippets checked: Dart `net_lab.dart` (`dart analyze` only avoid_print infos; run against a local HttpServer: 200, 404 without exception, FormatException), Swift `loadReciters` (`swiftc -c` Swift 5 and 6 PASS; run against a local static server: list, 404, DecodingError). The Kotlin RecitersClient is docs-only. Unverified and stated as such in the lesson: how ATS applies to dart:io sockets; which of usesCleartextTraffic and the network security config wins; kotlinx.serialization unknown-key behaviour.

A13 added: repo-snapshot key `persistence_usage` (HEAD d02b349). No new concept (reuses key-value-store, app-files, local-database, app-sandbox). Snippets checked: Dart `persist_lab.dart` (analyze, run 3 times: launch 1, 2, 3), `prefs_lab.dart` (flutter_lab, analyze only), Swift launch counter (swiftc -c Swift 5 and 6; run twice: 1, 2), Swift UserDefaults and SwiftData snippets (compile only, not run so no preferences were written outside the lab). The Kotlin DataStore/Room/File snippet is docs-only. Note: the Swift run wrote to the macOS per-user temp folder (TMPDIR was ignored); I deleted that persist_lab folder afterwards. Unverified and stated as such: sqflite/drift/Isar/Hive claims, how to exclude large files from iOS backup.

A14 added: repo-snapshot key `permission_setup` (HEAD d02b349). No new concept (reuses runtime-permissions, local-notifications, location). Snippets checked: Dart `perm_lab.dart` (analyze only, scratch flutter_lab), Swift CLLocationManager status reader (swiftc -c Swift 5 and 6 PASS; run: notDetermined; it never requests). The Kotlin CameraActivity is docs-only. Not verified, and said so in the lesson: protection levels of WAKE_LOCK, VIBRATE, RECEIVE_BOOT_COMPLETED, SCHEDULE_EXACT_ALARM and the foreground-service permissions; iOS notification authorization; an iOS counterpart of the overlay permission.

A15 added: repo-snapshot key `secrets_setup` (HEAD d02b349; no key values copied. Note: while reading the repo I printed Firebase option keys to my terminal once; they are tracked client config and are not reproduced anywhere in the site). No new concept (reuses secure-storage, transport-security-policy, app-sandbox). Snippets checked: Dart/Swift hard-coded-secret labs (compiled, then `grep -a -o` found the demo string in both binaries; an earlier Dart variant using only the key length did not contain it, cause not investigated), Swift Keychain snippet (swiftc -c Swift 5 and 6; NOT run: it would write to the login keychain), flutter_secure_storage snippet (analyze only). The Kotlin Keystore snippet follows Android's sample and is docs-only. Not verified: whether the project's non-Firebase Google API keys are restricted; the release build's default minify/obfuscation.

A16 added: repo-snapshot key `release_setup` (HEAD d02b349). No new concept (reuses app-identity, build-flavors, project-manifest). Labs run in a scratch folder with throwaway credentials: Dart `ver_lab.dart` (analyze, run), `keytool`+`jarsigner` sign/verify/tamper (jar verified; tampered: SHA-384 digest error), `codesign` ad-hoc sign/verify/tamper (offset 1000 and 5000 detected, 12000 and 17000 not; the tampered executable still ran). `apksigner` is not installed, so the Android tab uses jarsigner as a stand-in and says so. The Gradle snippet is docs-only. Not verified, and said so: lost-upload-key procedure, `--flavor` flag form, Apple team/provisioning state, why some offsets are not detected.

A17 added: concepts `accessible-label` and `tap-target-size` (ui.yaml; the second has verify: [ios] because Apple's own size page was not opened); repo-snapshot key `accessibility_usage` (HEAD d02b349). Snippets checked: Flutter guideline tests (flutter test in scratch flutter_lab: good control passes 3 guidelines, tiny and unlabeled controls fail with the quoted messages; a fixed version of both bad controls passes), Dart WCAG contrast lab (analyze, run: 21.00, 4.54, 2.85, 1.61), SwiftUI PlayButton/Title (exact lesson text compiled with swiftc -c -parse-as-library, Swift 5 and 6). The Compose PlayButton is docs-only. TalkBack and VoiceOver were not run. Not verified: Android/iOS dynamic text size pages, Apple's 44 pt page, whether lnastaqim's text-scale cap is generous.

Batch 3 gate (2026-11-07): `npm run check` passed (astro check 0 errors, build, 9 content checks, Playwright 179 passed, 24 skipped). The first run had 14 failures in the 390 px overflow test (lesson-header chips did not wrap); fixed in LessonHeader.astro (D-026) and re-run clean. `git status --porcelain` at the repo root is NOT equal to Baseline 2: HEAD moved to 01aea54 and the owner has uncommitted calendar and surah-slider changes in lib/ and test/ (file times 12:02 to 12:57, written while I only wrote under `_study/native-academy/` and the scratchpad). Nothing in those files was written by this work.

Baseline 3 (taken at the batch 3 gate): HEAD 01aea54; modified: ios/Runner.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved, ios/Runner.xcworkspace/xcshareddata/swiftpm/Package.resolved, lib/features/calender/business_logic/calendar_entries_cubit.dart, lib/features/calender/business_logic/calendar_entries_state.dart, lib/features/calender/presentation/view/screens/calender_view.dart, lib/features/calender/presentation/widgets/calendar_texts.dart, lib/features/quran_sound_player/presentation/widgets/surah_slider_widget.dart, macos/Podfile, macos/Runner.xcodeproj/project.pbxproj, pubspec.lock; untracked: docs/fixes_plan.md, lib/features/calender/presentation/widgets/undo_countdown_ring.dart, test/features/calender/calendar_undo_test.dart.


## Re-scan session (2026-11-12) before batch 3
Baseline 9: HEAD c98f438, branch features/batch-1. Modified (user's work): lib/features/home/presentation/widgets/occasion_{ambient,palette,pieces,scenery}.dart; untracked: 8 docs/ files, occasion_{alloc,glow,premium}.dart, test/features/home/occasions/{failures/,occasion_premium_test.dart}. Compared with Baseline 8 (HEAD 4e79101): the calendar files were committed; the home occasion files are new user work. Nothing outside _study/native-academy/ was written by me.
Done: full repo-snapshot re-scan (see DECISIONS D-038 update), 5 concept ids and 2 AppDelegate snapshot keys added with sources. Batch size for the rest of Part B is 4 lesson pairs (owner decision). Next: batch 3 = B13 to B16.
Re-scan gate: `npm run check` passed (astro check, build, 9 content checks, Playwright; see the batch 2 numbers for the baseline of 369 passed, 56 skipped).

## Batch 3 gate (2026-11-12): B13 to B16 (4 pairs)
Done: swift-optionals, swift-value-vs-reference, swift-enums-associated-values, swift-protocols-generics (en + ar). `npm run check` passed: astro check, build, 9 content checks, Playwright 405 passed, 56 skipped, 0 failed. Baseline 10 at the gate: HEAD 67de621 (was c98f438; the user committed their occasion work). Nothing outside _study/native-academy/ was written by me. Next: batch 4 = B17 swift-extensions-closures plus B18 to B20 (4 pairs per batch from now on).

## Batch 4 gate (2026-11-12): B17 to B20 (4 pairs)
Done: swift-extensions-closures, swift-collections, swift-error-handling, swift-async-await-basics (en + ar); batch 3 follow-up (9 concept ids, 3 snapshot keys, observed-only wording in B16, D-039). `npm run check` passed: astro check, build, 9 content checks, Playwright 441 passed, 56 skipped, 0 failed. (A parity failure on appliesTo in B17/B18 ar was fixed before the final run.) Baseline 11: HEAD 302bef8, branch features/batch-1; modified settings_view.dart and occasion_accents_test.dart, untracked settings widgets/tests and docs/ files: the user's own work. Nothing outside _study/native-academy/ was written by me. Next: batch 5 = B21 swift-property-wrappers-macros, B22 reading-java, B23 reading-objective-c, then the Part B close-out (fact-check subagents, screenshots, consolidated unverified list).

## Part B close-out (2026-11-13)
Done: B1 to B23 all `done`; three independent fact-check reports applied (see research/part-b-closeout.md); full `npm run check` after the fixes: astro check, build, 9 content checks, Playwright 468 passed, 56 skipped, 0 failed (the earlier single search failure did not recur); screenshots: 5 Part B pages added to the spec, 40 captures passed and spot-checked (ar mobile dark B23, en desktop light B16: layout, RTL, badges fine). Batch 4 concept ids (8) and snapshot keys (5) added. Policy: subagents and forks one at a time from now on (D-040). Next: Part C (Android) after approval.
Baseline 12 at the close-out gate: HEAD a411ded, branch features/batch-1; the only change outside docs/ is untracked test/features/home/occasions/occasion_perf_test.dart (the user's own work). Nothing outside _study/native-academy/ was written by me except the PROJECT_CONTEXT.md entry.

## Part A completion gate (2026-11-13): A22 to A26
Done: sql-fundamentals, caching-and-offline-first, api-design-auth-pagination, crash-reporting-analytics (the four planned lessons) and the new screen-density-and-scaling (A26). Curriculum: 206 lessons. One fork at a time, fast checks per pair (parity, content, placeholders, links, data, bidi, rtl all green after each flip). Full `npm run check`: astro check, build, 9 content checks, Playwright 513 passed, 96 skipped (screenshots), 0 failed. Concepts added: sql-join, db-index, db-transaction, db-migration, bound-parameters, cache-freshness, cache-validation, cache-then-network, single-source-of-truth, api-pagination, token-refresh, retry-backoff, idempotency-key, error-body-shape, symbolication, global-error-handler, non-fatal-error, crash-context, pixel-density, density-independent-units, asset-scale-variants (plus updated http-cache and crash-reporting). Snapshot keys added: sql_absence, cache_usage, api_design_usage, crash_reporting_setup, density_usage. Baseline 13: see below.
Baseline 13 at the gate: HEAD ea4c12c, branch features/batch-1; only user work outside docs/ (see git status in the report). Nothing outside _study/native-academy/ was written by me except PROJECT_CONTEXT.md.

## Responsive lessons gate (2026-11-13): C12 and D12
Done: android/responsive-adaptive-android (C12) and ios/responsive-adaptive-ios (D12), written one fork at a time, both flipped to done. Curriculum: 208 lessons. Full `npm run check`: astro check, build, 9 content checks, Playwright 531 passed, 96 skipped (screenshots), 0 failed. Six raster figures live in src/assets/lessons/. Android lab ran on one physical phone (compact) and the emulator (medium, expanded); iOS lab ran on iPhone 17, 17 Pro Max, iPad Pro 11 and iPad mini simulators (iPad landscape, Slide Over and Split View not run; no iPhone SE simulator exists). Concepts: 6 Android rows plus 4 iOS rows in ui.yaml (view-that-fits, safe-area, auto-layout-priorities, navigation-split-view), 4 shared rows completed. Snapshot keys: size_handling_usage, safe_area_usage. Research: research/part-c-responsive-adaptive-android.md, research/part-d-responsive-adaptive-ios.md.
Baseline 14 at the gate: HEAD 85bc75e; outside _study/ only the user's untracked docs/* files and test/features/home/occasions/occasion_perf_test.dart. Nothing outside _study/native-academy/ was written by me except PROJECT_CONTEXT.md. Phone display override verified reset and lab package removed; all simulators shut down.
