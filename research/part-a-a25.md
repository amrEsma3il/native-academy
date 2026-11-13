# A25 crash-reporting-analytics: research (2026-11-13)

Toolchain: Dart 3.12.2, Flutter 3.44.9, kotlinc 2.3.20 on JRE 21, Apple Swift 6.2.4, macOS 15.8.1 (x86_64), R8 and retrace 9.4.14. Lab files: scratchpad `a25/` (dart2, dartlab, dartzone, r8lab, ktlab, swiftlab, swift3, swift4).

## Sources opened
- Firebase Crashlytics Flutter get-started: FlutterError.onError = recordFlutterFatalError; PlatformDispatcher.instance.onError with recordError(fatal: true); Analytics for breadcrumbs; --split-debug-info symbol upload (Firebase CLI 11.9.0+); Apple needs Flutter 3.12.0+ and plugin 3.3.4+.
- Customize crash reports (Flutter): custom keys, logs, user ids (Apple, Android, Flutter, Unity); non-fatal sent with next fatal or next start; opt-in; sampling web-only. The per-platform code on this page was not in the fetched text, so no API names from it are used.
- Firebase Android and iOS get-started, deobfuscated-reports pages (Android page text had no mapping-upload wording: not claimed).
- docs.flutter.dev/deployment/obfuscate; developer.android.com/tools/retrace; Apple DocC: diagnosing-issues-using-crash-reports-and-device-logs, adding-identifiable-symbol-names-to-a-crash-report, MetricKit and MXCrashDiagnostic (only one-line descriptions); Thread.UncaughtExceptionHandler; shrink-code and vitals pages (no thresholds used).
- Not usable: firebase.google.com/docs/crashlytics/overview (404).

## Snippets run (all captured output is in the lesson)
1. crash.dart: `dart compile exe -S crash.symbols`, stripped run, `flutter symbolize -i run.txt -d crash.symbols` (frames at lines 8, 4, 14).
2. names.dart: normal `ReciterRepository` vs obfuscated `Ii` via hidden `--extra-gen-snapshot-options=--obfuscate,--save-obfuscation-map` (map pair verified).
3. zone_lab.dart: `dart analyze` clean; fatal and non-fatal lines.
4. R8: Java ReciterRepository and Main, javac -g, jar, r8 --classfile --release --pg-conf --pg-map-output; plain, obfuscated and retraced traces; mapping.txt.
5. CrashHandler.kt: kotlinc 2.3.20; output shown (JVM, not Android).
6. crashlab.swift: compiled with -swift-version 5 and 6; two-step build, dsymutil, strip -x, dwarfdump --uuid, atos, lldb before/after.
7. Re-run 2026-11-13: one-step `swiftc -g -Onone` gave a dSYM whose atos output had no file:line (warning about missing swiftmodule in a temp dir); two-step gave `crashlab.swift:19`. Observed, cause not investigated.

## Unverified / inferred / docs-only
- All Crashlytics usage (nothing run against Firebase). Wiring snippet is the get-started page's code.
- recordError(..., fatal: false) for non-fatal: inferred from the fatal: true example; Android and iOS non-fatal method names deliberately not given.
- What the Crashlytics Gradle plugin does with mapping files: not verified.
- MetricKit delivery timing: not verified; API not run.
- atos resolving names with the binary alone: observed, likely UUID lookup, not proven.
- Kotlin handler run on a desktop JVM; Android runtime behaviour not run.
- `--extra-gen-snapshot-options` is hidden and undocumented; lab shortcut only.
- Whether R8 runs in the lnastaqim release build: not checked. Firebase forensic-audit claims about analytics: not checked.

## Repo commands (read only, HEAD 938abf2)
`git grep -n -iE 'crashlytics' -- pubspec.yaml android ios/Runner.xcodeproj lib`; `git grep -n -E 'FlutterError.onError|PlatformDispatcher|runZonedGuarded|FirebaseAnalytics' -- lib`. Results: package, Gradle plugin (settings apply false + app applies), iOS upload Run Script, no Dart use, no analytics package, no obfuscation flags.

## Data changes
Concepts updated: crash-reporting. Added: symbolication, global-error-handler, non-fatal-error, crash-context (build.yaml). Snapshot key added: crash_reporting_setup.
