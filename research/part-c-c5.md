# Part C: lesson project-anatomy (C5)

verified_on: 2026-11-16. Written by the lesson fork. The fork set `status: done` for this lesson only and regenerated CONTENT_MAP. PROGRESS.md was not edited.

## 1. Repo state (read-only)

Branch `feature/smart-khatmas`, HEAD `6f70ea9`. Commands and results:
- `git ls-files android | wc -l`: 72. `git ls-files android/app/src/<set> | wc -l`: main 49, debug 1, profile 1, nastaqim_dev 3, nastaqim_prod 3.
- `git ls-files android/app/src/main/res`: 26 folders (list in the snapshot key). Files in `values*`: values/strings.xml, styles.xml; values-ar/strings.xml, styles.xml; values-night/styles.xml; values-v31/styles.xml; values-night-v31/styles.xml; plus raw/ (3 files) and xml/network_security_config.xml. No `assets/` folder tracked under main (`git ls-files android/app/src/main | grep -c assets` printed 0).
- `git check-ignore -v`: `android/gradlew`, `android/gradle/wrapper/gradle-wrapper.jar`, `android/.gradle`, `android/local.properties`, `android/key.properties`, `android/nastaqim-keystore.jks` are ignored. `git ls-files android/gradle` lists only `gradle-wrapper.properties`. (gradlew.bat ignored through `/gradlew.bat` in android/.gitignore.) Contents of key.properties and the keystore were NOT read.
- `android/settings.gradle.kts`: `includeBuild("$flutterSdkPath/packages/flutter_tools/gradle")`, plugin `dev.flutter.flutter-plugin-loader`, `include(":app")` only; AGP 8.13.2, Kotlin plugin 2.3.20.
- `android/app/build.gradle.kts`: `flavorDimensions += "flavors_type"`, flavors `nastaqim_dev`, `nastaqim_prod`; `sourceCompatibility`/target VERSION_17. How its Kotlin jvmTarget is set was NOT checked.
- `namespace = "com.islamic.nastaqim"`; `applicationId` `com.islamic.nastaqim` and `com.islamic.nastaqim.dev` (flavor).
- `pubspec.yaml` `flutter:` section lists asset folders under `assets/images/` (quoted three lines in the lesson).
- `git ls-files ios | grep -c xcassets`: 27 (so `Runner/Assets.xcassets` is tracked). ios tree names read from `git ls-files ios`.
- Snapshot key added: `android_project_layout`. Concepts added: `gradle-module`, `source-set`, `resource-qualifiers` (build.yaml). `tracked-project-files` reused.
- Not checked: which strings.xml wins per flavor, how FlutterFire/Flutter plugins' modules are included (only the `includeBuild` and loader plugin are named), Flutter's APK contents, why Flutter ignores gradlew.

## 2. Documentation pages opened (curl -sL, 2026-11-16; "r" = redirects followed)

| Page | Result |
|---|---|
| developer.android.com/studio/projects | 200, r=0 |
| developer.android.com/build/build-variants | 200, r=0 |
| developer.android.com/guide/topics/resources/providing-resources | 200, r=0 |
| developer.android.com/build/configure-app-module | 200, r=0 |
| developer.android.com/studio/command-line/aapt2 | 200 after 1 redirect to developer.android.com/tools/aapt2 (cited by the new address; the page was fetched, not quoted) |
| developer.android.com/studio/build/configure-apk-splits | 200 after 1 redirect (not cited) |
| developer.android.com/guide/topics/resources/available-resources | 200 after 1 redirect to providing-resources (not cited) |
| docs.gradle.org/8.14.6/userguide/gradle_wrapper.html, organizing_gradle_projects.html | 200, r=0 |
| docs.flutter.dev/platform-integration/android/c-interop | 200 after 1 redirect to legacy-ffi-plugin (not relevant, not cited) |
| developer.apple.com/tutorials/data/documentation/xcode/{configuring-a-new-target-in-your-project, managing-assets-with-asset-catalogs, localization, build-system, organizing-your-code-with-local-packages, adding-package-dependencies-to-your-app}.json | 200 (DocC JSON; cited by the human URL developer.apple.com/documentation/xcode/<name>, D-009) |

Claims and sources:
- Module definition, "projects or subprojects in Gradle documentation", module types, `src/` layout, `kotlin/` and `java/` descriptions, assets/ via AssetManager: studio/projects.
- Source set purpose, `src/debug/kotlin`, "Manifests are merged together into a single manifest", `values/` merged: build/build-variants (lines read: 536-575, 768-772 of the extracted text). The `debug` sourceSets sample output there matches the lab's printed format.
- res types, `<resources>` children, "never save resource files directly inside res/", qualifier order warning, "Wrong: drawable-hdpi-night/ Correct: drawable-night-hdpi/", default-resources caution, Compose note on layout qualifiers: providing-resources. Table 2 order read for MCC/MNC, language, ..., night mode, density; the API-level row position was NOT read.
- applicationId vs namespace: configure-app-module ("Keep the application ID the same as the namespace").
- Wrapper quotes: gradle_wrapper (lines 12-14, 36-38). Root/subprojects/settings roles: organizing_gradle_projects (lines 17-20).
- Apple: "A target specifies a product to build ..." and "Changes you make to a target affect that target only" (configuring-a-new-target); "each asset set represents one resource ... variations ... platform, screen size, resolution, appearance, and language" (asset catalogs).

