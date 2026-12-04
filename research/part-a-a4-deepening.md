# A4 deepening: ANR timers, tool walkthroughs, lab, videos (2026-12-03)

Lesson: `fundamentals/anr-and-watchdog` (en + ar). Decision: D-048. Scratch paths below are written as `<tmp>/…`; no device serials or IPs are recorded.

## 1. Sources opened (final URLs, all HTTP 200 on 2026-12-03)

### Android
| URL | Used for |
|---|---|
| https://developer.android.com/topic/performance/anrs/diagnose-and-fix-anrs | per-type timeouts (AOSP/Pixel, "can vary by OEM"): input 5 s, no focused window 5 s, broadcast 10 s / 10–20 s (A14+) with FLAG_RECEIVER_FOREGROUND and 60 s / 60–120 s without, flg bit 0x10000000, cold start counted, goAsync timer ends at PendingResult.finish, registerReceiver on a non-main thread, execute service 20 s / 200 s, content provider via setDetectNotResponding, Perfetto thread state (running vs runnable) |
| https://developer.android.com/topic/performance/issues/anr | final URL of the old `topic/performance/vitals/anr` (redirect). ANR conditions list (startForeground 5 s, JobService "a few seconds", silent ≤A13 / explicit ≥A14), Show all ANRs, `/data/anr/anr_*` with `adb root`, Take bug report / `adb bugreport` for a physical device |
| https://developer.android.com/topic/performance/anrs/keep-your-app-responsive | coroutines off the main thread, goAsync + finish, WorkManager for work longer than a few seconds |
| https://developer.android.com/topic/performance/issues/render | final URL of `vitals/render`. 16 ms; slow 16–700 ms, frozen 700 ms–5 s, ANR > 5 s |
| https://developer.android.com/develop/background-work/background-tasks/broadcasts | onReceive runs on the main thread; goAsync "under 10 seconds"; Handler / scheduler argument |
| https://developer.android.com/develop/background-work/services | a service runs in the main thread of its process by default; WorkManager preferred |
| https://developer.android.com/develop/background-work/services/fgs | startForegroundService / startForeground |
| https://developer.android.com/studio/profile | profileable vs debuggable, More actions → Profile 'app' with low overhead / with complete data, Start profiler task |
| https://developer.android.com/studio/profile/jank-detection | Janky frames track under Display (API 31+), red portion past deadline, M to zoom, All Frames / Lifecycle |
| https://developer.android.com/studio/profile/cpu-profiler | final URL of `record-traces`: "Record a system trace", Display/Threads tracks, W/A/S/D shortcuts |
| https://developer.android.com/studio/profile/record-java-kotlin-methods | Find CPU Hotspots task |
| https://developer.android.com/studio/profile/inspect-app-live | View Live Telemetry task |
| https://developer.android.com/reference/android/app/ApplicationExitInfo | API 30, REASON_ANR, getTraceInputStream |
| https://developer.android.com/reference/android/os/StrictMode | ThreadPolicy, penaltyLog / penaltyDeath |
| https://developer.android.com/reference/android/content/BroadcastReceiver | goAsync, PendingResult |
| https://developer.android.com/topic/performance/jankstats | JankStats on FrameMetrics, state attached to janky frames |
| https://developer.android.com/studio/debug/dev-options | Profile GPU Rendering → On screen as bars |
| https://developer.android.com/tools/dumpsys | `dumpsys gfxinfo <package>` and `framestats` |
| https://developer.android.com/studio/debug/bug-report | bug reports |
| https://developer.android.com/topic/performance/tracing | system tracing overview |
| https://developer.android.com/google/play/vitals | final URL of `topic/performance/vitals`: user-perceived ANR rate as a core vital |
| https://perfetto.dev/docs/ , https://perfetto.dev/docs/data-sources/frametimeline , https://ui.perfetto.dev | Perfetto UI, FrameTimeline |

404s found (not cited): `studio/profile/capture-system-activities`, `studio/profile/find-cpu-hotspots`, `studio/profile/chart-glossary`. Redirects: `training/testing/performance` → `testing/fundamentals`.

