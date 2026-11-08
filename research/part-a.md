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

## A1 independent fact-check (2026-11-07, subagent, read-only)

Scope: `history-of-mobile-os` (EN, AR spot-check), timeline `iphone-sdk`, concepts `app-language` and `ui-toolkit`. About 45 claims checked against pages the agent opened.

**Confirmed (official source opened):** iPhone sale 29 Jun 2007 and web-apps-only at launch; iPhone SDK beta 6 Mar 2008 with Xcode, Interface Builder, Instruments, Simulator; App Store 10 Jul 2008; Android 1.0 SDK 23 Sep 2008 and the first phone the same day; iPhone OS to iOS 4 naming (Apr and Jun 2010); Swift Jun 2014 and Objective-C coexistence; ART exclusive from 5.0 (API 21); Kotlin 1.0 Feb 2016 (kotlinlang.org timeline; JetBrains post returned 403); Kotlin on Android May 2017; Flutter 1.0 Dec 2018; SwiftUI Jun 2019; Kotlin-first 2019; Compose 1.0 Jul 2021; Dart 3 May 2023; Swift 6 Sep 2024; iOS 26 and Liquid Glass Jun 2025; DEX shared by Dalvik and ART; Compose quote; UIHostingController; API-level table; core-splashscreen API 23; NavigationStack iOS 16, onChange(of:initial:) iOS 17, @Observable iOS 17; UILaunchScreen key; SwiftUI iOS 13; Flutter AOT; Flutter paints its own widgets. Arabic dates and numbers match English.

**Must fix (done):**
1. "iOS 15 released 20 Sep 2021": no official page opened. Date removed (EN tip callout, AR line 212).
2. "App Store apps written in Objective-C": the cited Apple page does not say it. Clause removed in EN step 2, AR step 2 and the `app-store` timeline entry.

**Softened (done):**
1. "Java on a VM called Dalvik" now says Java, and that before Android 5.0 the runtime was Dalvik (EN + AR).
2. "ART compiles ahead of time" now "ART can compile ahead of time" (EN Era 2, quiz explain; AR the same).
3. ART "became the default" now "the only runtime" (matches the Lollipop page).
4. `iphone-sdk`: added that iPod touch needed a paid software update.

**Left as is:** the Kotlin 1.0 date rests on kotlinlang.org's timeline page, not the JetBrains post. The diagram label "Java + Views on Dalvik" matches the official "before 5.0" statement.


## Part A, batch 2 source log (A6–A11), 2026-11-07

Written by the lesson author while drafting. Every URL was fetched (HTTP 200) and the quoted wording was read. Apple pages through DocC JSON (D-009). Not the independent fact-check; that runs once at the end of Part A.

