# Part B research log: toolchain and sources

## Toolchain check (2026-11-07)

| Item | Result |
|---|---|
| kotlinc (full path) | `/Users/amresmail/tools/kotlinc/bin/kotlinc` (`~/tools/kotlinc/bin/kotlinc`, extracted from `~/tools/kotlin-compiler.zip`; `build.txt`: 2.3.20-release-208) |
| `kotlinc -version` | `info: kotlinc-jvm 2.3.20 (JRE 21.0.12.1+1-LTS)` |
| `java -version` | `openjdk version "21.0.12.1" 2026-08-18 LTS`, Temurin-21.0.12.1+1; `JAVA_HOME=/Library/Java/JavaVirtualMachines/temurin-21.jdk/Contents/Home` |
| Kotlin Gradle plugin in the app | `org.jetbrains.kotlin.android` version `2.3.20` (`android/settings.gradle.kts:26`). **kotlinc 2.3.20 = KGP 2.3.20: same version.** The app's JVM target is 17 (repo snapshot `jvm_target`), the lab JDK is 21: lab programs run on 21, so anything JVM-17-specific must be called out. |
| javac / clang / sqlite3 | `/usr/bin/javac`, `/usr/bin/clang`, `/usr/bin/sqlite3` all present (Reading Java, Reading Objective-C and the A22 SQL lessons can run for real) |

## kotlinx-coroutines for the Part B / C coroutine and Flow lessons

- Artifact: `org.jetbrains.kotlinx:kotlinx-coroutines-core-jvm`, version **1.11.0** (stable; `maven-metadata.xml` lists 1.11.0 after 1.11.0-rc02, `lastUpdated` 2026-05-08; jar `Last-Modified` Thu, 07 May 2026, so about six months old, far above the 14 day rule).
- Downloaded to the scratchpad (outside the repo): `.../scratchpad/coro/kotlinx-coroutines-core-jvm-1.11.0.jar` (1 577 052 bytes), plus `.pom` and `.module`.
- Checksum against the `.sha1` file published beside it on Maven Central: expected `3d57dc678bd8d72a60e7adf0eca5c54e3f4f4b79`, actual `3d57dc678bd8d72a60e7adf0eca5c54e3f4f4b79`: **match**. (SHA-1 only proves the download matches what Maven Central serves; it is not a signature check.)
- Compatibility: its `.module` depends on `kotlin-stdlib`, and a smoke test compiled with kotlinc 2.3.20 and run on JRE 21 printed `squares=[1, 4, 9]` (`kotlinc t.kt -cp <jar> -d out`, then `java -cp out:<jar>:~/tools/kotlinc/lib/kotlin-stdlib.jar TKt`). I did not look up which Kotlin version 1.11.0 was itself built with; the working smoke test is the evidence, not a documented compatibility matrix.

## Feasibility for the mobile-security Part (planning only, 2026-11-07)

| Tool | Version (newest stable, at least 14 days old) | Download check | Runs on the installed JRE 21? |
|---|---|---|---|
| jadx | v1.5.6 (published 2026-07-10; README: Java 11 or later to run) | SHA-256 of `jadx-1.5.6.zip` equals the `digest` GitHub publishes for the asset (`545ea2be...e8974`) | Yes: `jadx --version` prints `1.5.6`. A full decompile of the 173 MB APK was **not** run yet. |
| Apktool | v3.0.3 (published 2026-07-20; apktool.org: Java 8 minimum) | SHA-256 of `apktool_3.0.3.jar` equals the GitHub asset digest (`dbf930b0...f9423`) | Yes: `--version` prints `3.0.3`, and `apktool d -s` on a scratchpad copy of the debug APK completed (manifest, 15+ dex files, `lib/` with arm64-v8a, armeabi-v7a, x86_64, assets) |
| bundletool | 1.18.3 (2025-12-15), already at `~/bin/bundletool.jar` | not re-downloaded | `java -jar ~/bin/bundletool.jar version` prints `1.18.3`; its minimum Java is UNVERIFIED |

