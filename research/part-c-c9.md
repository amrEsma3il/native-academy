# Part C, C9 `android/compose-mental-model` (2026-11-17)

Repo reads were read-only at HEAD `bd0bed1` on `feature/smart-khatmas` (the owner kept committing khatma work during the lab). Nothing was written outside `_study/native-academy/` and the scratchpad; no Flutter or Gradle command ran in the repo.

## Pages opened (cited only these)

| URL | Result |
|---|---|
| developer.android.com/develop/ui/compose/mental-model | 200; read in full (declarative paradigm, example composable, "no return value", idempotent and side-effect free, recomposition rules, optimistic, frequent, parallel) |
| .../compose/lifecycle | 200; Composition, call site, execution order, `key()` |
| .../compose/bom | 200; BOM usage, "Why isn't the Compose Compiler library included in the BOM?" |
| .../compose/compiler | redirects to .../compose/setup-compose-dependencies-and-compiler (200); cited by the final URL |
| .../compose/tooling/previews | 200; `@Preview`, state-in and events-out advice |
| .../compose/migrate/interoperability-apis/compose-in-views | 200; `ComponentActivity.setContent`, `ViewCompositionStrategy` table |
| .../compose/interop/interop-apis | 404, not cited (replaced by the page above) |
| .../jetpack/androidx/releases/compose-ui | 200; "Version 1.0.0 July 28, 2021 ... first stable release of Compose" |
| .../jetpack/androidx/releases/compose | 200 (index page; no date taken from it) |
| docs.flutter.dev/resources/architectural-overview | 200; widgets immutable, one Element per widget, ComponentElement and RenderObjectElement |
| api.flutter.dev/flutter/foundation/Key-class.html | 200; unkeyed widgets matched by runtimeType and position |
| Apple swiftui/view, swiftui/viewbuilder, swiftui/uihostingcontroller | fetched as DocC JSON (D-009); cited by the human URL; availability iOS 13.0 for View, ViewBuilder and UIHostingController |

`.../compose/layouts/basics` and `.../compose/state` were fetched but not cited.

## Real (run or built)

Lab project (scratchpad `c9lab`): AGP 8.13.2, Kotlin 2.3.20 plus `org.jetbrains.kotlin.plugin.compose` 2.3.20, Gradle 8.14.6 (online this time, scratch `GRADLE_USER_HOME`), compileSdk 36, minSdk 24, BOM 2025.12.01, `activity-compose` 1.12.0, `appcompat` 1.7.1 (for the ComposeView activity).
- `assembleDebug`: BUILD SUCCESSFUL (7 min 52 s first, with downloads). Lab code: `MainActivity` (`setContent`), `Screen`, `Title`, `FeatureItem` twin, `ComposeViewActivity`, `Keys.kt` (`key(r.id)`), a `@Preview`.
- `gradle :app:dependencies --configuration debugRuntimeClasspath`: BOM 2025.12.01 resolved to Compose runtime 1.10.0, foundation 1.10.0, Material 3 1.4.0; `activity-compose` 1.12.0.
- Compose compiler report (`composeCompiler { reportsDestination }`): every composable `restartable skippable`, parameters `stable`.
- `javap -p` on `MainActivityKt`: `Title(String, Composer, int)`, `Screen(Composer, int)` and `FeatureItem(..., Composer, int, int)`, all `void`. `javap -c`: calls to `Composer.startRestartGroup`, `skipToGroupEnd`, `endRestartGroup` and `ScopeUpdateScope.updateScope`.
- `javap -p` on `androidx.compose.runtime.SlotTable` from `runtime.aar` 1.10.0: private `int[] groups`, `Object[] slots`; `androidx/compose/ui/node/LayoutNode.class`, `AndroidComposeView.class`, `ComposeView.class` exist in `ui.aar` 1.10.0.
- Emulator `Medium_Phone_API_37.0` (Android 17), headless, `-read-only`, started with `-no-snapshot -gpu swiftshader_indirect`: install, `logcat` filtered to the lab tag:
  - cold start: `onCreate: calling setContent`, `Screen composed`, `Title composed with "Compose lab"`, `Button label composed, taps=0`;
  - three taps: `Button label composed, taps=1`, `2`, `3` only;
  - dark mode on (`cmd uimode night yes`): recreation, the same four lines, taps back to 0; restored to `no`.
- `dumpsys activity dev.example.composelab` View hierarchy: `DecorView > LinearLayout > ViewStub, FrameLayout > ComposeView > AndroidComposeView > View` (MainActivity); for `ComposeViewActivity`: `... ContentFrameLayout > LinearLayout > TextView, ComposeView > AndroidComposeView > View`. (`dumpsys activity top` showed the launcher's tree in this emulator; the package form works.)
- `uiautomator dump`: `ComposeView` > `View` with `TextView` ("Compose lab", "Taps: 0", the Arabic label) and a `Button` class and clickable `View`: the semantics tree, not Views. No screenshot was taken.
- Flutter twin: scratch project `flutter create --empty --platforms=android -t app compose_twin`, Flutter 3.44.9, `flutter analyze` No issues; widget test passes; `debugPrint` lines `Screen built`, `Title built with "Compose lab"`, `Screen built` (second Screen after the tap, Title not rebuilt because it is `const`).
- Swift: `FeatureItemLab.swift` (FeatureItem, ScreenView, TitleView, `#Preview`): `swiftc -typecheck -parse-as-library -target arm64-apple-ios17.0-simulator` with `-swift-version 5` and `6`, Swift 6.2.4: exit 0, no output. Not run.
- Repo facts: snapshot key `widget_tree_usage` (commands in the key); `feature_item.dart` read (76 lines), used once, in `features_grid_view.dart:94`.

Failures and surprises: a first emulator dialog "System UI isn't responding" covered the app (load); dismissed with Wait and `settings put global hide_error_dialogs 1` (original value `null`, deleted afterwards). `dumpsys activity top` listed the launcher instead of the lab app.

## Docs-only or unverified (labelled in the lesson)

- What `startRestartGroup`, `skipToGroupEnd`, `updateScope` do: names only.
- The slot table layout and how the LayoutNode tree is built from the Composition: field and class names seen, internals not traced; no opened page describes the slot table.
- Why uiautomator reports `TextView` and `Button` classes for composables.
- Android Studio previews: not opened.
- When a composable is skippable and what `stable` means: left to C10.
- Flutter without `const` rebuilds `Title`: stated as not run.
- SwiftUI re-evaluation rules: not run.
- Flutter-side hosting claims were dropped (concept row `compose-view-interop` carries `verify: [flutter, ios]`).
- BOM 2026.09.00 needing AGP 9.1: taken from research/part-c-responsive-adaptive-android.md, not re-run.

## Cleanup (confirmed)

- Lab package `dev.example.composelab` uninstalled (`pm list packages` returned 0 lines); `/sdcard/c9.xml` removed.
- Settings on the emulator: night mode restored to `no` (checked), font scale never changed (1.0), `hide_error_dialogs` deleted (reads null).
- `adb emu kill`; afterwards no `qemu-system` process and no emulator in `adb devices`.
- `gradle --stop` with the scratch `GRADLE_USER_HOME`: 1 daemon stopped; no process with `c9-guh` remains.
- The attached physical phone was never targeted: every adb command after the first listing used `-s emulator-5554`. One `adb devices` listing printed its serial into the fork's own terminal output once; it was not written to any file (grep for it under src/ and research/ is empty).