### Apple (DocC JSON fetched, cited by human URL, D-009)
| URL | Used for |
|---|---|
| https://developer.apple.com/documentation/xcode/addressing-watchdog-terminations | 0x8badf00d; scene-create vs scene-update; example "exhausted real (wall clock) time allowance of 19.97 seconds"; Elapsed total / application CPU time reading; 4-of-5-seconds backtrace example; `init(contentsOf:)`, XMLParser, NSData |
| https://developer.apple.com/documentation/xcode/understanding-hangs-in-your-app | < 100 ms rarely noticeable; tools report > 250 ms; Hangs instrument allows lower thresholds |
| https://developer.apple.com/documentation/xcode/improving-app-responsiveness | Settings → Developer → Hang Detection (development-signed and TestFlight builds, tailspin import); Time Profiler / CPU Profiler / Hitches templates include Hangs (Instruments 14, iOS 16); Animation Hitches template; "best to run your app on a real device" for hitches |
| https://developer.apple.com/documentation/xcode/diagnosing-performance-issues-early | Thread Performance Checker on by default for Run; Product → Scheme → Edit Scheme → Run → Diagnostics; disable for profiling |
| https://developer.apple.com/documentation/xcode/analyzing-responsiveness-issues-in-your-shipping-app | Organizer hang rate (s/hour, > 250 ms, median and 90th percentile); backtrace sampled at ≥ 1 s |
| https://developer.apple.com/documentation/xcode/understanding-hitches-in-your-app | hitch rate ms/s: ≤ 10 good, ≤ 25 warning, ≤ 50 critical, > 50 immediate attention |
| https://developer.apple.com/documentation/xcode/understanding-user-interface-responsiveness | render loop background |
| https://developer.apple.com/documentation/xcode/reducing-your-app-s-launch-time | launch background |
| https://developer.apple.com/tutorials/instruments/getting-started-with-hang-analysis | "Severe Hang" label; busy vs blocked; Thread State Trace for blocked main thread (the `documentation/…` path 404s; the tutorial lives under `/tutorials/instruments/`) |
| https://developer.apple.com/documentation/metrickit/mxhangdiagnostic , https://developer.apple.com/documentation/metrickit/mxappresponsivenessmetric | MetricKit hang reports |

Not documented by Apple (lesson uses `<Verify />`): whether the watchdog acts the same in the Simulator or under the debugger.

### Flutter / Dart
| URL | Used for |
|---|---|
| https://docs.flutter.dev/perf/ui-performance | profile mode, real device, emulators not indicative; performance overlay (P key, 300 frames, raster top / UI bottom). Page footer: "reflects Flutter 3.50, last updated 2026-07-31". It still describes a separate platform thread; the lesson keeps the thread-merge-since-3.29 wording from A3. |
| https://docs.flutter.dev/tools/devtools/performance | frames chart, red overlay > ~16 ms, shader compilation dark red, Frame analysis, Timeline events (dart:developer Timeline / TimelineTask), Enhance tracing (Track widget builds / layouts / paints), More debugging options |
| https://docs.flutter.dev/tools/devtools/cpu-profiler | Record / Stop, Call tree, Bottom up, Method table, Flame chart, Load all CPU samples, --profile-startup |
| https://docs.flutter.dev/testing/build-modes , https://docs.flutter.dev/perf/rendering-performance , https://docs.flutter.dev/perf/isolates , https://docs.flutter.dev/tools/devtools | background |
| https://api.dart.dev/dart-io/sleep.html | final URL of `api.dart.dev/stable/dart-io/sleep.html` |

## 2. Videos (each opened; metadata read from the page)

YouTube metadata from `ytInitialPlayerResponse.microformat.playerMicroformatRenderer` (title, ownerChannelName, publishDate, lengthSeconds). Apple metadata from the session page's `datePublished`.

