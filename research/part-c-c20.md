---
verified_on: 2026-11-18
---

# Part C, C20 `android/navigation-compose` (2026-11-18)

Repo reads were read-only at HEAD `53fe292` on `v3` (counts and commands in the snapshot key `navigation_usage`). Nothing was written outside `_study/native-academy/` and the scratchpad; no Flutter or Gradle command ran in the repo.

## Pages opened (cited only these, final URLs)

All of the following were opened on 2026-11-18 and re-checked with `curl -L` at the end: HTTP 200, 0 redirects, so the cited URL is the final URL.

| URL | Facts used |
|---|---|
| developer.android.com/guide/navigation | NavHost / NavGraph / NavController / route; Compose version for all-Compose apps; keep the Fragment version while migrating Views |
| .../guide/navigation/design/type-safety | `@Serializable` object for no arguments, class for arguments, `toRoute()`, `SavedStateHandle.toRoute()`; 2.8.0 |
| .../guide/navigation/design/nested-graphs | `navigation<G>`; destinations outside a nested graph navigate to the graph |
| .../guide/navigation/backstack | `popUpTo`, `inclusive`, `saveState` / `restoreState`, `launchSingleTop`; empty stack and blank screen, call `finish()` |
| .../guide/navigation/design/deep-link | manual `intent-filter` for programmatic graphs, `navDeepLink`, `handleDeepLink`, default `standard` launch mode, `FLAG_ACTIVITY_NEW_TASK` behaviour, explicit links with `TaskStackBuilder`, App Links |
| .../guide/navigation/use-graph/programmatic | results through the previous entry's `SavedStateHandle`, ViewModel scoping to an entry or a graph |
| .../develop/ui/compose/system/predictive-back-setup | Navigation Compose 2.8.0 or newer, default cross-fade, `popEnterTransition` / `popExitTransition` |
| .../guide/navigation/custom-back/predictive-back-gesture | defaults by Android version (docs only) |
| .../topic/libraries/architecture/viewmodel | ViewModel lives until its owner is gone |
| .../develop/ui/compose/components/navigation-bar | `NavigationBar` |
| .../guide/navigation/navigation-3, /basics, /migration-guide | Navigation 3 model (keys list, `NavDisplay`, entry provider); migration steps; docs only |
| .../jetpack/androidx/releases/navigation | 2.10.x notes; compileSdk 37 / AGP note for Compose; `handleDeepLink` ignores unknown links (2.10.0) |
| .../jetpack/androidx/releases/navigation3 | 1.2.0 stable 2026-09-23, 1.2.1 2026-11-04, 1.2.2 2026-11-18, 1.3.0 alpha |
| docs.flutter.dev/ui/navigation, /ui/navigation/deep-linking, /cookbook/navigation/returning-data, /platform-integration/android/predictive-back | named routes vs router packages; deep link behaviour of named routes; results via `pop`; `enableOnBackInvokedCallback` and PopScope. The first fetch of the Flutter hosts failed once (transient TLS, curl 000) and succeeded on retry |
| api.flutter.dev Navigator-class, PopScope-class | API facts |
| pub.dev/packages/go_router | opened only; version seen 18.1.4; no behaviour claimed |
| developer.apple.com swiftui/navigationstack, navigationpath, view/onopenurl(perform:) | fetched as DocC JSON (D-009), cited by the human URL; abstracts as paraphrased in the lesson; NavigationStack iOS 16.0, onOpenURL iOS 14.0 |

Opened but not cited: `developer.android.com/develop/ui/compose/navigation` redirects to `guide/navigation` (cited by the final URL); `training/app-links/deep-links` returned 404; the Compose libraries page, the Navigation 3 state-saving page, the Flutter router and restoration pages.

## Real (run or built)