Both archives were verified against GitHub's published asset digest (same origin as the download, so this proves transfer integrity, not authenticity). Nothing was installed system-wide; everything lives in the scratchpad `sectools/` folder. The APK was copied from `build/app/outputs/flutter-apk/app-lnastaqim_dev-debug.apk` (read-only copy; the repo was not touched).

Inputs and devices found (read-only):
- Android: a debug APK of the dev flavor exists (built by the owner). No built iOS `.app` or IPA exists (`build/ios` holds only `XCBuildData`), so the iOS anatomy lesson needs the owner to produce one, or it stays docs-only for the Mach-O tools.
- One physical Android device is attached (serial `41bdebfb`; not touched, root status unknown). The only AVD is `Medium_Phone_API_37.0` on a `google_apis_playstore` image (Play Store images cannot be rooted). Xcode simulators exist; there is no jailbreak-capable iOS device. Dynamic-analysis (Frida, objection) is therefore docs-only unless the owner provides a rooted device or a non-Play AVD. This is the single open question in the session report.
- sqlite3, javac and clang are installed, so A22 and the Java and Objective-C reading lessons can run real examples.

## Source notes for the new concept rows (verified_on 2026-11-07)

Ten concept rows were added (camera-capture, biometric-auth, bluetooth-le, push-notifications, app-attestation, image-cache, http-cache, debugging-tools, crash-reporting, certificate-pinning). A read-only subagent opened each source. Things it could not confirm are carried as `verify:` markers in the data and must be resolved when the lesson is written:
- Numeric API levels for `BLUETOOTH_*` (Android 12) and `POST_NOTIFICATIONS` (Android 13) were confirmed only by Android version name on the pages.
- Whether a generic iOS app can use Bluetooth Classic (Apple lists a "Using Core Bluetooth Classic" article; the page body could not be read).
- AsyncImage caching exists from iOS 27 per Apple's page; behaviour before that is not documented there.
- Dio's default (no cache) is inferred from the README; OkHttp's and URLCache's handling of Cache-Control and ETag was not named on the pages opened.
- LLDB is not named on the Apple pages opened; SafetyNet deprecation dates and Play Integrity's minimum Android version were not found; MEETS_STRONG_INTEGRITY was not isolated.
- Facts about MASVS: eight control groups (STORAGE, CRYPTO, AUTH, NETWORK, PLATFORM, CODE, RESILIENCE, PRIVACY), latest GitHub release v2.1.0 (2024-01-18), MASTG tests MASVS controls through MASWE weaknesses.

## Batch 1 (B1 to B6) source logs

Written by three parallel forks; each log has the claims/sources table and the table of every snippet run with commands and real output:
- `research/part-b-batch1-b1-b2.md` (B1 history, B2 first steps)
- `research/part-b-batch1-kotlin-null-safety-classes.md` (B3, B4)
- `research/part-b-batch1-kotlin-enums-sealed-kotlin-generics-interfaces.md` (B5, B6)

Run environment for all labs: Dart 3.12.2, kotlinc 2.3.20 on JRE 21.0.12, Swift 6.2.4 (every Swift lab compiled and run in `-swift-version 5` and `-swift-version 6`).

## Batch 2 (B7 to B12) source logs and addendum
- `research/part-b-batch1-addendum.md` (concepts null-safety, value-class, singleton; snapshot keys and the commands that measured them)
- `research/part-b-batch2-kotlin-extensions-lambdas-kotlin-collections.md` (B7, B8)
- `research/part-b-batch2-kotlin-errors-kotlin-coroutines-basics.md` (B9, B10)
- `research/part-b-batch2-kotlin-flow-basics-swift-first-steps.md` (B11, B12)
kotlinx-coroutines-core-jvm 1.11.0 was re-downloaded on 2026-11-12 (the scratchpad copy had been cleaned) and its SHA-1 matched Maven Central again: `3d57dc678bd8d72a60e7adf0eca5c54e3f4f4b79`.
