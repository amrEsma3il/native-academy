# Part C, C10 `android/compose-state-recomposition` (2026-11-17)

Repo reads were read-only at HEAD `bd0bed1` on `feature/smart-khatmas` (grep counts, commands in the snapshot key `state_management_usage`; script kept in the scratchpad). Nothing was written outside `_study/native-academy/` and the scratchpad; no Flutter or Gradle command ran in the repo.

## Pages opened (cited only these)

| URL | Result |
|---|---|
| developer.android.com/develop/ui/compose/state | 200; remember, mutableStateOf (three declarations), rememberSaveable, the ArrayList caution, "unidirectional data flow" |
| .../compose/state-hoisting | 200; "lowest common ancestor", ViewModel as an ancestor outside the Composition |
| .../compose/state-saving | 200; rememberSaveable, Bundle, process death |
| .../compose/lifecycle | 200 (also read for C9) |
| .../compose/performance/stability | 200; stable/unstable, collections unstable and compared with === under strong skipping |
| .../compose/performance/stability/strongskipping | 200; default from Kotlin 2.0.20, === versus equals(), lambda memoization |
| .../compose/performance/stability/diagnose | 200; compiler reports |
| .../compose/performance/bestpractices | 200; derivedStateOf, computedStateOf (Compose runtime 1.13+), "Defer reads as long as possible" |
| .../compose/side-effects | 200; snapshotFlow |
| .../reference/kotlin/androidx/compose/runtime/package-summary | 200; derivedStateOf signature listed |
| api.flutter.dev: State/setState, widgets/ValueListenableBuilder-class, widgets/RestorationMixin-mixin, widgets/RestorableInt-class, foundation/Key-class | 200 |
| api.flutter.dev/flutter/foundation/ValueNotifier-class.html and widgets/BuildContext/select.html | 404, not cited |
| Apple swiftui/state, swiftui/binding, swiftui/scenestorage | fetched as DocC JSON (D-009); cited by the human URL; availability iOS 13.0, 13.0, 14.0 |

## Real (run or built)

