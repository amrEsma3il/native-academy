# Research log: Part A (Fundamentals) and Phase 1 reference lesson

Fact-check runs: 2026-11-03, read-only subagents, official sources only.
Format: claim → result → source (URL actually fetched by the checker).
Apple docs were read through the JSON form `developer.apple.com/tutorials/data/documentation/<path>.json`
because the HTML pages are rendered by JavaScript.

## Android startup and main thread (run 1)

| id | claim | result | source |
|---|---|---|---|
| A1 | Cold / warm / hot start definitions | CONFIRMED. Warm has two cases: process alive but activity recreated through `onCreate`, or process evicted and activity restarted with the saved-state Bundle. Hot: activity brought to the foreground. | https://developer.android.com/topic/performance/vitals/launch-time |
| A2 | TTID and TTFD; `reportFullyDrawn()`; logcat `Displayed` | CONFIRMED. `ActivityManager: Displayed …: +Xms` is logged by system_server (disable logcat filters). `Fully drawn` appears only if `reportFullyDrawn()` is called. `FullyDrawnReporter` can delay it. | same |
| A3 | App processes are forked from Zygote, which preloads framework code and resources | CONFIRMED (shared RAM pages) | https://developer.android.com/topic/performance/memory-overview |
| A4 | ContentProviders are created before `Application.onCreate` | CONFIRMED. `onCreate` runs "before any activity, service, or receiver objects (excluding content providers) have been created". App Startup uses `InitializationProvider`. Provider order is undetermined. | https://developer.android.com/reference/android/app/Application#onCreate() , https://developer.android.com/topic/libraries/app-startup |
| A5 | Activity callback order: launch, Home, return, rotation | CONFIRMED | https://developer.android.com/guide/components/activities/activity-lifecycle |
| A6 | `onSaveInstanceState` runs after `onStop` from API 28 | CONFIRMED, but it depends on **targetSdk ≥ 28**, not on the device OS | https://developer.android.com/reference/android/app/Activity#onSaveInstanceState(android.os.Bundle) |
| A7 | Background process death runs no callback; saved state survives, an in-memory ViewModel does not | CONFIRMED. `onDestroy()` "is not guaranteed to be called". | https://developer.android.com/topic/libraries/architecture/saving-states , https://developer.android.com/guide/components/activities/process-lifecycle |
| A8 | SplashScreen API (Android 12, API 31) | CORRECTED. Shown on cold and warm starts, never on hot starts. core-splashscreen 1.2.0 backports it to API 23+. Call `installSplashScreen()` before `super.onCreate()`. `setKeepOnScreenCondition` is evaluated before each frame. | https://developer.android.com/develop/ui/views/launch/splash-screen |
| A9 | ANR thresholds | CORRECTED. Input: 5 s. Foreground BroadcastReceiver: 10 s (no number for background). Services: "a few seconds". `startForeground()` after `startForegroundService()`: 5 s. | https://developer.android.com/topic/performance/vitals/anr |
| A10 | Frame budgets | CONFIRMED. 16 ms at 60 fps, 11 ms at 90, 8 ms at 120. Slow frames: 16–700 ms. Frozen: 700 ms–5 s. | https://developer.android.com/topic/performance/vitals/render |
| A11 | NetworkOnMainThreadException since API 11 | CONFIRMED. It is thrown only for apps **targeting** Honeycomb or later. | https://developer.android.com/reference/android/os/NetworkOnMainThreadException |

## Flutter embedding (run 1)

| id | claim | result | source |
|---|---|---|---|
| F1 | UI and platform threads merged on Android and iOS | CONFIRMED with a caveat. The architecture docs say "As of Flutter 3.29"; issue #150525 says "As of Flutter 3.32 stable … by default … with a flag to opt out". The lesson says "since 3.29 (the default and the opt-out flag were settled by 3.32)". | https://docs.flutter.dev/resources/architectural-overview , https://github.com/flutter/flutter/issues/150525 |
| F2 | AppLifecycleState values; `hidden` since 3.13 | CONFIRMED (hidden stable in 3.13.0). The AppLifecycleListener version is **not** verified. | https://api.flutter.dev/flutter/dart-ui/AppLifecycleState.html , https://docs.flutter.dev/release/breaking-changes/add-applifecyclestate-hidden |
| F3 | State lifecycle | CONFIRMED, plus `activate()` when a subtree is reinserted. `reassemble` runs on hot reload only. | https://api.flutter.dev/flutter/widgets/State-class.html |
| F4 | FlutterActivity creates or uses a cached engine; LaunchTheme stays until the first frame; NormalTheme meta-data | CONFIRMED | https://api.flutter.dev/javadoc/io/flutter/embedding/android/FlutterActivity.html , https://docs.flutter.dev/platform-integration/android/splash-screen |
| F5 | AOT code ships as `libapp.so`, the engine as `libflutter.so` | PARTLY. `libflutter.so` and release AOT are confirmed. `libapp.so` is **not** named on the pages fetched, so the lesson marks it ⚠ verify. | https://docs.flutter.dev/resources/architectural-overview , https://docs.flutter.dev/deployment/android |
| F6 | Impeller default | CORRECTED. Default on iOS and on Android API 29+ "as of 3.27". On iOS it is the only renderer. On Android below API 29 or without Vulkan it falls back to OpenGL. | https://docs.flutter.dev/perf/impeller |
| F7 | Restoration through RestorationManager / RestorationMixin | CONFIRMED. On iOS the FlutterViewController needs a restoration ID. | https://api.flutter.dev/flutter/services/RestorationManager-class.html |

