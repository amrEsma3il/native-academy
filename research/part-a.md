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

## Part A, batch 1 source log (A1–A4), 2026-11-07

Written by the lesson author while drafting, before the Part-level fact-check subagent. Every URL below was fetched (HTTP 200) and the quoted wording was read. Apple pages were read as DocC JSON (D-009). This is not the independent fact-check: that runs once, at the end of Part A.

| lesson | claim | result | source |
|---|---|---|---|
| A1 | iPhone SDK beta, 6 March 2008, with Xcode, Interface Builder, Instruments, Simulator | CONFIRMED | https://www.apple.com/newsroom/2008/03/06Apple-Announces-iPhone-2-0-Software-Beta/ |
| A1 | iPhone 4 ships with "iOS 4" (June 2010) | CONFIRMED | https://www.apple.com/newsroom/2010/06/07Apple-Presents-iPhone-4/ |
| A1 | ART is the default runtime from Android 5.0 (API 21); ART and Dalvik run DEX; ART compiles ahead of time with dex2oat | CONFIRMED | https://developer.android.com/guide/practices/verifying-apps-art , https://source.android.com/docs/core/runtime |
| A1 | API 24 = Android 7.0, API 36 = Android 16, API 21 = 5.0 | CONFIRMED | https://developer.android.com/guide/topics/manifest/uses-sdk-element |
| A1 | Compose is "Android's recommended modern toolkit"; Android is "increasingly Kotlin-first" | CONFIRMED | https://developer.android.com/compose , https://developer.android.com/kotlin/first |
| A1 | Flutter bypasses the system UI widget libraries; release builds compile to machine code | CONFIRMED | https://docs.flutter.dev/resources/architectural-overview |
| A1 | iOS 15 released 20 September 2021 | CONFIRMED | https://www.apple.com/newsroom/2021/09/ios-15-is-available-today/ |
| A1 | NavigationStack iOS 16.0; onChange(of:initial:_:) iOS 17.0; @Observable iOS 17.0 | CONFIRMED (platform metadata in DocC JSON) | https://developer.apple.com/documentation/swiftui/navigationstack , …/observation/observable() , …/swiftui/view/onchange(of:initial:_:) |
| A1 | Swift 6 adds an opt-in language mode that reports data races as compile errors | CONFIRMED | https://www.swift.org/blog/announcing-swift-6/ |
| A1 | UIHostingController is a UIKit view controller that manages a SwiftUI view hierarchy | CONFIRMED | https://developer.apple.com/documentation/swiftui/uihostingcontroller |
| A1 | core-splashscreen minimum is API 23 | NOT RE-VERIFIED in this batch: taken from the earlier splash-screen concept check (research run 1, A8). Listed as a Part-level fact-check item. | https://developer.android.com/develop/ui/views/launch/splash-screen |
| A2 | Android: unique UID per app, kernel-level Application Sandbox; SELinux added in 5.0, extended across users in 6.0 | CONFIRMED | https://source.android.com/docs/security/app-sandbox |
| A2 | iOS: all third-party apps sandboxed, own random home directory, run as the unprivileged user `mobile` | CONFIRMED | https://support.apple.com/guide/security/runtime-process-security-sec15bfe098e/web |
| A2 | Android platform: Linux kernel, HAL, one ART instance per app on API 21+ | CONFIRMED | https://developer.android.com/guide/platform |
| A2 | Darwin is based on BSD, Mach and Apple technologies | CONFIRMED, but the page is an archived guide (written for OS X) | https://developer.apple.com/library/archive/documentation/Darwin/Conceptual/KernelProgramming/Architecture/Architecture.html |
| A2 | App-specific storage is kept from other apps and removed on uninstall; iOS container layout (Documents, Library, tmp); Documents and Application Support are backed up; Caches is not and may be deleted | CONFIRMED | https://developer.android.com/training/data-storage/app-specific , https://developer.apple.com/library/archive/documentation/FileManagement/Conceptual/FileSystemProgrammingGuide/FileSystemOverview/FileSystemOverview.html |
| A2 | path_provider: documents = user-generated or not re-creatable (NSDocumentDirectory / PathUtils.getDataDirectory); support = not exposed to the user (NSApplicationSupportDirectory / PathUtils.getFilesDir) | CONFIRMED | https://pub.dev/documentation/path_provider/latest/path_provider/getApplicationDocumentsDirectory.html , …/getApplicationSupportDirectory.html |
| A2 | Swift is compiled and optimised for modern hardware | CONFIRMED | https://docs.swift.org/swift-book/documentation/the-swift-programming-language/aboutswift/ |
| A3 | Android main thread rules; UI toolkit not thread-safe; blocked thread means ANR after "a few seconds" | CONFIRMED | https://developer.android.com/guide/components/processes-and-threads |
| A3 | Looper; main looper lives in the main thread | CONFIRMED | https://developer.android.com/reference/android/os/Looper |
| A3 | Dispatchers.Default is backed by a shared pool of threads | CONFIRMED | https://kotlinlang.org/api/kotlinx.coroutines/kotlinx-coroutines-core/kotlinx.coroutines/-dispatchers/-default.html |
| A3 | Main Thread Checker; sync execution on the main queue deadlocks; RunLoop per thread; MainActor equals main dispatch queue (iOS 13) | CONFIRMED | https://developer.apple.com/documentation/xcode/diagnosing-memory-thread-and-crash-issues-early , …/dispatch/dispatchqueue , …/foundation/runloop , …/swift/mainactor |
| A3 | Isolates: own memory and own event loop; Isolate.run since Dart 2.19; IsolateNameServer shares SendPorts by name | CONFIRMED | https://dart.dev/language/concurrency , https://dart.dev/language/isolates , https://api.dart.dev/stable/dart-isolate/Isolate/run.html , https://api.flutter.dev/flutter/dart-ui/IsolateNameServer-class.html |
| A3 | Flutter 3.29 merged the UI and platform threads on Android and iOS | CONFIRMED (same page as research F1) | https://docs.flutter.dev/resources/architectural-overview |
| A3 | Profile mode on a real device for performance work | CONFIRMED | https://docs.flutter.dev/perf/ui-performance |
| A3 | Task created in a main-actor context inherits the actor; Task.detached opts out | CONFIRMED (read in A4 research) | https://developer.apple.com/documentation/xcode/improving-app-responsiveness |
| A3 | `inside: 1, outside: 0` for a top-level counter incremented in Isolate.run | EXPERIMENT: `dart run` in the scratchpad | n/a |
| A3 | lnastaqim uses ReceivePort + IsolateNameServer only; no Isolate.run, spawn or compute | REPO: `git grep` at 418f026 and 0518505 | n/a |
| A4 | ANR triggers (input 5 s; service; startForeground 5 s; foreground broadcast 10 s; JobScheduler); StrictMode; /data/anr; ApplicationExitInfo API 30 | CONFIRMED | https://developer.android.com/topic/performance/vitals/anr |
| A4 | Frames should render under 16 ms for 60 fps; frozen frames take longer than 700 ms | CONFIRMED | https://developer.android.com/topic/performance/vitals/render |
| A4 | Watchdog: monitors launch and responsiveness, terminates, code 0x8badf00d, `scene-create` / `scene-update`; no documented time | CONFIRMED | https://developer.apple.com/documentation/xcode/addressing-watchdog-terminations |
| A4 | Hang: noticeable above 100 ms; tools report from 250 ms; Instruments hang detection needs iOS 16; on-device Hang Detection in Developer settings | CONFIRMED | https://developer.apple.com/documentation/xcode/understanding-hangs-in-your-app , …/improving-app-responsiveness |
| A4 | Dart `sleep` blocks the isolate; Kotlin `delay` does not block a thread | CONFIRMED | https://api.dart.dev/stable/dart-io/sleep.html , https://kotlinlang.org/api/kotlinx.coroutines/kotlinx-coroutines-core/kotlinx.coroutines/delay.html |
| A4 | geolocator: requestPermission completes with the user's answer; timeLimit throws TimeoutException | CONFIRMED | https://pub.dev/documentation/geolocator/latest/geolocator/Geolocator/requestPermission.html , https://pub.dev/documentation/geolocator_platform_interface/latest/geolocator_platform_interface/LocationSettings/timeLimit.html |

