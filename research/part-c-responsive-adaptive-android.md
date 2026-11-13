# Part C: lesson responsive-adaptive-android (C12)

verified_on: 2026-11-13. Written by the lesson fork; the parent flips the status and regenerates CONTENT_MAP.

## 1. Documentation structure (what the pages did on 2026-11-13, checked with `curl -sIL`)

| Address | Result |
|---|---|
| developer.android.com/guide/practices/screens_support | 200, 0 redirects, canonical link is itself, title "Screen compatibility overview". No "deprecated" or "moved" text found. It points readers to "Support different screen sizes" and "Support different pixel densities". |
| /develop/ui/compose/layouts/adaptive | 1 redirect to .../adaptive/get-started-with-adaptive-apps |
| /guide/topics/large-screens/get-started-with-large-screens | 1 redirect to /guide/topics/large-screens |
| /training/multiscreen/screensizes | 1 redirect to /develop/ui/compose/layouts/adaptive/support-different-display-sizes |
| /develop/ui/views/layout/support-multiple-screen-sizes | 404 (a guessed address; not cited anywhere) |
| .../adaptive/support-different-display-sizes, .../use-window-size-classes, .../canonical-layouts, .../list-detail, .../foldables/make-your-app-fold-aware, .../app-orientation-aspect-ratio-resizability, /develop/ui/views/layout/responsive-adaptive-design-with-views, /develop/ui/views/layout/constraint-layout, /develop/ui/compose/layouts/constraintlayout, /jetpack/androidx/releases/window, .../compose-material3-adaptive, .../compose-material3, .../constraintlayout | 200, 0 redirects |

Flutter pages opened: docs.flutter.dev/ui/adaptive-responsive, .../general, .../capabilities (all 200). They say "Flutter 3.50" and "last updated 2026-05-05" while the local SDK is 3.44.9.

## 2. Claims and where they come from

- Responsive vs adaptive definition: support-different-display-sizes (quoted in the lesson). Flutter wording from docs.flutter.dev/ui/adaptive-responsive.
- "Avoid using physical hardware values..." and WindowManager mention: same page.
- Window size classes: use-window-size-classes. Five width classes (compact < 600, medium 600 to < 840, expanded 840 to < 1200, large 1200 to < 1600, extra large >= 1600), three height classes (compact < 480, medium 480 to < 900, expanded >= 900). "not intended for isTablet-type logic". The page says large and extra large were added for desktop and connected displays.
- `currentWindowAdaptiveInfo(supportLargeAndXLargeWidth = true)`: appears on that page. In the lab's material3-adaptive 1.2.0 (and 1.3.0) the compiled function is `currentWindowAdaptiveInfo(Composer, int)`, read with `javap`: no such parameter. Which release added it: NOT checked. Marked with the verify badge in the lesson.
- Release status read from the release pages: material3-adaptive stable 1.3.0, alpha 1.4.0-alpha03 (latest update October 07, 2026); window stable 1.5.1, alpha 1.6.0-alpha05 (June 17, 2026); compose material3 stable 1.4.0, rc 1.5.0-rc01 (November 04, 2026). The lesson names only the pins the lab used.
- ConstraintLayout (Views): constraint-layout and responsive-adaptive-design-with-views pages: "best way to create a responsive layout", guidelines (dp or percentage), barriers, chains, `0dp` match constraint, "Try the Compose way" banner.
- Qualifier folders: responsive-adaptive-design-with-views: `layout-w600dp`, `layout-sw600dp`; smallest width is the smaller side, independent of orientation. The example `layout-w840dp` in the lesson is the lesson's own illustration, labeled "our example".
- ConstraintLayout in Compose: warning "It is recommended to use other layouts..." and the flat-hierarchy reason are quoted from that page. The page text contains createRefs, constrainAs, createGuidelineFromStart, createHorizontalChain, createVerticalChain, ConstraintSet. (`createBarrier` and `fillToConstraints` were NOT found in the page text, so the lesson names neither.)
- The documentation gives NO stated reason for the shift away from qualifier folders. The three-point explanation in the lesson is labeled "this lesson's own reading".
- BoxWithConstraints: the support-different-display-sizes page says use the width a composable is "actually given"; BoxWithConstraints is "a more powerful alternative" that "defers composition until the layout phase".
- Canonical layouts: list-detail, supporting pane, feed; `ListDetailPaneScaffold`, `SupportingPaneScaffold` appear on the page. Not compiled or run (verify badge).
- Foldables: make-your-app-fold-aware: FoldingFeature state FLAT or HALF_OPENED, orientation HORIZONTAL or VERTICAL, occlusionType NONE or FULL, isSeparating; `collectFoldingFeaturesAsState()`; tabletop example.
- Android 16: app-orientation-aspect-ratio-resizability: ignored attributes and APIs, exceptions (under sw600dp, games, user opt-in), the PROPERTY_COMPAT_ALLOW_RESTRICTED_RESIZABILITY opt-out, opt-out removed for API 37.
- flutter_adaptive_scaffold: pub.dev API `isDiscontinued: true`, `replacedBy: null`, latest 0.3.3+1 published 2025-05-06. The reason for discontinuation was not found.