## iOS startup (run 2)

| id | claim | result | source |
|---|---|---|---|
| I1 | Launch order | CORRECTED. Apple's sequence: `main()` (Xcode-provided, or through `@main`) → `UIApplicationMain` creates UIApplication and the delegate → `willFinishLaunching` → state restoration → `didFinishLaunching` → `scene(_:willConnectTo:options:)`. dyld and launchd are not named on this page, so the lesson presents them as background, not as a quote. | https://developer.apple.com/tutorials/data/documentation/uikit/about-the-app-launch-sequence.json |
| I2 | `didFinishLaunching` "launch process is almost done"; `willConnectTo` creates or restores UI | CONFIRMED (partly). The `sceneDidBecomeActive` order was not verified from a source. | …/uiapplicationdelegate/application(_:didfinishlaunchingwithoptions:).json , …/uiscenedelegate/scene(_:willconnectto:options:).json |
| I3 | UIScene life cycle required | CORRECTED. TN3187: "In the next major release following iOS 26, UIScene lifecycle will be required when building with the latest SDK; otherwise, your app won't launch." Only scene **life cycle** adoption is required, not multiple scenes. | https://developer.apple.com/tutorials/data/documentation/technotes/tn3187-migrating-to-the-uikit-scene-based-life-cycle.json |
| I4 | `viewIsAppearing(_:)` | CONFIRMED. Available from iOS 13 (back-deployed). | …/uikit/uiviewcontroller/viewisappearing(_:).json |
| I5 | ScenePhase: active / inactive / background | CONFIRMED | …/swiftui/scenephase.json |
| I6 | Launch screen | CORRECTED wording. Shown "the moment your app starts" and "quickly replaced with your first screen". "isn't … a splash screen"; "isn't a branding opportunity". Configured with the `UILaunchScreen` key or a storyboard. | https://developer.apple.com/tutorials/data/design/human-interface-guidelines/launching.json , …/xcode/specifying-your-apps-launch-screen.json |
| I7 | Watchdog launch limit | CORRECTED. **No documented number.** The watchdog "monitors launch times and app responsiveness, and terminates unresponsive apps". Code `0x8badf00d`. | https://developer.apple.com/tutorials/data/documentation/xcode/addressing-watchdog-terminations.json |
| I8 | Hang threshold 250 ms | CONFIRMED | https://developer.apple.com/tutorials/data/documentation/xcode/understanding-hangs-in-your-app.json |
| I9 | Suspended app gets no callback when killed | UNVERIFIABLE as worded. The docs say UIKit "can disconnect a background or suspended scene at any time". The lesson uses that wording. | …/uikit/managing-your-app-s-life-cycle.json |
| I10 | Flutter UIScene migration | CORRECTED. "As of the Flutter 3.41 release, UIScene support is the default for iOS apps, and eligible apps are migrated automatically." Migration is skipped if AppDelegate was customized. `enable-uiscene-migration` is a pubspec `flutter: config:` key. | https://docs.flutter.dev/release/breaking-changes/uiscenedelegate |

Repo cross-check for I10 (2026-11-03): `ios/Runner/Info.plist` has no `UIApplicationSceneManifest`, and `ios/Runner/AppDelegate.swift` is customized (Workmanager, app channels). lnastaqim is therefore still on the app-delegate-only life cycle.

## History timeline (run 2)