| Platform | Title | Channel / source | Published | Length | URL |
|---|---|---|---|---|---|
| Android (official) | Introducing Android Performance Analyzer - The Next Evolution in Profiling for Android | Android Developers | 2026-05-23 | 6:19 (379 s) | https://www.youtube.com/watch?v=peplbYt0Ohg |
| Android (community) | Debugging Android ANRs at Scale: Lessons from Building a Mobile Profiler (YouTube title is cut: "…Building a Mo... - Maciej, Maël \| next app devCon 2026"; full title from the description) | nextapp devCon | 2026-11-05 | 36:01 (2161 s) | https://www.youtube.com/watch?v=Dm2WiAUpKMs |
| Flutter (official) | Intro to Dart and Flutter DevTools | Flutter | 2026-03-25 | 4:10 (250 s) | https://www.youtube.com/watch?v=CIfLE0CShbg |
| Flutter (community) | Flutter DevTools Performance View: Find & Fix UI Jank \| DevTools Series Ep 2 | Asyncapp | 2026-11-29 | 21:41 (1301 s) | https://www.youtube.com/watch?v=mGjnvEcAZTs |
| Flutter (community) | Exploring Flutter DevTools: Performance | Mikhail Zotyev | 2026-11-20 | 30:30 (1830 s) | https://www.youtube.com/watch?v=xtBRVwk9uDA |
| iOS (official) | Profile, fix, and verify: Improve app responsiveness with Instruments (WWDC26 268) | Apple Developer | 2026-06-08 | 26:43 | https://developer.apple.com/videos/play/wwdc2026/268/ |
| iOS (official, older) | Analyze hangs with Instruments (WWDC23 10248) | Apple Developer | 2023-06-08 | | https://developer.apple.com/videos/play/wwdc2023/10248/ |
| iOS (official, older) | Track down hangs with Xcode and on-device detection (WWDC22 10082) | Apple Developer | 2022-06-09 | | https://developer.apple.com/videos/play/wwdc2022/10082/ |

Seen but not listed in the lesson: "Build a responsive camera app that launches quickly" (WWDC26 303, 2026-06-08), camera-specific. No official Google video about ANRs from 2026 was found (YouTube search with the this-year filter and the Android Developers channel search).

## 3. Lab (real runs)

Environment: macOS host, Android SDK (platform-tools, emulator, build-tools 36.0.0, platform android-36), image `system-images;android-37.0;google_apis_playstore;x86_64` ("Android 17", user/release-keys), AVD `Medium_Phone_API_37.0` created in `<tmp>/avd` through `ANDROID_AVD_HOME`, headless `-gpu host` (rendering fell back to software). Kotlin 2.3.20 (`~/tools/kotlinc`), JDK 21. No Gradle: nothing written to `~/.gradle`.

Build (package `dev.nativeacademy.anrlab`, minSdk 30, targetSdk 36; sources `MainActivity.kt`, `Receivers.kt`, `Services.kt`; manifest with exported SlowReceiver, AsyncReceiver, SlowService, SlowForegroundService of type specialUse):
```
kotlinc src -cp android-36/android.jar -d out/classes -jvm-target 17
d8 --min-api 30 --lib android.jar --output out/dex out/classes/**/*.class kotlin-stdlib.jar
aapt2 link -o out/base.apk -I android.jar --manifest AndroidManifest.xml --min-sdk-version 30 --target-sdk-version 36
(zip dex into the apk) → zipalign → apksigner sign --ks ~/.android/debug.keystore
```
d8 printed Kotlin metadata version warnings (2.3.0 vs 2.2.0); harmless.

