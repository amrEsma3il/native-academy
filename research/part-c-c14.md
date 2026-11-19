# Part C, C14 `android/compose-side-effects` (2026-11-18)

Repo reads were read-only at HEAD `bd0bed1` on `feature/smart-khatmas` (grep counts, commands in the snapshot key `side_effect_cleanup_usage`). Nothing was written outside `_study/native-academy/` and the scratchpad; no Flutter or Gradle command ran in the repo.

## Pages opened (cited only these)

| URL | Result |
|---|---|
| developer.android.com/develop/ui/compose/side-effects | 200; effect definition, LaunchedEffect, rememberCoroutineScope, rememberUpdatedState, DisposableEffect (onDispose last, IDE build-time error), SideEffect, produceState (conflation, awaitDispose), derivedStateOf, snapshotFlow, restarting effects, constants as keys |
| .../compose/lifecycle | 200 (key(), also read for C9/C10) |
| .../compose/state | 200 |
| .../reference/kotlin/androidx/lifecycle/compose/package-summary | 200; names LifecycleEventEffect, LifecycleResumeEffect, LifecycleStartEffect, collectAsStateWithLifecycle (names only; behaviour not read) |
| .../reference/kotlin/androidx/compose/runtime/package-summary | 200; names DisposableEffect, LaunchedEffect, SideEffect, produceState, rememberUpdatedState, snapshotFlow |
| api.flutter.dev/flutter/widgets/State/initState.html, didUpdateWidget.html, dispose.html, mounted.html; WidgetsBinding/addPostFrameCallback.html | 200 |
| api.flutter.dev/flutter/async/StreamSubscription-class.html | 404, not cited |
| developer.apple.com swiftui/view/task(id:...), task(name:...), onDisappear(perform:), onChange(of:initial:_:) | fetched as DocC JSON (D-009); cited by the human URL; availability iOS 15.0, 15.0, 13.0, 17.0; task(id:) text: cancels and restarts when the value changes, can cancel after the view disappears |
| pub.dev/packages/flutter_bloc | 200 (BlocListener named) |

## Real (run or built)