| lesson | claim | result | source |
|---|---|---|---|
| A6 | An app's process lifetime is determined by the system, not by the app; importance order foreground, visible, service, cached | CONFIRMED | https://developer.android.com/guide/components/activities/process-lifecycle |
| A6 | `onDestroy()` is not guaranteed when the system kills a process; from Android 13 a cached process may get limited or no execution time | CONFIRMED | same page |
| A6 | Saved state survives process death; ViewModel does not; neither survives the user dismissing the app | CONFIRMED (table) | https://developer.android.com/topic/libraries/architecture/saving-states |
| A6 | Flutter lifecycle states and their Android and iOS mappings; `hidden` is synthesised; no notification if killed | CONFIRMED | https://api.flutter.dev/flutter/dart-ui/AppLifecycleState.html |
| A6 | AppLifecycleListener added in Flutter 3.13 | CONFIRMED (release notes line "Add AppLifecycleListener") | https://docs.flutter.dev/release/release-notes/release-notes-3.13.0 |
| A6 | Restoration: restorationScopeId, restorationId, RestorableProperty, restorablePush; 1 MB Android limit with TransactionTooLargeException | CONFIRMED | https://docs.flutter.dev/platform-integration/android/restore-state-android |
| A6 | Testing restoration: Android "Don't keep activities"; iOS profile/release build, Stop in Xcode | CONFIRMED | https://api.flutter.dev/flutter/services/RestorationManager-class.html |
| A6 | ScenePhase and SceneStorage are iOS 14.0+; SceneStorage must be light, not for sensitive data, destroyed when the scene is destroyed | CONFIRMED | DocC JSON swiftui/scenephase, swiftui/scenestorage |
| A6 | UIKit can disconnect a background or suspended scene at any time | CONFIRMED | https://developer.apple.com/documentation/uikit/managing-your-app-s-life-cycle |
| A7 | Choreographer coordinates animation, input and drawing from display pulses; API 16 | CONFIRMED | https://developer.android.com/reference/android/view/Choreographer |
| A7 | Budgets 16, 11 and 8 ms; overrunning by 1 ms drops the frame | CONFIRMED | https://developer.android.com/topic/performance/vitals/render |
| A7 | Flutter drawFrame order: animation, build, layout, compositing bits, paint, compositing, semantics, finalization, post-frame | CONFIRMED | https://api.flutter.dev/flutter/widgets/WidgetsBinding/drawFrame.html |
| A7 | FrameTiming.buildDuration (UI thread), rasterDuration (raster thread), totalSpan (vsync start to raster finish) | CONFIRMED | https://api.flutter.dev/flutter/dart-ui/FrameTiming-class.html |
| A7 | Views: measure and layout passes top-down, draw pre-order; Compose: composition, layout, drawing | CONFIRMED | https://developer.android.com/guide/topics/ui/how-android-draws , https://developer.android.com/develop/ui/compose/phases |
| A7 | CADisplayLink syncs drawing to refresh rate; preferredFrameRateRange is a best attempt, affected by Low Power Mode, thermal state and accessibility; iOS 15.0 | CONFIRMED | DocC JSON quartzcore/cadisplaylink and /preferredframeraterange |
| A7 | CADisableMinimumFrameDurationOnPhone lets the app request any rate the display supports | CONFIRMED | DocC JSON bundleresources/information-property-list/cadisableminimumframedurationonphone |
| A7 | setNeedsLayout batches into the next update cycle; do not call layoutSubviews directly | CONFIRMED | DocC JSON uikit/uiview/setneedslayout(), layoutsubviews() |
| A7 | Impeller default on iOS and Android API 29+ | CONFIRMED ("As of the 3.27 release") | https://docs.flutter.dev/perf/impeller |

### Batch 2 compile checks

| lesson | snippet | tool | result |
|---|---|---|---|
| A6 | `lib/main.dart` CounterPage (RestorationMixin + observer) | `flutter analyze`, scratch project | PASS |
| A6 | `LifecycleLab.swift` (@SceneStorage, scenePhase onChange) | `swiftc -typecheck`, Swift 5 and 6, iOS 17 | PASS |
| A6 | `LifecycleLab.kt` (remember vs rememberSaveable) | none (docs only) | not compiled |
| A7 | `lib/main.dart` FrameLab (addTimingsCallback) | `flutter analyze`, scratch project | PASS |
| A7 | `FrameLab.swift` (CADisplayLink, CAFrameRateRange) | `swiftc -typecheck`, Swift 5 and 6, iOS 15 | PASS |
| A7 | `FrameProbe.kt`, `FrameLab.kt` | none (docs only) | not compiled |

