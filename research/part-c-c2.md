# Part C: lesson studio-sdk-emulator (C2)

verified_on: 2026-11-13. Written by the lesson fork; the parent flips the status in PROGRESS.md. Pages were fetched with `curl -sL`, tags stripped, and the quoted sentences were found in that text.

## 1. Sources opened (HTTP status, redirects)

| Address | Result | What the lesson takes from it |
|---|---|---|
| developer.android.com/studio/intro | 200, 0 redirects | "Android Studio is the official Integrated Development Environment (IDE) for Android app development. Based on the powerful code editor and developer tools from IntelliJ IDEA" |
| developer.android.com/tools | 200, 0 | "The Android SDK is composed of multiple packages that are required for app development"; packages are installed with the SDK Manager or `sdkmanager`; lists the command-line tools by package (adb, avdmanager, sdkmanager, apksigner, d8, zipalign, logcat and others) |
| developer.android.com/tools/sdkmanager | 200, 0 | "The sdkmanager is a command-line tool that lets you view, install, update, and uninstall packages for the Android SDK." and, on the same page: "The sdkmanager tool is deprecated. Instead, use the Android CLI android sdk command." `sdkmanager --licenses` for headless license acceptance; `--sdk_root=` option |
| developer.android.com/tools/agents/android-cli | 200, 0 | "Android CLI is a command-line interface that lets you build for Android more efficiently using any tool of your choice"; the page's command index lists `android sdk install/list/remove/update` and `android emulator create/list/remove/start/stop`. This is the address printed by the deprecation notice of the installed `sdkmanager`. The lab did NOT run the `android` binary. |
| developer.android.com/tools/avdmanager | 200, 0 | page exists in the Command-line tools list; its prose was not read in detail (the extracted text started with navigation). The lab ran `avdmanager` for real, so the lesson relies on the run, not on this page |
| developer.android.com/studio/run/managing-avds | 200, 0 | "An Android Virtual Device (AVD) is a configuration that defines the characteristics of an Android phone, tablet, Wear OS, Android TV, or Automotive OS device that you want to simulate in the Android Emulator." The page names the Device Manager in Android Studio |
| developer.android.com/studio/run/emulator | 200, 0 | "The Android Emulator simulates Android devices on your computer so that you can test your application on a variety of devices and Android API levels without needing to have each physical device." |
| developer.android.com/studio/run/emulator-commandline | 200, 0 | syntax `emulator -avd avd_name [options]` or `emulator @avd_name`; the default Studio command line on a Mac points into `<sdk>/emulator/emulator` |
| developer.android.com/tools/adb | 200, 0 | "It is a client-server program that includes three components": a client (on your machine), a daemon (adbd, on the device) and a server (on your machine, manages communication) |
| developer.android.com/tools/releases/platform-tools | 200, 0 | "Android SDK Platform-Tools is a component for the Android SDK. It includes tools that interface with the Android platform, primarily adb and fastboot." |
| developer.android.com/tools/releases/build-tools | 200, 0 | "Android SDK Build-Tools is a component of the Android SDK required for building Android apps. It's installed in the <sdk>/build-tools/ directory." |
| developer.android.com/studio/projects | 200, 0 | opened for the Studio-and-Gradle relationship; the lesson defers Gradle to C3 |
| docs.flutter.dev/platform-integration/android/setup | 200, 0 | the Flutter setup page: installs Android Studio, SDK tools list (Build-Tools, Command-line Tools, Emulator, Platform-Tools, CMake, NDK), `flutter doctor --android-licenses`, `flutter doctor` ("Check for toolchain issues") and "run flutter emulators and flutter devices" |
| docs.flutter.dev/reference/flutter-cli | 200, 0 | `flutter devices` "List all connected devices", `flutter doctor` "Show information about the installed tooling", `flutter emulators` "List, launch and create emulators" |

Redirect observations (for the "is the doc address still current" rule): `developer.android.com/studio/command-line` redirects to `/tools`; `/tools/emulator` and `/tools/android` redirect to `/studio/intro`; `docs.flutter.dev/get-started/install/macos/mobile-android` returns 404. None of those four is cited.

Not opened: any page describing the Android Studio panels (Device Manager UI steps, Logcat window, Layout Inspector). The lesson describes Studio only through the intro and managing-AVDs pages and says Studio itself was not run.

## 2. What was run (real)

All emulator state in the session scratchpad (`ANDROID_AVD_HOME`, `ANDROID_USER_HOME`, `TMPDIR` pointed at `scratchpad/c2lab/`); the SDK at `~/Library/Android/sdk` was only read.