These dates are used in `src/data/timeline.yaml`:
- T1: 2007-06-29 (iPhone on sale)
- T2: 2008-07-10 (App Store)
- T3: 2008-09-23 (Android 1.0 SDK and G1 announcement; the on-sale date is NOT used)
- T4: 2014-06-02 (Swift)
- T5: 2015-12-03 (Swift open source)
- T6: 2016-02-15 (Kotlin 1.0)
- T7: 2017-05-17 (Kotlin on Android)
- T8: 2019-05-07 (Kotlin-first)
- T9: 2018-12-04 (Flutter 1.0)
- T10: 2019-06-03 (SwiftUI)
- T11: 2021-07-28 (Compose 1.0)
- T12: 2021-09-20 (Swift 5.5 async/await)
- T13: 2023-11-01 (KMP stable, Kotlin 1.9.20)
- T14: 2024-09-17 (Swift 6)
- T16: 2025-06-09 (Liquid Glass)
- T17: 2023-05-10 (Dart 3, sound null safety enforced; Flutter 3.10)
- T15 (Compose Multiplatform iOS stable, May 2025): exact day UNVERIFIABLE, so it is left out of the timeline.

Sources are listed per event in the YAML.

## Compile checks

Snippets in the reference lesson `fundamentals/app-startup-first-frame`, checked on 2026-11-03 in a scratchpad outside the repo:

| Snippet | Tool | Result |
|---|---|---|
| `StartupLabApp.swift` (iOS tab) | `swiftc -typecheck` (Swift 6.2.4, Xcode 26.3), iOS 17 simulator SDK | PASS. The same file fails against iOS 16, because `onChange(of:initial:_:)` with two closure parameters needs iOS 17, so the lesson says "sample: 17+". |
| `lib/main.dart` (Flutter tab) | `flutter analyze` (Flutter 3.44.9) in a fresh `flutter create startup_lab` | PASS ("No issues found!") |
| `App.kt`, `MainActivity.kt` additions (Android tab) | none: Android framework code; verified against the activity-lifecycle and launch-time docs only (rev 2 rule) | not compiled |

`kotlinc` is not installed yet. It is needed from Part B on, for language-level Kotlin snippets.

## Concept data fact-check (2026-11-03)

All 60 entries in `src/data/concepts/*.yaml` now carry `verified_on: 2026-11-03` and `sources`. Two subagent passes checked them against official pages (pass 1: all 60; pass 2: the 22 entries pass 1 could not fully confirm). Every listed source URL returned HTTP 200 on 2026-11-03 (curl; Apple pages through their DocC JSON endpoint, cited by the human URL, see DECISIONS D-009).

Corrections applied:

| Entry | Change | Source |
|---|---|---|
| lazy-list | Removed the claim that SwiftUI `List` reuses cells and `LazyVStack` does not. Apple only documents that both create rows on demand. `since` now "List: iOS 13; LazyVStack: iOS 14". | swiftui/list, swiftui/lazyvstack, swiftui/creating-performant-scrollable-stacks |
| remote-images | `AsyncImage` caches downloaded data from iOS 27; before that it relies on URLSession/URLCache. | swiftui/asyncimage |
| one-shot-effects | iOS column: `.onChange(of:initial:_:)` (iOS 17); `onChange(of:perform:)` is deprecated. | swiftui/view/onchange(of:initial:_:) |
| exact-scheduling | `since` adds USE_EXACT_ALARM (API 33); SCHEDULE_EXACT_ALARM is not pre-granted for API 33+ targets. The iOS 64-notification limit is now worded "the system keeps only the soonest 64"; Apple states it only on the deprecated UILocalNotification page. | develop/background-work/services/alarms, uikit/uilocalnotification |
| splash-screen | `since` adds core-splashscreen API 23+. | develop/ui/views/launch/splash-screen |
| main-thread | Flutter column: the platform (main) thread, merged with the UI thread since 3.29 (F1 above). | resources/architectural-overview |
| build-flavors | `main_<flavor>.dart` marked as a convention; it is not in the Flutter flavors docs. | deployment/flavors |
| automated-tests | Compose UI tests run instrumented or on the JVM through Robolectric; XCUITest drives the app on a simulator or device. | training/testing/local-tests/robolectric, xcuiautomation/xcuiapplication |
| secure-storage | Hardware binding stated for Android Keystore only; security-crypto (EncryptedSharedPreferences) is deprecated. | privacy-and-security/keystore, jetpack/androidx/releases/security |
| http-client | Retrofit and OkHttp sites moved to lysine.dev (square.github.io returns 404); "by Square" is historical. | lysine.dev/retrofit, lysine.dev/okhttp |
| runtime-permissions | Manifest declaration plus a runtime prompt; iOS asks per framework (`requestWhenInUseAuthorization()`, `requestAccess(for:)`). Without the camera usage key the system terminates the app. | training/permissions/requesting, avfoundation/requesting-authorization-to-capture-and-save-media |

Not changed but noted: `observe-state-in-ui` (reference page now says "Added in 2.10.0" because of the multiplatform move; the state guide still requires 2.6.0-beta01+), `navigation-stack` (Navigation 3 `NavDisplay` exists; NavHost is still documented as current).
