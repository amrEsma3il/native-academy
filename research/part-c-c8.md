# Part C: lesson activity-lifecycle (C8)

verified_on: 2026-11-16. Written by the lesson fork. The fork set `status: done` for this lesson only and regenerated CONTENT_MAP. PROGRESS.md was not edited.

## 1. Repo state (read-only)

Branch `v2`, HEAD `4eceb33` at the end (the owner moved branches while the lesson ran; the android/ files read are identical on `feature/smart-khatmas` HEAD `6f70ea9`, read earlier in the session).
- `android/app/src/main/AndroidManifest.xml`: the one `<activity>` (`.MainActivity`) has `launchMode="singleTop"` and `configChanges` with eleven values: orientation, keyboardHidden, keyboard, screenSize, smallestScreenSize, locale, layoutDirection, fontScale, screenLayout, density, uiMode. `windowSoftInputMode="adjustResize"`.
- `MainActivity.kt` overrides `configureFlutterEngine`, `onCreate`, `onNewIntent` only. `grep -rnE 'onSaveInstanceState|onRestoreInstanceState|onConfigurationChanged|onPause|onResume|onStop|onDestroy' android/app/src` = 0 matches.
- Dart: 8 files with `WidgetsBindingObserver`/`AppLifecycleListener`/`didChangeAppLifecycleState` (home_occasion_layer, occasion_scope, notification_cubit, adhan_schedule_coordinator, calendar_notification_service, calender_view, compass_screen, khatma_view). `git grep RestorationMixin|restorationScopeId|RestorableProperty|SceneStorage` in lib, android, ios = 0.
- A fresh `flutter create --no-pub --platforms=android` (Flutter 3.44.9, scratch folder) writes the same `configChanges` string and `launchMode="singleTop"`, and the Flutter SDK's own manifest template has the same string. So the repo did not choose the list.
- Snapshot key added: `activity_lifecycle_usage`. Concepts added (navigation.yaml): `activity-lifecycle`, `configuration-change`, `saved-instance-state`, `launch-mode`. Reused: `app-lifecycle-events`, `state-restoration`.

## 2. Documentation pages opened (curl -sL, 2026-11-16, all 200, 0 redirects)

developer.android.com: guide/components/activities/activity-lifecycle, process-lifecycle, tasks-and-back-stack; guide/topics/resources/runtime-changes; topic/libraries/architecture/saving-states; guide/topics/manifest/activity-element; tools/adb. Also fetched but not cited: guide/components/activities/state-changes (short), topic/libraries/architecture/viewmodel/viewmodel-savedstate, develop/ui/compose/state-saving.
Flutter: api.flutter.dev/flutter/dart-ui/AppLifecycleState.html, docs.flutter.dev/platform-integration/android/restore-state-android (1 MB limit, TransactionTooLargeException, restorationScopeId text read), api.flutter.dev/flutter/widgets/RestorationMixin-mixin.html (opened, not read in detail).
Apple DocC JSON (cited by the human URL, D-009): swiftui/scenephase, swiftui/scenestorage, uikit/uiscenedelegate (abstracts read); also 200: uiscenedelegate/scenedidenterbackground, scenewillresignactive, scene(_:willconnectto:options:), uiviewcontroller/viewdidappear, uiapplication/willterminatenotification (not cited).
The `am kill` command was NOT found on the adb page; the lesson says so.

## 3. The lab

Scratch only: `<scratchpad>/c8lab` (copy of c7lab, no androidx, plain `android.app.Activity`), logs in `c8logs/`. Gradle 8.14.6 from the owner's existing wrapper distribution, `GRADLE_USER_HOME` = `<scratchpad>/c5-guh`, `GRADLE_RO_DEP_CACHE` = `~/.gradle/caches`, `--offline`, AGP 8.13.2, Kotlin plugin 2.3.20, JDK 21, compileSdk 36, applicationId `dev.example.lifecyclelab`. `assembleDebug` built first time (38 s, APK 878 124 bytes).

Device decision: the attached physical phone (Android 12, API 31) was the first choice. `adb install` was refused with `INSTALL_FAILED_USER_RESTRICTED: Install canceled by user` (a vendor restriction on installs over adb). I did NOT change any phone setting to work around it. The phone was only queried read-only (night mode, font scale, wm size, rotation, screen/lock state, `pm list packages` for the lab package) before and after: night mode `yes`, font_scale `1.0`, no display override, lab package absent, both before and after. Then the existing AVD `Medium_Phone_API_37.0` was booted headless (`-no-window -no-audio -no-snapshot -read-only`; about 45 s this time), API 37 / Android 17.