Lab project (scratchpad `c20lab`, Compose): Gradle 9.7.1 (`--no-daemon`, taken from the user's cache), AGP 9.2.1 with `android.builtInKotlin=false` and `android.newDsl=false`, Kotlin plugin 2.3.20, compileSdk 37, JDK 21, `navigation-compose` 2.10.2 (resolved Compose 1.11.2, lifecycle 2.11.0, activity-compose 1.13.0, kotlinx-serialization-core-jvm 1.7.3). One `MainActivity` (singleTop) plus `StdActivity` (standard) chosen by an intent extra `exp`; every line has elapsed ms. Emulator `Medium_Phone_API_37.0` (Android 17), all adb with `-s emulator-5554`. Logs in the scratchpad `c20logs/`.

- First build FAILED with AGP 8.13.2 / compileSdk 36 at `checkDebugAarMetadata` (navigation-compose 2.10.2 needs compileSdk 37 and AGP 9.1.0+). Rebuilt with AGP 9.2.1 (7 m 46 s).
- stack: every row of the section 3 table; two distinct ViewModels for `Detail > Detail`; `launchSingleTop` with `Detail(8)` showed `id=8` in the composable and 7 in the ViewModel's `SavedStateHandle`; `popBackStack` on the last entry returned false and left `currentDestination = null`; string route errors `IllegalArgumentException`.
- bottom (full / nosave / plain): counters 5, 2, 3 on A, B, C, then A, B, C, A; results in the table of section 5; Back finished the Activity and cleared the saved ViewModels then. A first tab run was polluted by bumps during slow transitions; delays were raised to 2500 ms and the run repeated.
- vm: nested graph `Wizard`, three steps, graph-scoped vs entry-scoped ViewModel; clears came 2 to 4 s late on a loaded emulator.
- args: back stack, route arguments and `rememberSaveable` survived `am kill` (`restored=true`); ViewModel was new.
- result, result2, result3: result stays after reading; `remove(key)` did not reset a live `getStateFlow` collector; `set(key, initial)` did; survived a dark-mode switch and process death.
- dl_*: cold start (valid, optional argument missing, unknown path, wrong argument type), warm with singleTop (no navigation), singleTop plus `handleDeepLink` (true, `Home > Detail`), standard (handled).
- back: 120 ms sampler during a 5 s `input swipe` from x=1: Detail STARTED while the finger was down, then pop and List RESUMED; one mid-swipe screenshot.
- Dart twin (Flutter 3.44.9, `flutter test` in a scratch project, `flutter analyze` clean): `pushNamed` twice, `popUntil`, results with `pop('blue')` / `pop()`, `pushNamedAndRemoveUntil`, `maybePop`, PopScope, PageView with and without keep-alive.
- Swift twin (`swiftc -typecheck`, iOS 17 simulator SDK, Swift 5 and 6 modes, Swift 6.2.4): compiled; not run.
- Repo facts (`git grep`, HEAD 53fe292): see `navigation_usage` in `src/data/repo-snapshot.yaml` (36 `case` branches in `onGenerateRoute`, `Navigator.of(` 27 lines / 16 files, `pushNamed(` 39 / 20, `Navigator.pop(` 51 / 32, no `popUntil`, no go_router, `navigatorKey` 29 / 6, `PopScope` 5 / 5, bottom bar a `PageView` of 5 pages with 4 items, manifest VIEW filter `qr://muslim.lnastaqim`, `MainActivity` singleTop, `enableOnBackInvokedCallback=true`). The repo's own `android/` uses AGP 8.13.2.

## Docs-only or unverified (labelled with a verify badge)

Navigation 3 in every detail; explicit deep links and `TaskStackBuilder`; App Links with a verified domain; the compiler error for a wrong argument type; `popUpTo` with the graph's own id; behaviour below Android 17 and the predictive-back defaults on 13 to 15; a cancelled back swipe; `PredictiveBackHandler`; `rememberViewModelStoreOwner`; dialog destinations and conditional navigation; shared element transitions; `navigation-compose` 2.9.x and older; `hiltViewModel`; the Fragment Navigation component; SwiftUI behaviour (type-checked only); go_router behaviour.

## Failures and surprises

- AGP 8 refusal above (the lesson uses it as a finding). Resolved libraries were newer than the BOM named.
- macOS `sed -i` without a suffix failed silently and a build started with old settings; killed and edits redone with python.
- Emulator "System UI isn't responding" under Gradle load: waited for the build to end, set `hide_error_dialogs=1` for the lab run only.
- Cold `am start` right after `force-stop` lost the first start: sleeps added.
- Predictive-back first attempt had no samples (sampler too short): rebuilt with 500 samples every 120 ms.
- Several observations are not in the docs (launchSingleTop stale `SavedStateHandle` argument, `remove` vs `getStateFlow`, the Activity recreated by a deep link) and are labelled as lab observations.
- The Arabic file was written natively in one pass; a native-speaker read is advisable.

## Cleanup (confirmed)

- Lab packages uninstalled (`pm list packages` empty for them).
- `hide_error_dialogs` deleted; night mode restored to its value before; no display size or density override.
- Emulator shut down; no `qemu` process and no device listed. No physical phone was attached; no serial or IP is recorded in any file.
- Build directories and scratch Gradle data in the scratchpad deleted.
- Repo status: HEAD `53fe292`; the only modified paths were the three that were already modified at the start (see `git status --porcelain` in the report).
