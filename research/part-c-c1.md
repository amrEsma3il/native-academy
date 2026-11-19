# Part C: lesson history-of-android (C1)

verified_on: 2026-11-13. Written by the lesson fork; the parent flips the status in PROGRESS.md. Pages were fetched with `curl -sL` and read as text (tags stripped); quotes below were found in that text.

## 1. Sources opened (HTTP status, redirects)

| Address | Result | What the lesson takes from it |
|---|---|---|
| openhandsetalliance.com/press_110507.html | 200, 0 redirects | 5 November 2007: "joined forces to announce the development of Android, the first truly open and comprehensive platform for mobile devices"; Google, T-Mobile, HTC, Qualcomm, Motorola "and others" through the Open Handset Alliance |
| android-developers.googleblog.com/2008/09/announcing-android-10-sdk-release-1.html | 200, 0 | dated 23 September 2008; announces the Android 1.0 SDK, release 1 and the T-Mobile G1 |
| googleblog.blogspot.com/2012/03/introducing-google-play-all-your.html | 200, 0 | 6 March 2012: "Starting today, Android Market, Google Music and the Google eBookstore will become part of Google Play"; the Android Market app was upgraded to the Google Play Store app "over the coming days" |
| android-developers.googleblog.com/2013/05/android-studio-ide-built-for-android.html | 200, 0 | post dated 15 May 2013: early access preview, built with JetBrains on IntelliJ IDEA Community Edition, new Gradle-based build system; "We will continue to support Eclipse as a primary platform for development." |
| android-developers.googleblog.com/2014/12/android-studio-10.html | 200, 0 | dated 08 December 2014: Android Studio 1.0, "the official Integrated Development Environment (IDE) from the Android team"; migration steps for Eclipse users |
| source.android.com/docs/setup/about/build-numbers | 200, 1 redirect to /docs/setup/reference/build-numbers (cited by the new address) | table of codename, version and API level from 1.0/API 1 to Android 17/API 37, plus 16 QPR2 = API 36.1 and a quarterly release name column; codenames (Cupcake ... Pie) stop at Pie 9, Android 10 onward has none in the table |
| developer.android.com/guide/platform | 200, 0 | "For devices running Android version 5.0 (API level 21) or higher, each app runs in its own process and with its own instance of the Android Runtime (ART)" and "Prior to Android version 5.0 (API level 21), Dalvik was the Android runtime." |
| source.android.com/docs/core/runtime | 200, 0 | "ART and its predecessor Dalvik were originally created specifically for the Android project"; ART runs DEX; ART introduced ahead-of-time compilation, "At install time, ART compiles apps using the on-device dex2oat tool" |
| developer.android.com/jetpack/androidx | 200, 0 | "libraries in the androidx namespace ship separately from the Android platform and provide backward compatibility across Android releases"; AndroidX is "a major improvement to the original Android Support Library, which is no longer maintained" |
| developer.android.com/guide/topics/manifest/uses-sdk-element | 200, 0 | minSdkVersion: "The Android system prevents the user from installing the application if the system's API level is lower than the value specified"; targetSdkVersion: "the API level on which the application is designed to run"; the page does NOT define compileSdk |
| android-developers.googleblog.com/2017/05/android-announces-support-for-kotlin.html | 200, 0 | 17 May 2017: "we are officially adding support for the Kotlin programming language" |
| developer.android.com/kotlin/first | 200, 0 | "At Google I/O 2019, we announced that Android development will be increasingly Kotlin-first" |
| android-developers.googleblog.com/2021/07/jetpack-compose-announcement.html | 200, 0 | title: "Jetpack Compose is now 1.0" (date 28 July 2021 comes from the existing timeline event android compose-1, verified 2026-11-03) |
| developers.googleblog.com/flutter-10-googles-portable-ui-toolkit/ | 200, 0 | dated DEC. 4, 2018; Flutter 1.0, "the first stable release" |
| docs.flutter.dev/resources/architectural-overview | 200, 0 | the embedder is "written in a language that is appropriate for the platform: currently Java and C++ for Android"; Flutter code can be "the entire content of the application" |
| developer.android.com/about/versions | 200, 0 | list of releases (Android 10 to 17 pages); used only as the entry point to the platform release notes |