### Results
| Case | Command / action | Observed |
|---|---|---|
| StrictMode | tap "Write a file on the main thread" | tag `StrictMode`: `DiskReadViolation` (~96 ms) and `DiskWriteViolation` (~15 ms) |
| Input ANR | tap "Block the main thread for 10 s", then tap the screen | InputDispatcher "is not responding. Waited 5015ms for MotionEvent"; ActivityManager `ANR in dev.nativeacademy.anrlab (dev.nativeacademy.anrlab/.MainActivity)`, `Reason: Input dispatching timed out (… Waited 5015ms for MotionEvent)`. Dialog "AnrLab isn't responding" (Close app / Wait) appeared several seconds later, after the stack dump (screenshot `src/assets/lessons/anr-dialog-api37.png`, 360×800) |
| ApplicationExitInfo | Close app, relaunch | `exit reason=6 anr=true desc=user request after error: Input dispatching timed out (…)`; trace head `Subject: Input dispatching timed out …`, `Timeout: 5015` |
| ANR trace without root | `adb shell dumpsys dropbox --print data_app_anr` | `Process: dev.nativeacademy.anrlab`, `Foreground: Yes`, `Subject: Input dispatching timed out (… Waited 5015ms for MotionEvent).`, main stack `"main" prio=5 tid=1 Sleeping … at java.lang.Thread.sleep … at dev.nativeacademy.anrlab.MainActivity.onCreate$lambda$2$0(MainActivity.kt:33)` |
| Root | `adb root`; `adb shell ls /data/anr`; pull | "adbd cannot run as root in production builds"; listing shows `anr_*` files; pull/cat → Permission denied |
| Broadcast, flag, app in front | `adb shell am broadcast -n dev.nativeacademy.anrlab/.SlowReceiver --receiver-foreground --ei seconds 30` | onReceive on thread `main` 14:50:45.434; ANR 14:50:55.431 (10.0 s). Subject `Broadcast of Intent { flg=0x10400010 cmp=dev.nativeacademy.anrlab/.SlowReceiver (has extras) }`, `Timeout: 10001`; stack `SlowReceiver.onReceive(Receivers.kt:13)` ← `ActivityThread.handleReceiver`; dialog shown |
| Broadcast, no flag, app in background | HOME, then the same without `--receiver-foreground`, `--ei seconds 75` | ANR at 60.0 s, `Foreground: No`, `flg=0x400010`, no dialog, "Killing …: bg anr" |
| Show all ANRs | `settings put secure anr_show_background 1` (was null); app process dead; flag broadcast, `--ei seconds 25` | cold start; onReceive 14:53:58.182; ANR 14:54:08.223 (10.0 s); dialog over the home screen. Restored with `settings delete secure anr_show_background` → null |
| Foreground service | `adb shell am start-foreground-service -n …/.SlowForegroundService --ez callStartForeground true --ei seconds 30` | "Timeout executing service" at 20 s; `ANR in …`, `Reason: executing service dev.nativeacademy.anrlab/.SlowForegroundService, waited 20037ms`, Foreground: Yes; dialog shown |
| startForeground not called | `--ez callStartForeground false` with `--ei seconds 3` or `15` (service stops itself) | "Bringing down service while still waiting for start foreground", then crash `RemoteServiceException$ForegroundServiceDidNotStartInTimeException: Context.startForegroundService() did not then call Service.startForeground()` |
| startForeground not called, service kept | `--ei seconds 0 --ez stop false`, app in background | same crash 30.0 s after start (14:59:11.456 → 14:59:41.444); **no ANR at 5 s** (docs say 5 s). Lesson reports both, `<Verify />` |
| Jank | "Jank: 50 ms of work in every frame for 3 s", `dumpsys gfxinfo` | meaningless on this emulator: idle 77 frames 98.70 % janky, p50 105 ms; jank run 70 frames 98.57 % janky, p99 400 ms. Not quoted as numbers in the lesson |
| Incidental | — | a real background broadcast ANR in `com.google.android.gms.persistent` (SIM_STATE_CHANGED) was killed silently as "bg anr" |
| Not run | JobService, ContentProvider, background service 200 s, AsyncReceiver timing, Perfetto UI on a trace | docs only |

Cleanup: lab package uninstalled (`pm list packages` shows 0 matches), `anr_show_background` back to null, animation scales untouched (1.0), emulator killed (no qemu process), scratch AVD, lab, Flutter scratch project and doc dumps deleted from `<tmp>`.

## 4. Snippets checked
| Snippet (lesson tab) | Check | Result |
|---|---|---|
| Flutter `lib/main.dart` (Timeline.timeSync, `_jank`, `_wait`) | fresh `flutter create --offline --platforms android freeze_lab` in `<tmp>`, Flutter 3.47.9 / Dart 3.13.7, `flutter analyze` | No issues found |
| Android `Receivers.kt` and `logLastExits()` (as printed in the lesson, wrapped in an `Activity`) | kotlinc 2.3.20 against android-36 `android.jar` | compiled (3 classes) |
| Android lab app (MainActivity with StrictMode, Choreographer jank, ApplicationExitInfo; receivers; services) | kotlinc + d8 + aapt2, installed and run on API 37 | ran (results above) |
| Android `FreezeLab.kt` (Compose) and StrictMode block | unchanged from the earlier A4 version (docs-checked) | — |
| iOS `FreezeLab.swift`, `HangReporter.swift` | `swiftc -typecheck` for an iOS 17 simulator target (iPhoneSimulator26.2 SDK), Swift 5 and Swift 6 modes | pass |

## 5. Open points
- The `startForeground()` lab result (crash, no 5 s ANR) differs from Android's ANR page; re-test on a physical device.
- Studio's system-trace task name ("Capture System Activities") is not confirmed by a live docs page.
- Flutter and iOS tool walkthroughs are docs-only (no phone or iOS device).
- `rendering-pipeline` (en/ar) and `src/data/concepts/ui.yaml` still cite `topic/performance/vitals/render`, which redirects to `topic/performance/issues/render`; outside this lesson, not changed.