Items the Part-level fact-check should look at again: the core-splashscreen API 23 line (A1), whether `libapp.so`-style claims appear anywhere (none added), the Task/MainActor inheritance wording in A3 and A4, and that Flutter on Android shows an ANR dialog when `sleep()` blocks the main isolate with touches pending (A4 Run-it-yourself step 3, which the lesson words as "see how the system reacts" and does not promise).

### Compile checks, batch 1

| Snippet | Tool | Result |
|---|---|---|
| A1 `CounterView.swift`, and the `#available` guard | `swiftc -typecheck`, iOS 15 simulator SDK target, Swift 6.2.4 | PASS |
| A1 Flutter counter | `flutter analyze`, fresh project in the scratchpad | PASS |
| A2 `SandboxLabApp.swift` | `swiftc -typecheck -parse-as-library`, iOS 15 target | PASS |
| A2 Flutter sandbox lab (path_provider) | `flutter analyze` | PASS |
| A3 `HeavyView.swift` | `swiftc -typecheck`, Swift 5 and Swift 6 language modes | PASS both |
| A3 Flutter HeavyWork | `flutter analyze` | PASS |
| A4 `FreezeLab.swift` | `swiftc -typecheck`, Swift 5 and 6 | PASS both |
| A4 Flutter FreezeLab | `flutter analyze` | PASS |
| A1–A4 Compose / Android framework snippets | none (framework code, rule 5 of the workflow): checked against the docs listed above only | not compiled |