- `sdkmanager --sdk_root=<sdk> --list_installed` (cmdline-tools 23.0.0): prints a deprecation warning first, then 33 installed packages: build-tools 34.0.0, 35.0.0, 36.0.0; cmake 3.22.1; cmdline-tools/latest 23.0.0; emulator 37.2.12 (update to 37.2.13 available); three extras; ndk 27.0.12077973, 28.2.13676358, 30.0.16248370; platform-tools 37.0.1; platforms android-31, 32, 33, 34, 35, 36, 36-ext18, 36.1, 37.0; sources for five platforms; one system image `system-images/android-37.0/google_apis_playstore/x86_64` (6.0.0, update to 8.0.0 available).
- `avdmanager list device -c`: 96 device ids (ai_glasses_*, automotive_*, desktop_*, medium_phone, medium_tablet, Nexus *, pixel_* up to pixel_10_pro_fold ...). `avdmanager list target`: one block per installed platform with `id`, `Name`, `Type: Platform`, `API level`, `Revision`.
- `avdmanager create avd -n lab_c2 -k "system-images;android-37.0;google_apis_playstore;x86_64" -d pixel_6` (answer "no" to the custom hardware profile): created in the scratch AVD home. `avdmanager list avd` printed name, device, path, target and "Based on: Android 17.0 ("CinnamonBun") Tag/ABI: google_apis_playstore/x86_64", SD card 512 MB. `config.ini` keys read: `abi.type=x86_64`, `hw.device.name=pixel_6`, `hw.lcd.width=1080`, `hw.lcd.height=2400`, `hw.lcd.density=420`, `hw.ramSize=2G`, `disk.dataPartition.size=10G`, `image.sysdir.1=system-images/android-37.0/google_apis_playstore/x86_64/`, `tag.id=google_apis_playstore`.
- Boot, first run: `emulator -avd lab_c2 -port 5584 -no-window -no-audio -no-snapshot -no-boot-anim -gpu swiftshader_indirect`. My script waited 300 s for `sys.boot_completed`; `adb devices` still showed the instance as `offline`. The emulator's own log then said "Boot completed in 317213 ms" (about 5 min 17 s, with the machine under load average about 18). So a boot over 5 minutes is normal here and my first wait was too short. Cleanup after that run was verified: 0 qemu/netsimd processes, `adb devices` empty, no AVD files left.
- Boot, second run with a 750 s wait: reported `sys.boot_completed` after about 260 s (see section 3).

## 3. Second run, adb queries, and cleanup

Same AVD recipe, port 5584, wait limit 750 s.

- `adb devices`: one entry, `emulator-5584   device`. `getprop`: `ro.build.version.release = 17`, `ro.build.version.sdk = 37`, `ro.product.cpu.abi = x86_64`, `ro.build.characteristics = emulator`. `wm size` 1080x2400, `wm density` 420 (equal to config.ini). `pm list packages | wc -l` = 264. `adb version`: 1.0.41, Version 37.0.1-15733141; `emulator -version`: 37.2.12.0 (build_id 16428233).
- `flutter doctor -v` (run from the scratchpad, never in the repo): Android toolchain `[!]`, "Android SDK version 36.0.0", platform android-37.0, build-tools 36.0.0, Temurin 21.0.12.1 JDK "specified in your Flutter configuration", "Android license status unknown" (a fact about this machine). Xcode 26.3 `[✓]`. `flutter emulators`: two entries, apple_ios_simulator and Medium_Phone_API_37.0 (the machine's own AVD). `flutter devices`: macOS and Chrome only. The reading "36.0.0 matches build-tools, not the platform" is the lesson's own, not checked in Flutter's source.
- `xcodebuild -version` Xcode 26.3 (17C529); `xcrun simctl list runtimes`: iOS 26.3 only; devicetypes and devices listed (all Shutdown); no simulator was started; UDIDs not recorded.
- `avdmanager list device -c` count: 96 ids; `medium_phone`, `medium_tablet`, `pixel_6` all present.

Cleanup (verified twice): the script's trap ran `adb -s emulator-5584 emu kill`, deleted `lab_c2.avd` and `lab_c2.ini`; afterwards `ps aux | grep -E 'qemu|netsimd'` = 0, `adb devices` empty, scratch `avdhome` empty, the real `~/.android/avd` still only `Medium_Phone_API_37.0.ini` and `Medium_Phone.avd`. (The previous, failed fork's `lab_c2` emulator was killed by the parent before this run.) No physical device was attached at any point; no SDK package was installed, updated or removed. Side effect: the emulator wrote a running-instance file under `~/Library/Caches/TemporaryItems/avd/running` while it ran (as in the C12 lab).

## 4. Repo facts (read-only, HEAD ea4971f, branch v2)

- `git check-ignore -v android/local.properties`: ignored by `android/.gitignore` line 6 (`/local.properties`). Its five keys (names only): sdk.dir, flutter.sdk, flutter.buildMode, flutter.versionName, flutter.versionCode.
- `android/settings.gradle.kts` reads `flutter.sdk` from `local.properties`; `require(flutterSdkPath != null) { "flutter.sdk not set in local.properties" }`.
- `android/gradle.properties` is tracked; `android/app/build.gradle.kts` has `ndkVersion = flutter.ndkVersion`; NDK 28.2.13676358 (the snapshot's `ndk` value) is among the three installed NDKs.
- Snapshot key added: `android_sdk_setup`. Concept rows added to platform.yaml: `android-sdk`, `avd` (both `verify: [ios]`).

## 5. Found while working (outside this lesson's scope)

- The owner's repo is now on branch `v2` (HEAD ea4971f), which does NOT contain rename commit 06f5483: `MainActivity.kt` is at `com/example/lnastaqim/`, `applicationId` is `com.islam.lnastaqim`, `lib/main_lnastaqim_dev.dart` exists and `lib/main_nastaqim_dev.dart` does not. Six older concept rows (app-language, deep-links, app-entry-point, flutter-engine-layers, androidx, null-safety) point at the renamed paths, so the `data` check fails on them. Not touched; the owner decides which branch the snapshot follows. Several snapshot values (application_id, namespace, ios_bundle_id, flavors) also describe the renamed state.

## 6. Not verified

- How Flutter's tool discovers the Android SDK (the lesson says so and does not claim `sdk.dir` is the source).
- The meaning of each emulator flag used in the lab, and of `tag.id=google_apis_playstore`.
- The `android` CLI (`android sdk list`) was not run; only its documentation page was read.
- Android Studio's windows (docs-only; the IDE was not run). The avdmanager page prose was not read in detail.
- iOS column: that the simulator runs native code of the Mac's architecture; both concept rows carry `verify: [ios]`.
- Environment variables `ANDROID_AVD_HOME` and `ANDROID_USER_HOME`: the run shows they were honoured; no page was opened.
- `astro build` was not run, so MDX compilation and the Mermaid render are unconfirmed until the parent's gate.