| A8 | Framework, engine, embedder, runner roles; embedder languages (Java/C++ Android, Swift/ObjC iOS) | CONFIRMED | https://docs.flutter.dev/resources/architectural-overview |
| A8 | Flutter bypasses system UI widget libraries; Impeller ships with the app | CONFIRMED (quoted) | same page |
| A8 | Android loads Flutter as an Activity with a FlutterView (view or texture); iOS uses FlutterViewController + FlutterEngine (Metal or OpenGL) | CONFIRMED | same page |
| A8 | UI and platform threads merged on Android and iOS as of 3.29 | CONFIRMED | same page |
| A8 | Android platform-view modes: texture layer (default; janky quick scrolling; SurfaceView accessibility loss) and hybrid composition (thread merging degrades FPS); HCPP experimental, API 34+, Vulkan, Impeller | CONFIRMED | https://docs.flutter.dev/platform-integration/platform-views |
| A8 | iOS uses only hybrid composition; ShaderMask and ColorFiltered unsupported; BackdropFilter with limits; screenshot-as-texture suggestion | CONFIRMED | https://docs.flutter.dev/platform-integration/ios/platform-views |
| A8 | Test with TalkBack and VoiceOver; showSemanticsDebugger overlays framework accessibility information | CONFIRMED | https://docs.flutter.dev/ui/accessibility , https://api.flutter.dev/flutter/material/MaterialApp/showSemanticsDebugger.html |
| A8 | Material and Cupertino are Flutter's own implementations of those design languages | CONFIRMED (overview: composition primitives to implement the Material or iOS design languages) | architectural overview |
| A8 | `webview_flutter` Android mode | NOT VERIFIED; the lesson says so | none |
| A8 compile | `lib/main.dart` EngineLab | `flutter analyze` PASS | scratch project |
| A8 compile | `ViewDump.swift` | `swiftc -typecheck` Swift 5 and 6, iOS 15: PASS | |
| A8 compile | `ViewDump.kt`, `MainActivity.kt` | none (View/ViewGroup API; not compiled) | |
| A9 | Android heap is generational; GC frees unreachable objects; app does not control when; GC during animation can pass 16 ms; releasing references is the only way to release memory | CONFIRMED | https://developer.android.com/topic/performance/memory-overview |
| A9 | ART GC: mostly concurrent with a single pause, concurrent copying, pause independent of heap size | CONFIRMED (AOSP wording) | https://source.android.com/docs/core/runtime |
| A9 | Dart VM allocates at creation and releases when unused; root object, reachability, retaining path; disposable objects | CONFIRMED | https://docs.flutter.dev/tools/devtools/memory |
| A9 | Finalizer callback "may" be called when a value becomes inaccessible | CONFIRMED | https://api.dart.dev/stable/dart-core/Finalizer-class.html |
| A9 | ARC: frees class instances when no longer needed; only classes; cycles fixed with weak or unowned; weak when the other has a shorter lifetime | CONFIRMED (DocC JSON of the Swift book) | https://docs.swift.org/swift-book/data/documentation/the-swift-programming-language/automaticreferencecounting.json |
| A9 | GC events can be seen in Logcat | CONFIRMED (profiler page wording) | https://developer.android.com/studio/profile/memory-profiler |
| A9 compile | `gc_lab.dart` | `dart analyze` PASS; run twice | |
| A9 compile | `main.swift` Resource, `a9_cycle.swift` | `swiftc` Swift 5 run, Swift 6 typecheck: PASS | |
| A9 compile | `GcLab.kt` | none (docs only) | |
| A10 | GC cannot prevent leaks: unneeded objects still referenced from globals, statics or long-lived objects; closures and BuildContext pitfalls; leak vs bloat; Diff Snapshots, Trace Instances, retaining path | CONFIRMED | https://docs.flutter.dev/tools/devtools/memory |
| A10 | Leaked memory is retained in the background, forces GC events, the system eventually kills the process | CONFIRMED | https://developer.android.com/studio/profile/memory-profiler |
| A10 | Heap dump class filter "Show activity/fragment leaks"; Depth = shortest hops from any GC root | CONFIRMED | same page |
| A10 | LeakCanary is a memory leak detection library for Android | CONFIRMED (self-description) | https://square.github.io/leakcanary/ |
| A10 | Timer.cancel can be called more than once; StreamSubscription.cancel returns a Future for cleanup; State.dispose releases retained resources and unsubscribes; AnimationController.dispose releases resources | CONFIRMED | api.dart.dev Timer/cancel, StreamSubscription/cancel; api.flutter.dev State/dispose, AnimationController/dispose |
| A10 | Memory graph shows how regions refer to each other; Malloc Stack for allocation traces; Allocations Generations view; `leaks` CLI on exported graph | CONFIRMED | DocC JSON xcode/gathering-information-about-memory-use |
| A10 | Swift strong reference cycle through a closure capturing self; capture list fixes it | CONFIRMED and run locally | Swift book DocC JSON |
| A10 repo | DateCubit, PrayersTimesCubit, QiblaCubit cancel timers and subscriptions in close() paths | READ, HEAD d02b349 | repo files (read only) |
| A11 | Dart: event loop, isolates with own memory and event loop, closure captured values copied, messages between isolates | CONFIRMED | https://dart.dev/language/concurrency , https://api.dart.dev/stable/dart-isolate/Isolate/run.html |
| A11 | Kotlin: coroutines run on OS-managed threads; 100 coroutines x 1000 increments on Dispatchers.Default "highly unlikely to ever print the expected total"; volatile does not fix it; AtomicInteger / Mutex / confinement; structured concurrency cancels children | CONFIRMED | https://kotlinlang.org/docs/shared-mutable-state-and-concurrency.html , https://kotlinlang.org/docs/coroutines-basics.html |
| A11 | Swift: await marks suspension points; actors allow one task at a time; most data races are compile-time errors with language concurrency support | CONFIRMED (DocC JSON of the Swift book) | https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/ |
| A11 | Swift 5 mode compiles unsafe captured-var counter (994-998 of 1000 in 5 runs); Swift 6 mode rejects it | OBSERVED locally, swiftc 6.2.4, `swiftc -c` (D-025) | scratch |
| A11 compile | `conc_lab.dart` | `dart analyze` PASS, run | |
| A11 compile | Counter actor Swift | `swiftc -c` Swift 5 and 6 PASS, run prints 1000 | |
| A11 compile | `CounterLab.kt` | none (docs only) | |
| A11 repo | notification_media_handler.dart / font_download_notification_coordinator.dart use IsolateNameServer ports | READ; isolate separation of the two sides NOT VERIFIED | repo files (read only) |