## 3. Compile and run checks

- `javap` on the cached classes of material3-adaptive 1.2.0 and 1.3.0, window 1.5.0, window-core 1.5.0: `WindowAdaptiveInfo(WindowSizeClass, Posture)` with `getWindowSizeClass` and `getWindowPosture`; `Posture.isTabletop()`; top-level `collectFoldingFeaturesAsState()` in package `androidx.compose.material3.adaptive`; `WindowSizeClass` in `androidx.window.core.layout` with `isWidthAtLeastBreakpoint`, `isHeightAtLeastBreakpoint` and the constants WIDTH_DP_MEDIUM/EXPANDED/LARGE/EXTRA_LARGE_LOWER_BOUND and HEIGHT_DP_MEDIUM/EXPANDED_LOWER_BOUND.
- Local Flutter SDK source (3.44.9): `FlutterExtension.kt` has `targetSdkVersion = 36` and `compileSdkVersion = 36`; `PlatformPlugin.java` implements `setSystemChromePreferredOrientations` with `activity.setRequestedOrientation(...)`.

## 4. The Android lab (scratch project, never lnastaqim)

Location: `<scratchpad>/lab/adaptive_lab`. All state in the scratchpad: GRADLE_USER_HOME, ANDROID_AVD_HOME, ANDROID_USER_HOME, TMPDIR. Gradle 8.14.6 was downloaded into the scratchpad.

First attempt (BOM 2026.09.00, adaptive 1.3.0, window 1.5.1, activity-compose 1.12.4): BUILD FAILED. Gradle reported "Dependency 'androidx.compose.runtime:runtime-saveable-android:1.12.1' requires Android Gradle plugin 9.1.0 or higher" (same for ui-android 1.12.1) and that the maximum recommended compileSdk for AGP 8.13.2 is 36. Second attempt with BOM 2025.12.01, adaptive 1.2.0, window 1.5.0, activity-compose 1.12.0: dependencies resolved; it then failed once on a JVM target mismatch (fixed with Java and Kotlin target 17) and once on my own code (an implicit-receiver error on `maxWidth`, fixed by reading it into a val). Then BUILD SUCCESSFUL.

Pins that built: AGP 8.13.2, Kotlin 2.3.20, Gradle 8.14.6, compileSdk 36, targetSdk 36, minSdk 24, Compose BOM 2025.12.01 (resolved Compose UI 1.10.0, Material 3 1.4.0), material3-adaptive 1.2.0, window 1.5.0, activity-compose 1.12.0.

A second file, `FoldAware.kt` (tabletop snippets), compiled with `compileDebugKotlin`: exit 0. No fold event was run.

AVD: `avdmanager create avd -n lab_resizable -k "system-images;android-37.0;google_apis_playstore;x86_64" -d resizable` in the scratch AVD home (the `resizable` device definition exists: "Resizable (Experimental)"). The emulator ran headless (`-no-window -no-audio -no-snapshot -gpu swiftshader_indirect`). `settings put global hide_error_dialogs 1` was set on that scratch emulator only, because the launcher showed an ANR dialog under load in the first screenshots (those were discarded). `screencap` needed `-d <display id>` (the emulator reports two displays; without it a warning is written into the PNG stream).