## 3. The Android lab (scratch, never in the repo)

Location: `<scratchpad>/c5lab/` (logs in `c5logs/`). Gradle 8.14.6 from the owner's existing wrapper distribution under `~/.gradle/wrapper/dists/gradle-8.14.6-all` (used read-only, not modified), `GRADLE_USER_HOME` = `<scratchpad>/c5-guh`, `GRADLE_RO_DEP_CACHE` = `~/.gradle/caches` (read-only shared cache), always `--offline`. AGP 8.13.2, Kotlin plugin 2.3.20, JDK 21 (Temurin), compileSdk 36 (platform android-36 installed), build-tools 36.0.0, aapt2 2.20-13193326. `local.properties` in the lab contains an `sdk.dir` line (SDK at the default location; not recorded in the lesson).

Runs and results:
1. `gradle --offline wrapper --gradle-version 8.14.6`: created gradlew, gradlew.bat, gradle-wrapper.jar (44 309 bytes), gradle-wrapper.properties. About 4 min under machine load (an owner build was running). `gradlew` itself was NOT run (it would download the -bin distribution).
2. `:app:assembleDebug` with `androidx.core:core-ktx:1.17.0`: FAILED in `checkDebugAarMetadata`: `Could not download lifecycle-runtime-2.6.2.aar ... No cached version available for offline mode` (and profileinstaller 1.3.0). Log `assemble1-with-corektx.log`. The dependency was removed (the lesson does not use it).
3. Without libraries: FAILED in `compileDebugKotlin` with the JVM-target mismatch (Java 17, Kotlin 21), `assemble2-jvm-target-error.log`. Fixed with `kotlin { compilerOptions { jvmTarget.set(JVM_17) } }` (quoted in the lesson).
4. `assembleDebug`: BUILD SUCCESSFUL in 3 m 26 s, 35 tasks (`assemble3.log`). APK 875 624 bytes.
5. `unzip -l` (16 files, in the lesson), `aapt2 dump badging` (package, versionCode 1, minSdk 24, targetSdk 36, application-debuggable, launchable activity), `aapt2 dump resources` (color/surface `()` #ffffffff and `(night)` #ff121212; drawable/ic_foreground and mipmap/ic_launcher `(anydpi-v26)` as XML files; string/greeting `()` and `(ar)`), `aapt2 dump xmltree --file AndroidManifest.xml` (label=@0x7f040000; the manifest has a binary header 0x0003 0x0008).
6. Merged manifest read from `app/build/intermediates/merged_manifest/debug/processDebugMainManifest/AndroidManifest.xml`: adds `package`, `uses-sdk`, `android:debuggable="true"`, `android:extractNativeLibs="false"`.
7. `R.txt` (5 ints, 0x7f010000 to 0x7f040001) and `javap -constants dev.example.anatomy.R$string` from `R.jar`: `public static int greeting = 2130968577`.
8. `gradle projects`, `gradle :app:sourceSets` (12 source sets).
9. Added `app/src/debug/res/values/strings.xml`, rebuilt (1 m 42 s): `aapt2 dump resources` printed `() "Hello from src/debug"` and the unchanged `(ar)` line.
10. Added `values-night-ar` (wrong order): BUILD FAILED in `mergeDebugResources`, `Error: Invalid resource directory name` (`assemble5-bad-qualifier.log`). The folder was removed afterwards. This differs from the documentation's wording that wrongly ordered qualifiers are "ignored"; reported as observed with AGP 8.13.2 only.
11. Swift: `swiftc -typecheck -parse-as-library Anatomy.swift` and with `-swift-version 6`: both passed (SwiftUI, macOS SDK). Not run.

Snippet status: all Android code in the lesson is the lab's real files (built). The Swift snippet is type-checked only. The Flutter tab is a verbatim pubspec excerpt, not run. The `setText(R.string.greeting)` line compiled; the app was NOT installed or launched.

## 4. Docs-only or unverified (labelled in the lesson text)

- Flutter APK contents (`assets/flutter_assets`, engine library): not inspected.
- Flavor/build-type merge priority on a real conflict: not tested (only main vs debug).
- Resource-file naming rule (dash in a drawable name): not tested, page section not read.
- Whether `./gradlew` works from the generated wrapper: not run.
- Why Flutter ignores gradlew and the wrapper jar: not checked in Flutter's docs or templates.
- Kotlin jvmTarget setting in the repo: not checked.
- Position of the API-level qualifier in Table 2: not read.
- Which flavor strings.xml wins in the repo: not tested.
- Android Studio's windows and APK Analyzer: not run.

## 5. Writes outside the lab, and cleanup

- Only `_study/native-academy/` and the session scratchpad were written (plus nothing in the repo). No Gradle command ran in the repo, no Flutter command ran.
- The attached phone was not touched: no install, no display change, no adb command except `adb devices` (list) at the end. No lab package exists on it.
- The owner's `~/.gradle/caches/modules-2`: two files newer than the lab marker (`modules-2.lock`, `metadata-2.107/module-metadata.bin`); the lab used `GRADLE_RO_DEP_CACHE` (read-only), and an owner build ran at the same time, so this cannot be attributed to the lab.
- `gradle --stop` (scratch `GRADLE_USER_HOME`) stopped the lab's one daemon; `ps` shows no process with `c5-guh` in its command line.
- Scratch folders remain in the scratchpad: c5lab, c5-guh, c5logs, c5docs, c5r, c5swift.
