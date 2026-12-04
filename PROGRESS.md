# Progress

Last updated: 2026-12-03. State: **A4 `fundamentals/anr-and-watchdog` deepened at the owner's request (entry below), not committed.** Part C C1 to C23 approved; C24 onward and Part D not started.

## A4 deepening (ANR and the watchdog), 2026-12-03

- Owner asked for hands-on DevTools walkthroughs per platform, a beginner explanation of input-event vs BroadcastReceiver/Service timers, an example per case, and recent videos. Rewritten en+ar, timeMinutes 30 to 60 (curriculum.yaml too), verified_on 2026-12-03, DECISIONS D-048, research/part-a-a4-deepening.md.
- Real on the API 37 emulator: input ANR at 5015 ms (dialog, ApplicationExitInfo reason 6), foreground-flag broadcast ANR at 10.0 s, background broadcast at 60.0 s (silent, dialog with "Show all ANRs"), foreground service ANR at 20037 ms, StrictMode disk violations, ANR stack via `dumpsys dropbox`. Docs-only (verify badge): JobService, ContentProvider, 200 s background service, all Flutter and iOS tool walkthroughs. `startForeground()` did not ANR at 5 s on the emulator (crash with ForegroundServiceDidNotStartInTimeException instead); shown with a verify badge.
- Videos (each opened; titles and channels re-checked by oEmbed, Apple pages 200): Android Developers 2026-05-23, nextapp devCon 2026-11-05, Flutter 2026-03-25, Asyncapp 2026-11-29, Mikhail Zotyev 2026-11-20, WWDC26 268, WWDC23 10248, WWDC22 10082. No official 2026 Google video about ANRs was found.
- Side fix: concept `http-cache` pointed to `lib/features/7adis/data/service/dio.dart`, which the owner deleted in PR #87 (`0971cce4`); now `lib/core/network/dio_client.dart` (no cache interceptor, so the note still holds). Lesson A3 `how-a-phone-runs-your-app` still names the deleted file (not changed; follow-up).
- Full `npm run check`: astro check 0 errors, build, 9 content checks, Playwright 728 passed, 96 skipped, 1 failed: the `search en probe: "TTID"` test timed out clicking the search button while the machine load average was about 170; `tests/search.spec.ts` then passed 21 of 21 twice. App repo at `9844ad4f` on `v3`, status empty; nothing written outside `_study/native-academy/`.
- Open: `rendering-pipeline` and `concepts/ui.yaml` still cite the redirecting `vitals/render` URL; Android Studio's system-trace task name is unconfirmed (its doc page 404s).

## Part C batch 6 gate (C22 and C23), 2026-11-19: approved 2026-11-19

| Lesson | Slug | Real (run or built) | Docs-only (verify badge) |
|---|---|---|---|
| C22 | `android/networking-retrofit-okhttp` | local mock server at the emulator host alias: cleartext policy, interceptor order, four timeouts, cache with ETag/304, connection reuse, dispatcher limits, Retrofit suspend/`Response`/`HttpException`/error body, cancellation, Authenticator (1 refresh vs 3, 21-follow-up limit), retry with `Retry-After`, log redaction, 6 MockWebServer tests, Dart/Dio twin, Swift macOS twin | TLS and pinning, HTTP/2, WebSockets, `@Streaming`, non-Gson converters, R8 rules, `BODY` logging, Android below 17 |
| C23 | `android/networking-ktor-serialization` | 11 lab scenario groups (Ktor 3.6.1, serialization-json 1.12.0): 13-input decode table in Kotlin/Dart/Swift, polymorphism and custom serializers, Ktor refuses valid JSON labelled `text/plain` while Retrofit accepts, CIO ignores the cleartext rule while the OkHttp engine honors it, plugin order (retry before timeout = 3 requests vs 1), single-flight bearer refresh, retried POST, shared `OkHttpClient`, 9 MockEngine tests, Dart and Swift twins | Kotlin Multiplatform/Darwin engine, TLS, HTTP/2, WebSockets, `ConnectTimeoutException`, R8 rules, other engines, `LogLevel.ALL`, large downloads, newer releases |