Not opened / not found: the original Google post about dropping dessert names (guessed blog.google addresses returned 404; the page `blog.google/products/android/android-10/` is "10 things to know about Android 10" and does not discuss names). A web search returned only press articles (UPI, Marketing Dive, VentureBeat and others) describing an August 2019 post by Android's VP of product management. The lesson therefore states the fact it can show (the official AOSP table has no codename from Android 10) and labels the date and the reason as press reports (Verify callout).

Not covered because no official source was opened: how and when Android Inc. was founded and bought by Google. The lesson says so in a Verify callout instead of stating it.

## 2. What was run (real)

- `sdk_levels.sh` (scratchpad, reads `~/Library/Android/sdk/platforms/*/source.properties`): nine platform folders: android-31 (API 31, Android 12), android-32 (32, 12), android-33 (33, 13), android-34 (34, 14), android-35 (35, 15), android-36 (36, 16, revision 2), android-36-ext18 (36, 16), android-36.1 (API 36.1, 16), android-37.0 (API 37.0, Android 17). `build.prop` of the same folders: `ro.build.version.sdk=36` and `sdk_full=36.1` for the 36.1 folder.
- `javap -constants 'android.os.Build$VERSION_CODES'` on android-36 and android-37.0 `android.jar`: BASE=1, BASE_1_1=2, CUPCAKE=3, DONUT=4, ECLAIR=5, FROYO=8, GINGERBREAD=9, HONEYCOMB=11, ICE_CREAM_SANDWICH=14, JELLY_BEAN=16, KITKAT=19, LOLLIPOP=21, M=23, N=24, O=26, P=28, Q=29, R=30, S=31, S_V2=32, TIRAMISU=33, UPSIDE_DOWN_CAKE=34, VANILLA_ICE_CREAM=35, BAKLAVA=36 (in the API 36 and 37 jars), CINNAMON_BUN=37 (only in the API 37 jar). Observed on this machine; the constant names are an observation, not a documented promise.
- `Guard.kt` (`Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU`) compiled with kotlinc 2.3.20 against `platforms/android-36/android.jar`: compiled, `GuardKt.class` produced. Not run (no device is attached and none was touched; the class needs a device).
- `guard.dart` (`Platform.isAndroid`, `Platform.operatingSystemVersion`): `dart analyze` no issues; run on the Mac host: prints `not android`. Dart 3.12.2.
- `guard.swift` (`#available(iOS 17, *)`): `swiftc -typecheck` passed on the macOS SDK (Swift 6.2.4). Not run on an iOS simulator.
- Repo (read-only, HEAD 1e92a7b): `android/app/build.gradle.kts` has `compileSdk = 36`, `minSdk = 24`, `targetSdk = flutter.targetSdkVersion`; `MainActivity : AudioServiceActivity`; `AudioServiceActivity extends FlutterActivity` (read in the pub cache copy of audio_service 0.18.19: `public class AudioServiceActivity extends FlutterActivity`); `SDK_INT` and `Build.VERSION` have 0 matches under `android/app/src`; 3 `import androidx` lines; `android.useAndroidX=true`. New snapshot key `android_api_level_usage`.

## 3. Concept rows added (platform.yaml)

`api-level` (verify: ios, because the iOS column, deployment target plus `#available`, was not checked against an Apple page for this lesson) and `androidx` (verify: ios, same reason for "Apple frameworks ship with the OS; Swift packages ship with the app"). Reused: `app-runtime`, `app-language`, `ui-toolkit`.

## 4. Not verified

- Android Inc. founding and acquisition; the name Android; the exact release dates of 1.5 Cupcake, Lollipop 5.0 and later versions (the lesson gives API levels from the AOSP table, not release dates).
- Date and reason for dropping dessert names (press only).
- That Eclipse ADT was formally retired and when.
- What `compileSdk` means in the documentation: no page opened for this lesson defines it. The lesson says what the lab showed (which `android.jar` the compiler used) and labels it as our reading; lesson C3/C5 will cover Gradle.
- Whether Flutter's engine being bundled in the app is why Flutter can ship independently of OS updates: the lesson calls it our reading.
- The Jetpack announcement date.