Lab project (scratchpad `c10lab`, copied from C9's `c9lab`): AGP 8.13.2, Kotlin 2.3.20 with `org.jetbrains.kotlin.plugin.compose` 2.3.20, Gradle 8.14.6 (offline, the C9 scratch `GRADLE_USER_HOME`), compileSdk 36, minSdk 24, BOM 2025.12.01 (runtime 1.10.0), `activity-compose` 1.12.0. One `MainActivity` picks an experiment from an intent extra (`--es exp skip|read|list|stable|derived|saved|key`). Builds: `assembleDebug` 2 m 42 s (first), 5 m 12 s (second, with `TakesListCopy`), 2 m 37 s (`-PnoStrong`); `compileDebugKotlin` 59 s for the hoisting snippet. All BUILD SUCCESSFUL.

- Emulator `Medium_Phone_API_37.0` (Android 17), headless, `-read-only -no-snapshot -gpu swiftshader_indirect`, every adb command with `-s emulator-5554`. Logcat filtered to the tag `StateLab`; taps found with `uiautomator dump` and `input tap`; screen text read with `uiautomator dump`.
  - skip: cold start `SkipLab body / Reader A value=0 / Reader B value=0`; taps A+, A+, B+ gave `SkipLab body + Reader A` twice then `SkipLab body + Reader B`; the untouched reader never logged (skipping).
  - read: HIGH+ ran `ReadLab body` and `HighReader`; LOW+ twice ran only `LowReader`; `Static` ran once.
  - list: two MUTATE taps produced no log and the screen stayed `bad size=0`; REPLACE logged `ListLab body` and `ShowList bad size=3`; SNAP+ logged only `ShowList snap size=1`.
  - stable (strong skipping default): after TICK `StabLab body`, `TakesUnstable`, `TakesListCopy`; skipped: `TakesInt`, `TakesStable`, `TakesListNew`, `TakesListKept`. Second APK (`-PnoStrong`, `ComposeFeatureFlag.StrongSkipping.disabled()`): after TICK `StabLab body`, `TakesUnstable`, `TakesListNew`, `TakesListCopy`, `TakesListKept` (all unstable parameters ran; `TakesInt` and `TakesStable` still skipped). The compiler reports (`app_debug-composables.txt`) differ exactly in the missing `skippable` word for those five functions (diff kept in the scratchpad).
  - derived: `BadgeDirect` ran on all four taps; `BadgeDerived` at start and at tap 3; `snapshotFlow n=...` logged at start and on every tap.
  - key: after DROP unkeyed rows logged `item=2 rememberedFor=1`, `item=3 rememberedFor=2`; keyed rows did not log and the screen read `key two (remembered for 2)`.
  - saved: three BOTH+ taps `plain=3 saved=3`; `cmd uimode night yes` recreated the Activity (`onCreate ... saved=true`), `plain=0 saved=3`; night no recreated it again with the same result.
- `javap -c` on `ExperimentsKt` (StabLab): `CollectionsKt.listOf` is invoked on every run with the constant "a", and no `remember` surrounds it. Yet `TakesListNew` was skipped: the cause is NOT established (the lesson says so; guess: the compiler treats the call as static).
- Compose compiler report (strong skipping on): `StableBox` and `Item` are `stable class`, `MutableBox` is `unstable class`, `List<String>` parameters are `unstable`, every composable `restartable skippable`.
- Flutter twin: scratch project `flutter create --empty --platforms=android c10flutter`, Flutter 3.44.9: `flutter analyze` No issues; widget tests (5) pass and print the logs quoted in the lesson, including `restartAndRestore` for a `RestorableInt` in a `RestorationMixin` (`plain=0 saved=2` after restore).
- Swift: `StateLab.swift` (SkipLab, Stepper2/Hoist with `@Binding`, Saved with `@SceneStorage`, Rows): `swiftc -typecheck -parse-as-library -target arm64-apple-ios17.0-simulator` with `-swift-version 5` and `6`, Swift 6.2.4: exit 0, no output. Not run.
- Hoisting snippet `CounterHost`/`Counter` (with `rememberSaveable`): compiled (`compileDebugKotlin`), not run.
- Repo facts (read-only grep, HEAD bd0bed1): setState 35 lines in 18 files; ValueNotifier 4 in 3; ValueListenableBuilder 2 in 2; BlocBuilder 99 in 65; BlocSelector 2 in 2; context.select 2 in 2; context.watch 4; context.read 258 in 77; buildWhen 15 in 13; listenWhen 30 in 19; Equatable 58 in 37; copyWith 348 in 75; const constructor calls 772 in 319; RestorationMixin/restorationId 0.

## Docs-only or unverified (labelled in the lesson text and with a verify badge)

- Why `listOf("a")` was skipped under strong skipping.
- `computedStateOf` (Compose runtime 1.13 and newer): the lab's runtime is 1.10.0.
- How the snapshot system tracks reads internally (only the public API was used).
- `rememberSaveable` across process death with Compose (C8 ran process death with a Bundle value in a plain Activity; the Compose page was read, not run).
- Custom `Saver` objects: stated from the docs only.
- SwiftUI re-evaluation after a tap: not run.
- Flutter `ValueListenableBuilder` rebuilding on `HIGH+` because of a new builder closure: a reading, not tested.
- No Dart twin of `derivedStateOf`; a `BlocSelector`/`buildWhen` mapping is conceptual.
- Behaviour on Compose, Kotlin or Flutter versions other than those in `appliesTo`.

## Failures and surprises

- First `am start` after install ran with the default extra once (the launched activity logged `exp=skip`): the emulator was slow and an old task was brought forward; fixed by `force-stop` before each launch. Two runs had the `TAP` marker logged before the first composition line because the app took longer than the 4 s wait; the grouping in the lesson follows the lines between the markers.
- A "System UI isn't responding" dialog appeared on the first launch (load); dismissed with Wait, and `hide_error_dialogs` set for the lab and deleted afterwards (original value `null`).
- The mapped `uiautomator` approach found each button by its fixed text; texts that change (`Taps: 3`) were never used as handles.

## Cleanup (confirmed)

- Lab package `dev.example.statelab` uninstalled (`pm list packages dev.example.statelab`: 0 lines); `/sdcard/c10.xml` removed.
- Emulator settings: night mode `no` (before and after; the dark-mode run ended with `cmd uimode night no`), `font_scale` 1.0 (never changed), `hide_error_dialogs` deleted (reads null). No display size or density override was used.
- `adb emu kill`; afterwards `pgrep -f qemu-system` returns nothing and no emulator is listed.
- `gradle --stop` with the scratch `GRADLE_USER_HOME`: 1 daemon stopped; no process using `c9-guh` remains.
- The attached physical phone was not attached during this lesson (no non-emulator device); no command targeted anything but `emulator-5554`.
- Repo status at the end: HEAD `bd0bed1`, only your untracked `docs/google_play_full_screen_intent_ar.html` outside `_study/`.