- Concepts: C22 8 new in `data.yaml` (and patched stale `http-client` note); C23 concepts in `data.yaml`. Snapshot keys: `network_client_usage`, `json_models_usage` (HEAD `53fe292` on `v3`). The older key `network_setup` (read at `c98f438`) disagrees with `network_client_usage` on cleartext facts; left unchanged, the lesson cites only the new one.
- Toolchain: Retrofit 3.0.0, OkHttp 5.5.1 (needs compileSdk 37 / AGP 9.1+, same as C20 and C21), Ktor 3.6.1, kotlinx-serialization-json 1.12.0, converter 3.0.0.
- Follow-up after the gate: the search flake was fixed (D-046, polling assertion), and the Arabic of C16 and C18 to C23 got a phrasing review (about 43 minimal language edits, no facts, code or structure changed; headings across lessons still vary slightly, e.g. quiz and run-it titles). Final full check: 729 passed, 96 skipped, 0 failed. First gate run was: astro check 0 errors, build, 9 content checks, Playwright 728 passed, 96 skipped, 1 failed. The failure was `search en: "first frame"` (the startup lesson was not among the results read). It is the load-dependent search flake class of D-043: the same file passed 21/21 on four reruns (once with `--workers=1`, three with default workers). I did not change a test or content for it; the full-run value is therefore not a clean 0 failed.
- Git: Baseline 21 (start of batch 6) = HEAD `53fe292` on `v3`; at the gate HEAD is unchanged. The status lists only the owner's own uncommitted Flutter work (header, sibha, memorial, prayers stepper, tests, `test/flutter_test_config.dart`, `test/zz_font_audit_extra_test.dart` and others), which grew during the batch and which the owner already said is theirs. Nothing outside `_study/native-academy/` was written by this work; no Flutter or Gradle command ran in the repo.
- Devices: no emulator or qemu process, no adb device, mock servers stopped, lab packages uninstalled, no device setting changed. Disk 12 GB free.
- Open: Arabic files of C22 and C23 were written in one pass (native-speaker read advisable). Emulator timings show ordering, not benchmarks. The Android-tab "combined client" sketches are condensed; their parts ran separately. No Dio equivalent of OkHttp `Authenticator` was found (stated as "I did not find"). Fact-check subagent and screenshots project still pending for after all 46 Part C lessons.

## Part C batch 5 gate (C18 to C21), 2026-11-19: approved 2026-11-19

| Lesson | Slug | Real (run or built) | Docs-only (verify badge) |
|---|---|---|---|
| C18 | `android/viewmodel-stateflow` | ViewModel across dark-mode switch and `am kill`, `viewModelScope` cancel/`onCleared`, `collectAsStateWithLifecycle` vs `collectAsState` with `WhileSubscribed(5000)`, four one-time-event carriers, JVM StateFlow runs, Dart Cubit twin | Channel event-loss warning, factory/`SavedStateHandle` details, ViewModel best-practice rules |
| C19 | `android/coroutines-on-android` | `Main.immediate` vs `Main`, IO vs Default threads, main-thread freeze and a real ANR, cooperative cancellation, exception propagation, cold Flow, `repeatOnLifecycle`, `callbackFlow` leak, Dart and Swift twins | `GlobalScope`/dispatcher injection, `shareIn`/`buffer`/`conflate`, deprecated lifecycle APIs, Service/WorkManager scopes |
| C20 | `android/navigation-compose` | back stack, typed vs string routes, three bottom-tab modes, nested graphs and ViewModel scope, process death, results, deep links (cold, warm, singleTop), predictive-back sample; library needs compileSdk 37 / AGP 9.1+ (lab rebuilt on AGP 9.2.1) | Navigation 3, App Links, `TaskStackBuilder`, predictive-back defaults per Android version |
| C21 | `android/dependency-injection` | manual container survives recreation, Hilt scope table and build-time `MissingBinding`, Koin runtime `NoDefinitionFoundException`, `verify()`, Koin Compiler Plugin build error, Dart and Swift twins | `@TestInstallIn`/`@UninstallModules`, injectable, KSP vs kapt speed claims |