| Window | wm size | wm density | scale | dp | class logged | box |
|---|---|---|---|---|---|---|
| phone, native (Android 12, API 31) | 1080x2400 | 440 | 2.75 | 392.73 x 872.73 | Compact | 392.72726 |
| emulator compact | 1080x2400 | 420 | 2.625 | 411.43 x 914.29 | Compact | 411.42856 |
| emulator medium | 1400x2100 | 320 | 2.0 | 700 x 1050 | Medium | 700.0 |
| emulator expanded | 1920x1200 | 280 | 1.75 | 1097.14 x 685.71 | Expanded | 1097.1428 |

The log lines came from `adb logcat -d` (`AdaptiveLab: widthClass=... boxMaxWidth=...`). The emulator's supported display modes (from `dumpsys display`) include 1920x1200, 2208x1840 and 1080x2400; the lab did not use the mode switch.

Physical phone (authorized by the owner for this lab only, scope: read-only reads, install, launch, screencap and pull of the scratch lab app, then uninstall): values read were the Android version and API level, `wm size`, `wm density`. No override was set. The lab app was installed, launched, captured, and uninstalled; the /sdcard screenshot file was removed; afterwards `wm size` and `wm density` showed no override and `pm list packages dev.lab` was empty. No serial, address or model identifier is written in the lesson. The status bar was cropped from the phone screenshot with a small Swift CoreGraphics script (`sips` crop offsets did not apply).

End state: emulator killed with `adb emu kill`; `gradle --stop` with the scratch GRADLE_USER_HOME reported no daemons; no qemu or emulator process of the lab remains. One Gradle daemon from `~/.gradle` (started before the lab, parent PID 1) belongs to something else and was left alone.

Side effect outside the scratchpad: the emulator itself registers a running-instance file under `~/Library/Caches/TemporaryItems/avd/running` while it runs (the directory was empty after the kill).

## 5. The Flutter counterpart

Scratch project `<scratchpad>/lab/adaptive_flutter_lab` (`flutter create --empty --platforms=android`). `flutter analyze`: No issues found. `flutter test`: 3 tests passed. Output printed in the lesson (Flutter 3.44.9, Dart 3.12.2). The test prints the class and does not assert the layout (the challenge task asks the learner to add that).

## 6. Repo facts (read at HEAD 85bc75e)

Snapshot key `size_handling_usage`: MediaQuery.sizeOf 25 uses, `MediaQuery.of(context).size` 8 uses, LayoutBuilder in 5 files, no width comparison against a breakpoint number, `setPreferredOrientations` with portraitUp and portraitDown only (app_initializer.dart), AndroidManifest has no screenOrientation or resizeableActivity and has a `configChanges` list including screenSize, smallestScreenSize, screenLayout and density, ScreenUtilInit designSize 411.5 x 867.5, splitScreenMode true, minTextAdapt true, iOS orientations in Info.plist, TARGETED_DEVICE_FAMILY "1,2".

Inference (not run on a tablet; labeled in the lesson): the Dart portrait lock reaches the activity through `setRequestedOrientation`, which the Android 16 page lists as ignored on displays of 600 dp smallest width or more for apps that target API 36, so the lock would not hold there.

## 7. Not verified

- Which material3-adaptive release added `supportLargeAndXLargeWidth`.
- Whether `currentWindowAdaptiveInfo` ever reports large and extra-large without that parameter (the lab only tested three widths).
- ListDetailPaneScaffold and SupportingPaneScaffold behavior (not compiled).
- Any fold or posture event (compile only).
- Flutter's `MediaQuery.displayFeaturesOf` (named in the concept row, marked verify for flutter).
- All iOS names (concept rows carry verify: ios; the lesson says so).
- Why flutter_adaptive_scaffold was discontinued.
- The Compose ConstraintLayout sample is copied from the docs and was not compiled (no constraintlayout-compose dependency in the lab).

## 8. Files changed by this fork

- `src/content/docs/en/android/responsive-adaptive-android.mdx`, `src/content/docs/ar/android/responsive-adaptive-android.mdx`
- `src/assets/lessons/adaptive-android-phone.png`, `adaptive-android-medium.png`, `adaptive-android-expanded.png` (resized, about 36 to 47 KB each; first Astro image convention in the site)
- `src/data/concepts/ui.yaml`: six concept rows (window-size-class, adaptive-breakpoints, size-qualified-resources, constraint-layout, fold-posture, canonical-layouts)
- `src/data/repo-snapshot.yaml`: key `size_handling_usage`
- this file