Emulator originals recorded before any change (`c8logs/device-orig.txt`): night mode `no`, font_scale `1.0`, no wm size override, user_rotation 0, accelerometer_rotation 1.

Runs (logcat filtered to tag C8LAB at priority I; `c8logs/runA.txt` ... `runD.txt`, `run1.txt`):
- A: cold start; dark mode on (recreation, savedTaps preserved, memoryTaps 0 then 1 after one tap while savedTaps 3); font scale 1.3 (recreation); restore font scale 1.0 and night no (two more recreations).
- B: HOME with a long wait (onPause, about 2.2 s later onStop and onSaveInstanceState), return (onRestart, onStart, onResume); BACK on the root activity (isFinishing=true, onDestroy, next launch savedState=null, same pid); relaunch.
- C: `HandledActivity` (configChanges declared): dark mode and font scale produced only onConfigurationChanged, same instance; restore.
- D: three taps, HOME, `am kill`, reopen: pid 5629 to 5839, `savedState=present(savedTaps=3)`.
Taps sent with `adb shell input tap` were sometimes lost while the app was still starting (a first run of A and C1 lost them); the lesson quotes only runs where the tap lines are present or where taps are not needed.
One unexplained observation: on the very first launch after install, MainActivity (no configChanges) received one `onConfigurationChanged night=false fontScale=1.0`. Not reproduced in about six later cold starts. Stated in the lesson as an unexplained observation (verify badge).
Order observation: `onSaveInstanceState` printed after `onStop` on API 37. The pages opened do not state the order. Lesson labels it an observation.

Flutter snippet: `<scratchpad>/c8flutter/lifecycle_lab/lib/main.dart` (WidgetsBindingObserver + RestorationMixin + RestorableInt, `restorationScopeId: 'app'` on MaterialApp). `flutter pub get --offline` and `flutter analyze`: "No issues found!" Not run on a device.
Swift snippet: `<scratchpad>/c8swift/LifecycleLab.swift` (`@Environment(\.scenePhase)` with `onChange`, `@SceneStorage`, `os.Logger`). `swiftc -typecheck -parse-as-library -target arm64-apple-ios17.0-simulator -sdk <iphonesimulator sdk>` with `-swift-version 5` and `6`, Swift 6.2.4: exit 0, no diagnostics. Not run.

## 4. Docs-only or unverified (labelled in the lesson text with the verify badge)

- onSaveInstanceState after onStop: observed on API 37 only, not stated by the pages opened.
- What BACK on the root activity does on other Android versions (only API 37 was run; the saving-states page does not name the back key).
- Why Flutter apps declare configChanges (no page opened states Flutter's reason; the lesson's explanation is the author's reading).
- `am kill`: not documented on the adb page; how closely it imitates the system is not verified.
- Behaviour of the other Android 17 non-recreating changes (keyboard, navigation, touchscreen, colour mode, desk mode): documented, not run.
- The one unexplained first-launch `onConfigurationChanged`.
- ViewModel, SavedStateHandle and rememberSaveable: documented, not compiled (the offline Gradle cache cannot resolve androidx).
- Whether the Flutter RestorableInt survives Android process death in a real app: not run.
- iOS callbacks on rotation and dark mode (UIKit trait/size callbacks): not looked up; the iOS column is partly from memory.
- The dialog-style Activity case in warmup-1.
- The lnastaqim "fresh start after process death" reading.
- singleTask, singleInstance, singleInstancePerTask: names confirmed on the pages, semantics not read.
- Flutter's usual behaviour that State survives a theme change: stated as usual behaviour, not run here.

## 5. Cleanup (explicit)

- Emulator: settings restored to the recorded originals and checked (`cmd uimode night` = no, `font_scale` = 1.0, wm size unchanged); lab package uninstalled and `pm list packages dev.example.lifecyclelab` returned 0 lines; `emu kill` run; no qemu process afterwards. `-read-only` meant the AVD's disk was not modified.
- Physical phone: nothing installed, nothing changed (night mode yes, font_scale 1.0, no override, package absent, before and after). No serial or IP is recorded in any file written (the lab logs and notes say "the attached phone").
- No Gradle daemon left: see the final `gradle --stop` below.
- Written only under `_study/native-academy/` and the scratchpad (no /tmp). No Gradle or Flutter command ran in the repo; `flutter create`, `pub get --offline` and `analyze` ran only in `<scratchpad>/c8flutter`.

Final: `gradle --stop` with the scratch GRADLE_USER_HOME stopped the lab daemon; `ps` shows no process with `c5-guh`; no qemu process; `adb devices` lists only the attached phone.