- Concepts: C18 `viewmodel-lifetime`, `view-model-scope`, `saved-state-handle`, `sharing-policy`, `event-as-state` (+ patched `screen-state-holder`, `observe-state-in-ui`); C19 `coroutine-scope-job`, `dispatcher-main-safety`, `coroutine-cancellation`, `coroutine-exception-propagation`, `lifecycle-aware-collection`, `callback-flow`; C20 navigation concepts (see research/part-c-c20.md); C21 8 new entries plus updated `dependency-injection`.
- Snapshot keys: `viewmodel_state_usage`, `coroutines_async_usage`, `navigation_usage`, `di_usage` (all read at HEAD `53fe292` on `v3`).
- Toolchains: C18/C19 AGP 8.13.2 / compileSdk 36; C20 AGP 9.2.1 with navigation 2.10.2; C21 Gradle 9.7.1, AGP 9.2.1, compileSdk 37, Hilt 2.60.1, Koin 4.2.2 (all at least 14 days old).
- Full `npm run check`: astro check 0 errors, build, 9 content checks, Playwright 711 passed, 96 skipped, 0 failed (second run). The first run had 1 failure, `/ar/compare/` at 320 px (325 vs 320). It reproduced alone, so it was real, not a race: the C18 note holds the unbreakable identifier `WhileSubscribed(stopTimeoutMillis)`. Fixed with `overflow-wrap: anywhere` on `.notes, .lesson` in `CompareExplorer.astro` (DECISIONS D-045).
- Git: Baseline 20 (start of batch 5) = HEAD `53fe292` on `v3`, status empty. At the gate HEAD is unchanged, but status now lists the owner's own uncommitted work (`app_header.dart`, `feature_item.dart`, `home_header.dart`, `pubspec.yaml`, `app_header_test.dart`, `home_header_test.dart`, untracked `text_scale_for_width.dart` and its test, earlier `test/zz_audit/`). The owner confirmed in chat that these edits are theirs. Nothing outside `_study/native-academy/` was written by this work, and no Flutter or Gradle command ran in the repo.
- Devices: no emulator or qemu process, no adb device, lab packages uninstalled, settings restored (night mode, font scale, display size, `hide_error_dialogs`). Disk 12 GB free. Stale emulator overlay files remain in the system temp folder.
- Open: the Arabic files of C18 to C21 were each written in one pass, so a native-speaker read would help. C20 lab used AGP 9.2.1 while the app's `android/` uses AGP 8.13.2. Cold-build timings in C21 were taken under heavy load; only warm numbers are clean. C19 notes the `main-thread` concept cites an ANR URL that redirects (not changed). No D-entry for C21 toolchain choices beyond the research log.

## Part C batch 4 gate (C14 to C17), 2026-11-18: approved 2026-11-18 (batch 5 not started)

| Lesson | Slug | Status |
|---|---|---|
| C14 | compose-side-effects | done (en + ar); real: effect keys restart and cancel, `onDispose` on removal and on recreation, observer leak without `removeObserver` (7, 9, 10), body work launching on every composition, `rememberCoroutineScope` cancel, `produceState`, `snapshotFlow`; the "stale lambda" case did NOT reproduce with a `by` delegate (the lesson says so; copied-value Compose case docs-only, Dart twin shows it) |
| C15 | compose-material3-theming | done; real: default and dynamic color role values on API 37, partial `lightColorScheme`, type and shape scales, `CompositionLocal` behaviours and the `No Brand provided` crash, three screenshots, Flutter and SwiftUI twins; Theme Builder, animated scheme changes, `dynamic_color` package, the 108-token port labelled docs-only |
| C16 | compose-animation | done; real: spec curves from the library's own evaluation (emulator frame timestamps were unreliable and the lesson says so), phase-read recomposition counts, spring vs tween interruption, exit disposal order, `updateTransition`, animator duration scale 0 / 0.5 / 1 / 3; default spring, Compose reduce-motion, `animateContentSize`/`animateItem`, Compose animation tests labelled docs-only |
| C17 | resources-locales-rtl | done; real: ar-EG vs ar-AE lookup, `b+ar+SA`, Arabic plural categories at 0, 1, 2, 3, 11, 100, 103, 111, per-app locale recreation, digits by locale, `supportsRtl` true/false, `-ldrtl` precedence, `values-night`, three screenshots; fonts (`res/font`, downloadable), `generateLocaleConfig`, AppCompat and Compose resource functions, `BidiFormatter` labelled docs-only |