## Part A, batch 3 source log (A12-A17)

| lesson | claim | status | source |
|---|---|---|---|
| A12 | HTTP is a client-server request/response protocol; stateless, cookies add stateful sessions | CONFIRMED | https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview |
| A12 | TLS gives encryption, integrity, authentication; HTTPS defends against a manipulator in the middle | CONFIRMED | https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security |
| A12 | Android cleartext default: enabled up to API 27, disabled from API 28; domain-config can opt in per domain | CONFIRMED | https://developer.android.com/privacy-and-security/security-config |
| A12 | ATS default since iOS 9 SDK; TLS 1.2+, strong certificates; does not apply to lower-level interfaces; default trust evaluation checks | CONFIRMED (DocC JSON) | https://developer.apple.com/documentation/security/preventing-insecure-network-connections |
| A12 | INTERNET and ACCESS_NETWORK_STATE are normal permissions granted at install; NetworkOnMainThreadException on the main thread; Retrofit, Ktor listed | CONFIRMED | https://developer.android.com/develop/connectivity/network-ops/connecting |
| A12 | Flutter recipe: INTERNET permission, macOS network client entitlement, jsonDecode, pattern-matching fromJson with FormatException, avoid dart:io directly | CONFIRMED | https://docs.flutter.dev/cookbook/networking/fetch-data |
| A12 | HttpURLConnection: 404 can cause FileNotFoundException in connect (getErrorStream docs) | CONFIRMED | https://developer.android.com/reference/java/net/HttpURLConnection |
| A12 | Json.decodeFromString, @Serializable | CONFIRMED | https://kotlinlang.org/docs/serialization-get-started.html |
| A12 | ATS applied to dart:io sockets; precedence of usesCleartextTraffic vs network security config; kotlinx.serialization unknown keys; SerializationException name | NOT VERIFIED (stated as such in the lesson; SerializationException is from library API knowledge, not an opened page) | none |
| A12 compile | `net_lab.dart` | `dart analyze` (avoid_print infos only), run PASS | scratch flutter_lab/tool |
| A12 compile | `a12m/main.swift` | `swiftc -c` Swift 5 and 6 PASS; run PASS | scratch |
| A12 compile | `RecitersClient.kt` | none (docs only) | |
| A12 repo | DioClient timeouts, INTERNET, usesCleartextTraffic, network_security_config, no ATS key, no retrofit/json_serializable imports | READ, HEAD d02b349 | repo files (read only) |
| A13 | shared_preferences wraps NSUserDefaults/SharedPreferences; types; writes may be async with no guarantee, not for critical data; SharedPreferencesAsync/WithCache since 2.3.0, legacy API; cache stale with isolates/engines/native changes, reload | CONFIRMED | https://pub.dev/packages/shared_preferences |
| A13 | Flutter recipes: path_provider + dart:io; temporary (cache) cleared any time; documents cleared only when app deleted; not on web; setters update memory then persist | CONFIRMED | https://docs.flutter.dev/cookbook/persistence/reading-writing-files , .../key-value |
| A13 | Android storage options (app-specific, shared, preferences, databases); internal storage private, encrypted API 29+, removed on uninstall | CONFIRMED | https://developer.android.com/training/data-storage , .../app-specific |
| A13 | DataStore: Flow/coroutines, async consistent transactional; ideal for small data, no partial updates or referential integrity; migrate from SharedPreferences; use Room for large | CONFIRMED | https://developer.android.com/topic/libraries/architecture/datastore |
| A13 | Room: compile-time SQL verification, less boilerplate, migration paths, abstraction over SQLite | CONFIRMED | https://developer.android.com/training/data-storage/room |
| A13 | UserDefaults: nonsensitive settings; unencrypted on disk; sensitive data to Keychain | CONFIRMED (DocC JSON) | https://developer.apple.com/documentation/foundation/userdefaults |
| A13 | SwiftData: @Model macro, model context, combines Core Data persistence with Swift concurrency; introduced iOS 17, macOS 14 | CONFIRMED (DocC JSON metadata) | https://developer.apple.com/documentation/swiftdata |
| A13 | iOS directories: Documents (user content, shared, backed up), Library/Application Support and Caches hidden, Caches not backed up, tmp may be purged | CONFIRMED | https://developer.apple.com/library/archive/documentation/FileManagement/Conceptual/FileSystemProgrammingGuide/FileSystemOverview/FileSystemOverview.html |
| A13 | sqflite, drift, Isar as options; how to exclude from iOS backup | NOT VERIFIED (the lesson says so) | none |
| A13 compile | `persist_lab.dart` | analyze PASS, run x3 | scratch dart_lab |
| A13 compile | `prefs_lab.dart` | analyze PASS (not run) | scratch flutter_lab/tool |
| A13 compile | `a13m` counter, `a13u` UserDefaults, `a13d` SwiftData | `swiftc -c` Swift 5 and 6 PASS; counter run x2 | scratch |
| A13 compile | `Persistence.kt` | none (docs only) | |
| A13 repo | shared_preferences in 24 files; 9 Hive openBox calls; no SQL package; path_provider dirs | READ, HEAD d02b349 | repo files (read only) |
| A14 | Android permission types: install-time (normal, signature), runtime (dangerous), special (settings toggles, e.g. drawing over other apps) | CONFIRMED | https://developer.android.com/guide/topics/permissions/overview |
| A14 | Request guide: explain why before requesting; shouldShowRequestPermissionRationale; deny more than once = no dialog, treated as permanent; may be denied automatically, re-check each time; ActivityResultContracts flow | CONFIRMED | https://developer.android.com/training/permissions/requesting |
| A14 | POST_NOTIFICATIONS runtime permission (Android 13+); not needed to launch a foreground service but a notification is still required | CONFIRMED | https://developer.android.com/develop/ui/views/notifications/notification-permission |
| A14 | Core Location: one-time interruption then status stored; request when the feature is engaged; When in Use preferred, Always only when necessary; usage string required for When in Use | CONFIRMED (DocC JSON) | https://developer.apple.com/documentation/corelocation/requesting-authorization-to-use-location-services |
| A14 | NSLocationWhenInUseUsageDescription: message why location is requested in foreground; required for foreground location APIs | CONFIRMED (DocC JSON) | https://developer.apple.com/documentation/bundleresources/information-property-list/nslocationwheninuseusagedescription |
| A14 | PrivacyInfo.xcprivacy records data collected and required-reasons APIs | CONFIRMED (DocC JSON) | https://developer.apple.com/documentation/bundleresources/privacy-manifest-files |
| A14 | permission_handler: Android permanent denial only from request(); notification shows no dialog; systemAlertWindow opens settings; iOS SPM compiles a permission in only when its Info.plist key is present | CONFIRMED | https://pub.dev/packages/permission_handler |
| A14 | Protection levels of WAKE_LOCK/VIBRATE/RECEIVE_BOOT_COMPLETED/SCHEDULE_EXACT_ALARM/FGS permissions; iOS notification authorization API | NOT VERIFIED (the lesson says so) | none |
| A14 compile | `perm_lab.dart` | analyze PASS (not run) | scratch flutter_lab/tool |
| A14 compile | `a14m/main.swift` | `swiftc -c` Swift 5 and 6 PASS; run prints notDetermined | scratch |
| A14 compile | `CameraPermission.kt` | none (docs only) | |
| A14 repo | 12 uses-permission, camera required=false, 2 iOS purpose strings, Geolocator flow with deniedForever dialog, no PrivacyInfo.xcprivacy tracked | READ, HEAD d02b349 | repo files (read only) |
| A15 | Hard-coded secrets retrievable easily with reverse engineering tools; use KeyChain or Android Keystore provider; AES-GCM KeyGenParameterSpec sample | CONFIRMED | https://developer.android.com/privacy-and-security/risks/hardcoded-cryptographic-secrets |
| A15 | Keystore: keys non-exportable, usage restrictions, user authentication, StrongBox KeyMint API 28+ | CONFIRMED | https://developer.android.com/privacy-and-security/keystore |
| A15 | Internal storage files accessible only to your app by default | CONFIRMED | https://developer.android.com/privacy-and-security/security-tips |
| A15 | Keychain: encrypted database for small secrets; best place for passwords and keys; SecItemAdd; generic password class; WhenUnlockedThisDeviceOnly does not migrate to a new device | CONFIRMED (DocC JSON) | https://developer.apple.com/documentation/security/keychain-services , .../storing-keys-in-the-keychain , .../secitemadd(_:_:) , .../ksecclassgenericpassword , .../ksecattraccessiblewhenunlockedthisdeviceonly |
| A15 | flutter_secure_storage: Keychain on iOS/macOS; RSA OAEP + AES-GCM defaults on Android 10+; encryptedSharedPreferences no longer recommended; auto backup can cause Failed to unwrap key; allowBackup=false | CONFIRMED | https://pub.dev/packages/flutter_secure_storage |
| A15 | Obfuscation: release builds only, renames symbols, does not encrypt resources; storing secrets in an app is poor practice | CONFIRMED | https://docs.flutter.dev/deployment/obfuscate |
| A15 | Firebase API keys: not used to control access; Security Rules and App Check do; OK in code/checked-in config; restrict other API keys | CONFIRMED | https://firebase.google.com/docs/projects/api-keys |
| A15 | Project's non-Firebase API-key restrictions; release minify defaults | NOT VERIFIED (the lesson says so) | none |
| A15 compile | `leak.dart` | `dart compile exe` + grep: string found | scratch sec_lab |
| A15 compile | `leak` Swift | `swiftc -O` + grep: string found | scratch sec_lab |
| A15 compile | `a15m` Keychain | `swiftc -c` Swift 5 and 6 PASS (not run) | scratch |
| A15 compile | `secure_lab.dart` | analyze PASS (not run) | scratch flutter_lab/tool |
| A15 compile | `TokenCrypto.kt` | none (docs only) | |
| A15 repo | no flutter_secure_storage; Firebase config tracked; key.properties/*.jks ignored and untracked; no allowBackup attribute; no minify option in build.gradle.kts | READ, HEAD d02b349 | repo files (read only) |
| A16 | Android uses an upload key and an app signing key; users download APK signed with the app signing key; key.properties fields; versionCode/versionName from pubspec version; AAB preferred; code shrinking always on in release | CONFIRMED | https://docs.flutter.dev/deployment/android |
| A16 | iOS: Bundle ID registered with Apple plus App Store Connect record; build name/number from pubspec, overridable on flutter build ipa | CONFIRMED | https://docs.flutter.dev/deployment/ios |
| A16 | Sign AAB with upload key and Play App Signing handles the rest | CONFIRMED | https://developer.android.com/studio/publish/app-signing |
| A16 | AAB is a publishing format deferring APK generation and signing to Google Play; new apps required to use AAB since Aug 2021 | CONFIRMED | https://developer.android.com/guide/app-bundle |
| A16 | versionCode: positive integer, internal, anti-downgrade, must increase, max 2100000000; versionName shown to users | CONFIRMED | https://developer.android.com/studio/publish/versioning |
| A16 | Xcode cloud-managed signing certificates; Developer Program for TestFlight/App Store; archive via Product > Archive; Validate App | CONFIRMED (DocC JSON) | https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases |
| A16 | Lost-upload-key procedure; `--flavor` flag; why some codesign offsets are not detected; jar rename effect | NOT VERIFIED (the lesson says so) | none |
| A16 compile | `ver_lab.dart` | analyze PASS, run | scratch |
| A16 compile | keytool/jarsigner and codesign terminal blocks | RUN in scratch sign_lab (throwaway keystore) | scratch |
| A16 compile | Gradle snippet | none (docs only) | |
| A16 repo | version 1.0.0+1, two flavors, release signing with debug fallback, proguardFiles, no DEVELOPMENT_TEAM | READ, HEAD d02b349 | repo files (read only) |
| A17 | Flutter accessibility basics: label controls, test with TalkBack/VoiceOver, contrast >= 4.5:1, tappable targets >= 48x48 | CONFIRMED | https://docs.flutter.dev/ui/accessibility |
| A17 | Guideline matchers: androidTapTargetGuideline (48x48), iOSTapTargetGuideline (44x44), labeledTapTargetGuideline, textContrastGuideline | CONFIRMED and RUN locally | https://docs.flutter.dev/ui/accessibility/accessibility-testing |
| A17 | Semantics widget annotates the widget tree with the meaning of widgets for assistive technologies; MergeSemantics | CONFIRMED | https://api.flutter.dev/flutter/widgets/Semantics-class.html |
| A17 | TalkBack and Switch Access descriptions; 48dp minimum touch target; Material components set it internally; contentDescription via semantics modifier | CONFIRMED | https://developer.android.com/guide/topics/ui/accessibility/principles |
| A17 | Compose semantics: Icon contentDescription, clearAndSetSemantics | CONFIRMED | https://developer.android.com/develop/ui/compose/accessibility/semantics |
| A17 | accessibilityLabel: label for views without text; do not write "Play button" | CONFIRMED (DocC JSON) | https://developer.apple.com/documentation/swiftui/view/accessibilitylabel(_:) |
| A17 | Apple accessibility overview, captions example | CONFIRMED (DocC JSON) | https://developer.apple.com/documentation/accessibility |
| A17 | WCAG 2.2: contrast 4.5:1 / 3:1 large; relative luminance and contrast ratio formulas; target size minimum 24x24 CSS px | CONFIRMED | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html , https://www.w3.org/TR/WCAG22/ , .../target-size-minimum.html |
| A17 | Android and iOS dynamic text size behaviour; Apple 44 pt minimum; generosity of the app's text-scale cap | NOT VERIFIED (the lesson says so) | none |
| A17 compile | `a11y_lab_test.dart`, `a11y_fixed_test.dart` | `flutter test` RUN (1 pass + 2 expected failures; fixed: 2 pass) | scratch flutter_lab/test |
| A17 compile | `contrast_lab.dart` | analyze PASS, run | scratch dart_lab |
| A17 compile | `a17m` SwiftUI | `swiftc -c -parse-as-library` Swift 5 and 6 PASS | scratch |
| A17 compile | `PlayButton.kt` | none (docs only) | |
| A17 repo | Semantics in 10 files, tooltip in 19, text scale clamp in home_header, 48 dp constraints, no meetsGuideline tests | READ, HEAD d02b349 | repo files (read only) |