Lab project (scratchpad `c14lab`, copied from C13's `c13lab`): AGP 8.13.2, Kotlin 2.3.20 with the Compose plugin 2.3.20, Gradle 8.14.6, compileSdk 36, minSdk 24, BOM 2025.12.01 (runtime 1.10.0), `activity-compose` 1.12.0. One `MainActivity` picks an experiment from an intent extra (`--es exp key|dispose|stale|body|scope|produce`, `--ez leak true`). Built twice (the second build only added the before/after observer counts); both BUILD SUCCESSFUL offline from the scratch Gradle home. Emulator `Medium_Phone_API_37.0` (Android 17), headless, `-read-only -no-snapshot -gpu swiftshader_indirect`, every adb command with `-s emulator-5554`; logcat filtered to the tag `EffLab`.

- key: NEXT, NEXT, TOGGLE hide, TOGGLE show: `effect(id)` ended and restarted at each id, `effect(Unit)` kept `captured id=1` until the child left (log in the lesson). Dark mode on and off recreated the Activity: new `onCreate` logged BEFORE the old effects' `end` lines, then fresh starts.
- dispose (leak=false): observers 7 on add; before=8 after=7 at each dispose; Home delivered ON_PAUSE and ON_STOP to the live observer #3 only. Recreation: `onDispose #1 ... before=7 after=6`, `onDestroy changing=true`, new `onCreate saved=true`, observer#2 added (7).
- dispose (leak=true): counts 7, 9, 10; dispose before=after (8, 9); Home delivered ON_PAUSE and ON_STOP to #1, #2 and #3. A first leak run was interleaved with a still-running earlier script (duplicate markers) and was repeated alone; the quoted log is the clean repeat.
- stale: control run without taps all `n=0`; with BUMP taps all three effects logged `n=2` (a by-delegate lambda reads the State when it runs) and the keyed effect did not restart (`#1` only). Three tap commands gave n=2: one tap probably lost, screen text not read.
- body: four compositions, four launches from the body, no Compose error or warning; SideEffect printed right after each body line, the launched coroutine a moment later.
- scope: SAVE then wait: `save started`, `save finished` 3.0 s later. SAVE and TOGGLE sent from one `adb shell` command: `save cancelled: rememberCoroutineScope left the composition`.
- produce: ticks every ~0.5 s; `snapshotFlow bucket=0` at start and `bucket=1 (n=10)` on the second BUMP5; no emission at n=5 or n=15; `producer ended at value=16` when the branch left.
- Flutter twin: scratch project `flutter create --empty --platforms=android c14flutter`, Flutter 3.44.9: `flutter analyze` No issues; widget tests print the logs quoted in the lesson (key restarts, `hasListener` true/false after removal with and without `cancel()`, stale vs latest callback with a variable (n=2 both) and a copied value (copy=0 vs copy=2), build vs postFrame order). A name clash with Flutter's own `Listener` was fixed by renaming to `SubListener`.
- Swift: `EffLab.swift` (KeyChild with `.task(id:)`, ObserverChild with onAppear/onDisappear): `swiftc -typecheck -parse-as-library -target arm64-apple-ios17.0-simulator` with `-swift-version 5` and `6`, Swift 6.2.4: exit 0, no output. Not run.
- Repo facts (read-only grep, HEAD bd0bed1): initState 22 lines in 19 files; didUpdateWidget 5 in 5; dispose 33 in 29; StreamSubscription 30 in 20; .cancel() 65 in 30; addObserver 5 in 4 and removeObserver 5 in 4; addPostFrameCallback 15 in 10; Timer.periodic 6 in 5; BlocListener 34 in 18; BlocConsumer 6 in 6; listenWhen 30 in 19; effectRevision 86 in 31; mounted checks 35 lines; `Lifecycle` appears twice under android/app/src, both in the generated plugin registrant.

## Docs-only or unverified (labelled in the lesson text and with a verify badge)

- `onDispose` must be the last statement (IDE build-time error): docs, not tried.
- The lifecycle helper effects and `collectAsStateWithLifecycle`: names only, not compiled or run.
- `SideEffect`'s guarantee about abandoned compositions; `produceState` conflation and `awaitDispose`; swallowing a `CancellationException`.
- `rememberUpdatedState` with a lambda that captured a COPIED value (`val copy = n`) in Compose: not run (see below); only the Dart twin shows the two worlds.
- A one-shot event replayed after recreation (step 8): reading, not a run.
- Why the registry count read 8 rather than 7 at the first hide (some other observer was added; not investigated); the absolute counts include six observers registered by other code.
- SwiftUI behaviour (type-checked only).
- Behaviour on Compose, Kotlin or Flutter versions other than those in `appliesTo`.

## Failures and surprises

- Disk space: free space on the system volume fell from about 3 GB to 400 MB during the lab (Gradle builds, emulator overlay files, other apps), the emulator refused to start ("not enough disk space") and a booted one wedged (logcat hung). Recovered by deleting my own scratch data: stale `emulator-*.qcow2` overlays in the Android temp folder left by killed emulators, the earlier labs' build folders, Flutter scratch projects, the C5 scratch Gradle home and, last, the C9 scratch Gradle home (`c9-guh`, about 950 MB). Consequence for later lessons: a Compose lab that needs a Gradle rebuild must re-download its dependencies (the C9 build was online), so no rebuild of the C14 lab was possible; the final APK is kept in the scratchpad as `c14-efflab.apk`.
- The first dispose run printed `before=7 after=7`-style counts only after the second build added before/after; the first build logged only the count after removal (7 on add, 7 after remove), which looked as if removal did nothing; the second build showed the extra observer.
- Taps on the slow emulator took up to 10 s to show; timing-sensitive steps used one `adb shell` command that sends both taps.
- A bare tap sent before the first composition was ignored once (screen still starting); redone after a wait.

## Cleanup (confirmed)

- Lab package `dev.example.efflab` uninstalled (`pm list packages dev.example.efflab`: 0 lines).
- Emulator settings: night mode `no` (before and after), `font_scale` 1.0 (never changed), `hide_error_dialogs` was `null`, set to 1 for the lab and deleted (reads null). No display size or density override.
- `adb emu kill`; afterwards `pgrep -f qemu-system` returns nothing and no device is listed; stale overlay files in the Android temp folder removed.
- `gradle --stop` with the scratch Gradle home: daemon stopped; the scratch Gradle home itself was deleted.
- No physical phone was attached; every command used `-s emulator-5554`. No serial or IP is recorded.
- Repo status at the end: HEAD `bd0bed1`, empty `git status --porcelain`.