Method: one fork per lesson, one at a time (D-040); all labs on the headless `Medium_Phone_API_37.0` emulator with `-s emulator-5554`; no physical phone attached. Concepts added: `updated-state-capture`, `event-coroutine-scope`, `produce-state`, `post-composition-effect` (C14); `color-roles`, `type-scale`, `shape-scale`, `composition-local`, `dynamic-color` (C15); `explicit-animation`, `animation-spec`, `enter-exit-animation`, `shared-clock-transition`, `infinite-animation`, `animation-interruption`, `deferred-state-read`, `animation-duration-scale` (C16); `resource-resolution`, `per-app-locale`, `numbering-system`, `font-resource`, `auto-mirrored-drawable` (C17); several existing ids re-verified or rewritten. Snapshot keys added: `side_effect_cleanup_usage`, `theme_setup`, `animation_usage`, `locale_resources_usage`. Research: research/part-c-c14.md to part-c-c17.md.

Gate: `npm run check` passed first time: astro check 0 errors, build, 9 content checks, Playwright 675 passed, 96 skipped (screenshots), 0 failed. No bidi characters in src/content; the phone serial is in no file.

Git: Baseline 19 (session start of batch 4) = HEAD `bd0bed1` on `feature/smart-khatmas`, `git status --porcelain` empty. At the gate: HEAD `53fe292` ("Merge pull request #83 from <owner>/v2") on `v3`, status empty. HEAD moved through your own merges (PR #82 and #83); `git diff --name-only bd0bed1 53fe292` is empty, so no file changed and every repo fact recorded at `bd0bed1` still holds. Nothing outside `_study/native-academy/` was written by this work, and no Flutter or Gradle command ran in the repo.

Disk: the system volume dropped to 2.1 GB free during C14 and C15 (the forks deleted only their own scratch data, including the C5 and C9 scratch Gradle homes, so Compose labs re-downloaded about 950 MB each time) and you freed space (15 GB); 13 GB free now. A 4.5 GB stale emulator overlay (`emulator-x9RNCN.qcow2`) and four small ones from this session's labs, left in `<tmp>/android-user` with no emulator running, were deleted by me at the gate; the crash-report folder there is not mine and stays.

Devices: no physical device attached; no qemu process; `~/.android/avd` holds only `Medium_Phone`; each fork uninstalled its lab package and restored night mode, locale and `hide_error_dialogs`, read back. No lab Gradle daemon remains (builds used `--no-daemon`).

Notes: C16's Arabic file was written in one pass and would benefit from a native-speaker read of its phrasing (C16 report); C17 patched five existing concept rows to point at the lesson. The Arabic `appliesTo` block in C17 uses the English strings to satisfy the parity check.

## Part C batch 3 gate (C9, C10, C11, C13), 2026-11-17: approved 2026-11-18

| Lesson | Slug | Status |
|---|---|---|
| C9 | compose-mental-model | done (en + ar); real: Compose lab (AGP 8.13.2, Kotlin 2.3.20, BOM 2025.12.01) on the headless emulator, `javap` of compiled composables, compiler report, logcat of composition, `dumpsys` view hierarchy (ComposeView > AndroidComposeView), Flutter and Swift twins; slot-table layout and `Composer` internals labelled docs-only |
| C10 | compose-state-recomposition | done; real: skipping and read scope, mutated vs new list, stability and strong skipping on/off, `derivedStateOf`, keys, `remember` vs `rememberSaveable` across dark-mode recreation, five Flutter widget tests; one unexplained skip (`listOf("a")`) stated as such |
| C11 | compose-modifiers-layouts | done; real: measured sizes for modifier order, tap areas, `weight`, intrinsics, custom `Layout` and its double-measure exception, RTL positions (forced direction = real Arabic locale), seven Flutter widget tests, three emulator screenshots; one unexplained probe value labelled |
| C13 | compose-lists-pagers | done; real: 1000-item lazy vs eager composition counts, keys, nested-scroll crash text, list-state restoration, `derivedStateOf`, sticky header, pager and RTL, Flutter twin tests, one screenshot; `contentType` benefit, lazy grid run, Mushaf sketch, Paging 3 labelled docs-only |

Method: one fork per lesson, one at a time (D-040); the physical phone was not attached, all labs on the headless `Medium_Phone_API_37.0` emulator with `-s emulator-5554`. Concepts added: `composition`, `compose-compiler-plugin`, `compose-view-interop` (C9); `recomposition`, `compose-stability`, `derived-state` (C10); `layout-constraints`, `flex-weight`, `custom-layout`, `intrinsic-size` (C11); `list-item-key`, `list-scroll-state`, `sticky-header`, `nested-scroll-constraints` (C13), with `lazy-list`, `pager`, `local-ui-state`, `state-hoisting`, `linear-layout`, `overlay-layout`, `styling-chain` re-verified. Snapshot keys added: `widget_tree_usage`, `state_management_usage`, `layout_widget_usage`, `list_and_pager_usage`. Research: research/part-c-c9.md to part-c-c13.md (no part-c-c12 file; C12 has its own).

Gate: `npm run check` passed first time: astro check 0 errors, build, 9 content checks, Playwright 639 passed, 96 skipped (screenshots), 0 failed (the D-044 fix held). Housekeeping: the phone's serial, left in PROGRESS.md and DECISIONS.md by Part B, was removed (replaced by "the attached phone"); no file under the site folder contains it now; 15 stray RLM marks typed into the C11 Arabic file were caught by the bidi check and removed; no bidi characters remain in src/content.

Git: Baseline 18 (session start of batch 3) = HEAD `bd0bed1` on `feature/smart-khatmas`, one untracked file outside `_study/`: `docs/google_play_full_screen_intent_ar.html`. At the gate: identical (same HEAD, same single untracked file). Nothing outside `_study/native-academy/` was written by this work; I ran no Flutter or Gradle command in the repo (the Flutter twins ran in scratch projects).

Devices: no physical device attached; no emulator or qemu process; `~/.android/avd` holds only `Medium_Phone`; each fork uninstalled its lab package and restored night mode, font scale and `hide_error_dialogs` on the emulator (read back). Lab Gradle daemons stopped.

Notes for later batches: the AVD name is `Medium_Phone_API_37.0`; the first Compose build takes ~8 min; a freshly booted emulator can render black windows until restarted (C13).

## Part C batch 2 gate (C5 to C8), 2026-11-16: approved 2026-11-16

| Lesson | Slug | Status |
|---|---|---|
| C5 | project-anatomy | done (en + ar); real: scratch AGP 8.13.2 app built offline, APK listing, aapt2 dumps, R.txt, merged manifest, `src/debug` override, three real build errors (incl. invalid `values-night-ar` directory); Flutter APK contents, flavor merge priority, `gradlew` run labelled docs-only |
| C6 | manifest | done; real: app plus library module, merged manifests debug/release, merger report, `tools:node`, `tools:replace`, provoked merge conflict, missing-`exported` error, placeholder error; Swift Info.plist reader compiled; Studio's Merged Manifest tab, plugin reasons, `<queries>` device effect and an Apple page (404) labelled |
| C7 | app-components-intents | done; real: lab APK with four component types built, aapt2 xmltree/badging, undeclared activity still builds, filter-matching model run with kotlinc (labelled a model, no device resolved an intent); two cited doc pages 404 and not cited |
| C8 | activity-lifecycle | done; real: lifecycle logcat on the headless `Medium_Phone_API_37.0` emulator (cold start, home, back, dark mode and font scale recreation, `configChanges`, `am kill` with saved state); the physical phone refused the install (`INSTALL_FAILED_USER_RESTRICTED`), so it was not used and nothing on it was changed |

Method: one fork per lesson, one at a time (D-040). Concepts added: `gradle-module`, `source-set`, `resource-qualifiers` (C5); `app-manifest`, `manifest-merge`, `exported-component`, `package-visibility` (C6); `app-component`, `intent`, `intent-filter`, `pending-intent` (C7); `activity-lifecycle`, `configuration-change`, `saved-instance-state`, `launch-mode` (C8). Snapshot keys added: `android_project_layout`, `manifest_setup`, `components_intents_usage`, `activity_lifecycle_usage`. Research: research/part-c-c5.md to part-c-c8.md. Note: `exported-component` and `package-visibility` are `area: platform` but sit in build.yaml (data check passes).

Gate: `npm run check`: astro check 0 errors, build, 9 content checks pass; Playwright 602 passed, 96 skipped (screenshots), 1 failed: "no horizontal page scroll at 320px" on `en/fundamentals/api-design-auth-pagination` (received 1001 against 320) under a load average of 130 to 140. Same page and same value as the batch 1 gate: re-run alone 3 of 3 passed. Not touched by this batch; treated as the D-043 load-flake family, but it recurred on the same page twice, so it is a candidate for a real fix (a render race on that page, probably the Mermaid figure), not yet investigated. Tests not weakened.

Git at this gate (Baseline 17 = HEAD `6f70ea9` on `feature/smart-khatmas`, 18 status lines of your khatma work): HEAD is now `4eceb33` ("feat(khatma): add smart khatma plans ...") on `feature/smart-khatmas`; status shows only two modified files, `lib/features/khatma/presentation/widgets/khatma_parts.dart` and `test/features/khatma/khatma_view_test.dart`. The rest of Baseline 17 was committed by you. All of it is your khatma work; I wrote only under `_study/native-academy/` and the scratchpad, ran no Flutter command and no Gradle command in the repo. Honest side notes: `~/.gradle/caches/modules-2` had two files newer than the C5 lab marker, not attributable (your build ran at the same time); the C6 fork wrote one file to `/tmp/x` and deleted it at once.

Device and cleanup: `adb devices` shows the one attached phone (untouched: not rooted, no signing or display override changes; it reported night mode, font scale 1.0 and no override before and after, and no lab package). C8 changed night mode and font scale on the emulator only, restored and checked them, uninstalled the lab package, and killed the emulator: no qemu process remains, `~/.android/avd` holds only `Medium_Phone`. No lab Gradle daemon from this batch remains. The phone's serial and IP are in no file.

320 px failure fixed 2026-11-17 (D-044): it was a test race, not load: the test waited for the first of two Mermaid figures; reproduced on demand (1001 after figure 1 of 2, 320 after both) and the waits now cover all figures. All `site.spec.ts` page-scroll tests for that page pass; the earlier full run's one failure is therefore resolved. Open for you: (1) (resolved, see above). (2) C8 says the physical phone blocks installs from adb (vendor restriction); later lessons that want a real-device run need that setting changed by you, or they use the emulator.

## Part C, first 23 lessons (C1 to C23) – session 2026-11-13 (current)

Scope: C1 to C23 in CONTENT_MAP.md order, C12 included (already written and approved, status `done` confirmed; it counts as lesson 12 of the 23, so 22 lessons are written now). Batches of 4 pairs: batch 1 = C1 to C4, batch 2 = C5 to C8, batch 3 = C9 to C11 + C13, batch 4 = C14 to C17, batch 5 = C18 to C21, batch 6 = C22 and C23. The fact-check subagent and the screenshots project do NOT run in this session (they run once after C46, next session).

**Baseline 15 (session start, `git status --porcelain` plus HEAD):** HEAD `1e92a7b` ("refactor(moshaf_overlay): simplify code formatting and improve readability") on `main`; outside `_study/` only eight untracked docs/ files: backend_api_spec.md, f3_investigation.md, features_plan.md, fixes_plan.md, memorial_drawer_item_reference.html, memorial_popup_design_reference.html, memorial_popup_v2_reference.html, occasion_decorations_reference.html. No modified tracked files. (Versus Baseline 14: HEAD moved 85bc75e to 1e92a7b by the owner's commits, the occasion perf test file is now committed.) Compare every gate with this.

### Batch 1 gate (C1 to C4), 2026-11-13: waiting for approval

| Lesson | Slug | Status |
|---|---|---|
| C1 | history-of-android | done (en + ar); real: API level to Android version table read from the nine installed SDK platforms, `javap` on `Build$VERSION_CODES`, Kotlin `SDK_INT` guard compiled (not run) |
| C2 | studio-sdk-emulator | done; real: `sdkmanager`, `avdmanager`, a scratch AVD booted headless (about 260 s), `adb`, `flutter doctor`, `flutter emulators`; Android Studio's windows are docs-only and labelled |
| C3 | gradle-kotlin-dsl | done; real: Gradle 8.14.6 in the scratchpad, three phases, tasks, dependencies, Groovy twin, configuration and build cache, real errors, an AGP 8.13.2 library build; found the repo has six variants (profile build type), not four |
| C4 | version-catalogs | done; real: catalog migration, `dependencyInsight`, BOM resolution, lockfile, real alias errors, a Dart `pubspec.lock` comparison and a SwiftPM resolve; the Compose BOM itself could not be resolved offline and is stated as docs-only |

Method: one fork per lesson, one at a time (D-040). Concepts added: `api-level`, `androidx` (C1), `android-sdk`, `avd` (C2), `gradle-build-model`, `dependency-configuration` (C3), `version-catalog`, `bom-platform`, `dependency-lockfile` (C4). Snapshot keys added: `android_api_level_usage`, `android_sdk_setup`, `dependency_management_setup`. Research: research/part-c-c1.md to part-c-c4.md.

Gate: first `npm run check` run failed the build: an Arabic `</Hint>` on its own line in C4 broke MDX (the fast checks do not compile MDX); fixed. Second run: astro check, build, 9 content checks passed; Playwright 565 passed, 96 skipped (screenshots), 2 failed, both on pages this session did not touch and both under a load average of 270 to 370: the search test "first frame" and "no horizontal page scroll at 1280px" on `en/fundamentals/api-design-auth-pagination`. Re-run: the search test passed; at 1280 px that page passed, and a different test, 320 px on the same page, failed once (1001 against 320) and then passed 5 of 5 run one at a time at lower load. Classified as load flakes of the D-037 and D-040 family, not reproduced on demand (D-043).

Git at this gate: branch `chore/pre-release-cleanup`, HEAD `2e4953e` ("Merge pull request #78 ..."). Baseline 15 was taken on `main` at HEAD `1e92a7b`. You moved the repo through `v2` (ea4971f) to this branch during the session, so the status is not comparable file by file: it now shows a large cleanup of your own (about 190 staged deletions of android res, assets and lib files, modified pubspec.yaml, pubspec.lock, generated plugin registrants for linux, macos and windows, routing, settings and test files). None of it was written by this work: I wrote only under `_study/native-academy/` and the scratchpad, ran no Flutter command in the repo, and no Gradle command in the repo (an untracked `android/.kotlin/` folder that appeared at 21:25 is not mine). One read-only side effect to be honest about: the C3 fork found `~/Library/Android/sdk/.knownPackages` modified at 21:45; its lab used only read-only access to the SDK and this cannot be attributed (your own build finished at the same time), no SDK package was installed or removed. The C4 SwiftPM lab touched `~/.swiftpm/security` despite a scratch security path (recorded in research/part-c-c4.md).

### Batch 1 re-review (C1 to C4), 2026-11-16: waiting for approval

Owner chose "re-review batch 1 first" (not approve, not rewrite). No lesson text was changed.

**Baseline 16 (session start, 2026-11-16):** HEAD `6f70ea9` ("fix(memorial): drop the Quran section ...") on `feature/smart-khatmas`; `git status --porcelain` was one line, untracked `lib/features/khatma/`. At the gate it shows five modified files (routing, app_initializer, features_grid_view, main.dart) and six untracked ones (khatma notifications, ports, utilities, `lib/features/khatma/`, a Quran cubit): your own khatma feature work, not mine; I wrote only under `_study/native-academy/` and the scratchpad. Versus Baseline 15 (HEAD 1e92a7b on main) and the 2026-11-13 gate state (branch chore/pre-release-cleanup): the repo moved again, the pre-release cleanup is merged.

Re-verification against HEAD 6f70ea9: the repo facts C1 to C4 cite were re-measured (`android_api_level_usage`, `android_sdk_setup`, `dependency_management_setup`). One value drifted and was updated in `repo-snapshot.yaml`: XML files under android/app/src 39 to 21 (no lesson text hard-codes it). Unchanged: 1 Kotlin and 1 Java file, 0 `SDK_INT`/`Build.VERSION`, 3 androidx import lines, `useAndroidX=true`, 10 `Platform.isAndroid` in 6 files, `local.properties` ignored, 8 Gradle dependency lines with the Firebase BoM, no catalog and no lockfile, 50 direct pubspec entries, 228 packages in `pubspec.lock`, no `dependency_overrides`. The branch question from the first gate resolves itself: the snapshot now follows `feature/smart-khatmas` (which contains the rename), and the six `repo:` paths pass the `data` check.

Full `npm run check`: exit 0. astro check 0 errors, build, 9 content checks, Playwright 567 passed, 96 skipped (screenshots), 0 failed (load average stayed under 30, no flakes this time). Re-ran `check-all` after the snapshot edit: 9 of 9 pass.

Toolchain now: kotlinc 2.3.20 on JRE 21.0.12; SDK platforms 31 to 37.0; a physical phone IS attached over wireless adb this session (identifier not recorded; not touched, no display override changed, no lab package installed); no emulator or qemu process; `~/.android/avd` holds only your `Medium_Phone` AVD.

Not re-run: the lesson labs themselves (Gradle, emulator boot, catalog resolution); their recorded outputs and docs-only labels from 2026-11-13 stand. The fact-check subagent and screenshots still wait until after C46.

Branch effect on the lessons: concept rows whose `repo:` paths use the 2026-11-08 rename failed the `data` check while the repo was on `v2` (6 rows) and pass again on the current branch. The rename-dependent snapshot values (`application_id`, `namespace`, `ios_bundle_id`, flavors) still describe the renamed state. Decision for you: which branch the snapshot follows.

Devices: none attached all session; one scratch AVD created by the C2 fork (a first attempt died on an API error and left its emulator running; I killed it and deleted its AVD, the second attempt cleaned up after itself). Now: `adb devices` empty, no qemu or netsimd process, `~/.android/avd` holds only your `Medium_Phone` AVD. Two Gradle daemons not started by this work remain.

Toolchain at session start: no physical device attached (`adb devices` empty); Android SDK at ~/Library/Android/sdk (platforms 31 to 37.0, build-tools 34 to 36, emulator, system-images present, one AVD `Medium_Phone_API_37.0`); kotlinc in ~/tools/kotlinc; `gradle` is not on PATH (labs use a Gradle download inside the scratchpad, as C12 did).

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

**Baseline 1**, retaken 2026-11-07 before Part A with `git status --porcelain` in `~/work/lnastaqim`, HEAD `0518505` on `fixes/batch-1` ("fix(audio): the media notification acts on the current owner only"):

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

Taken 2026-11-03 with `git status --porcelain` in `~/work/lnastaqim`, HEAD `418f026` on `improve/calendar-rework`, after the Flutter 3.44.9 upgrade and before writing Phase 1:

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

Owner answers recorded first: no rooted or jailbroken device or emulator; the attached device is not to be rooted or touched. `mobile-security/dynamic-analysis-concepts` is docs-only on both platforms (D-035).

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

Git: Baseline 6 (retaken at this gate with `git status --porcelain` plus HEAD): HEAD `ecddddb` ("Merge pull request #76 from <owner>/fixes/batch-1") on branch `v2`; the working tree is clean (empty `git status --porcelain`). Versus Baseline 5 (HEAD 98470c9, six modified files and `docs/fixes_plan.md` untracked): HEAD moved through your own commits and merge (including 5c136bb, 2adbf1c) and the previously uncommitted files are now committed or gone. These differences are your work on the app, not mine. Nothing outside `_study/native-academy/` was written by this work (the forks wrote only inside it and the scratchpad); `git status` is empty, so nothing in the repo is modified.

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
cd ~/work/lnastaqim/_study/native-academy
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
cd ~/work/lnastaqim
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
