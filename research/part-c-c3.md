# Part C: lesson gradle-kotlin-dsl (C3)

verified_on: 2026-11-13. Written by the lesson fork; the parent flips nothing (the fork set the status and regenerated CONTENT_MAP).

## 1. Repo state at every read (read-only)

All reads below were made on branch `v2`, HEAD `ea4971f`, after the owner switched branches during the session (Baseline 15 was HEAD `1e92a7b` on `main`). The rename commit `06f5483` is NOT in this branch (`git merge-base --is-ancestor` says so; it is contained in `features/batch-1`).

Files read: `android/settings.gradle.kts`, `android/build.gradle.kts`, `android/app/build.gradle.kts`, `android/gradle/wrapper/gradle-wrapper.properties`, `android/gradle.properties`. I compared each with the same path on `features/batch-1` with `git show features/batch-1:<path>` (read-only):

| File | Same on both branches? |
|---|---|
| gradle-wrapper.properties, gradle.properties | identical |
| settings.gradle.kts | identical except the version of the `com.google.gms.google-services` plugin |
| build.gradle.kts (root) | identical except that plugin version |
| app/build.gradle.kts | identical except namespace, applicationId, flavor names, a flavor display name and the dev application id suffix |

So the structure the lesson teaches (plugins in settings, `apply false`, `android {}` with `compileSdk`/`minSdk`, one flavor dimension with two flavors, `signingConfigs`, `buildTypes`, `kotlin {}`, `flutter {}`, `dependencies {}`, a `tasks.matching` block) is identical on both branches. Versions printed in the lesson come only from RepoSnapshot keys (`agp`, `gradle`, `kgp`, `compile_sdk`, `min_sdk`, `jvm_target`). Names and ids are NOT written in the lesson text. The snapshot values for `application_id`, `namespace`, `ios_bundle_id` and the flavor names describe the renamed state and differ on `v2`; I did not edit them (parent decision).

Read facts (no values copied except versions that are snapshot keys):
- settings.gradle.kts: `pluginManagement {}` reads `flutter.sdk` from `local.properties` (stops with "flutter.sdk not set in local.properties" when missing), does `includeBuild("<flutter sdk>/packages/flutter_tools/gradle")`, three repositories (google, mavenCentral, gradlePluginPortal); `plugins {}` lists `dev.flutter.flutter-plugin-loader`, `com.android.application`, two FlutterFire plugins and `org.jetbrains.kotlin.android`, all with `apply false` except the loader; `include(":app")`.
- build.gradle.kts (root): a `plugins {}` block with the google-services plugin `apply false`; `allprojects { repositories }`; moves the build directory to `../../build` for the root and each subproject; `subprojects { evaluationDependsOn(":app") }`; a `fluttertoast` workaround that sets compileSdk by reflection in `afterEvaluate`; a `clean` task registered as `Delete`.
- app/build.gradle.kts: plugins `com.android.application`, `kotlin-android`, google-services, crashlytics, then `dev.flutter.flutter-gradle-plugin` last (comment in the file says it must come after the Android and Kotlin plugins); keystore properties loaded from `key.properties` if it exists (rootProject.file); `android {}` with namespace, compileSdk, `ndkVersion = flutter.ndkVersion`, compileOptions (Java 17, core library desugaring), `defaultConfig` (applicationId, multiDexEnabled, minSdk, `targetSdk = flutter.targetSdkVersion`, `versionCode = flutter.versionCode`, `versionName = flutter.versionName`), `flavorDimensions += "flavors_type"`, two `productFlavors` each with `resValue` and its own applicationId, `signingConfigs.create("release")` guarded by file existence, `buildTypes.release` falling back to the debug signing config when no key file or alias is present, proguardFiles; `kotlin { compilerOptions { jvmTarget } }`; `flutter { source = "../.." }`; `dependencies {}` with implementation, coreLibraryDesugaring, testImplementation, androidTestImplementation, `platform(...)` BOM; a `tasks.matching { it.name.startsWith("assemble") }.configureEach { doLast { ... } }` that copies flavored APKs to the default names.
- gradle-wrapper.properties: `distributionUrl` names the `-all` distribution (snapshot key `gradle` has the version), `networkTimeout=10000`, `validateDistributionUrl=true`, GRADLE_USER_HOME bases.
- gradle.properties (names only): `org.gradle.jvmargs`, `android.useAndroidX`, `android.enableJetifier`, `android.builtInKotlin=false`, `android.newDsl=false` (both flagged in the file as added by the Flutter migrator). Neither `org.gradle.caching` nor `org.gradle.configuration-cache` nor `org.gradle.parallel` is set in this file. I did NOT read `~/.gradle/gradle.properties` (outside the repo, not needed), so what a developer's global file sets is unknown.
- `git check-ignore -v` on the wrapper files: see section 6.

## 2. Flutter's Gradle plugin (local SDK source, read-only; Flutter 3.44.9 at `~/development/flutter3.44.9`)

Path `packages/flutter_tools/gradle`. Facts read:
- `build.gradle.kts` registers two plugins: id `dev.flutter.flutter-gradle-plugin` (class `com.flutter.gradle.FlutterPlugin`) and id `dev.flutter.flutter-plugin-loader` (class `com.flutter.gradle.FlutterAppPluginLoaderPlugin`).
- `FlutterAppPluginLoaderPlugin` is a `Plugin<Settings>`: reads `flutter.sdk` from `local.properties` (assertion message "flutter.sdk not set in local.properties"), applies the script `native_plugin_loader.gradle.kts` from the SDK, and for each Android plugin the Flutter tool lists, does `settings.include(":<name>")` and sets that project's directory to the plugin's `android` folder.
- `FlutterPlugin` is a `Plugin<Project>`: `project.extensions.create("flutter", FlutterExtension)` (this is the `flutter { source = ... }` block and the `flutter.ndkVersion`, `flutter.targetSdkVersion`, `flutter.versionCode`, `flutter.versionName` values in the app file); `addFlutterTasks` uses `androidComponents.onVariants` to register, per variant, a `FlutterTask` (the class doc says it is the `flutter assemble` invocation) and a copy task for JNI libs; it hooks the variant's assemble task.
- `FlutterExtension.kt` has defaults `targetSdkVersion = 36`, `ndkVersion = "28.2.13676358"` in this SDK. (Not printed in the lesson as values: the lesson says "defaults live in the plugin" and points to the snapshot for the app's own values.)

The plugin source describes the mechanism; I did not run a Flutter build (rule: no builds in the repo; a build is not needed).

## 3. Documentation pages opened (curl -sIL style check with `curl -sL -w`, 2026-11-13)

| Page | Result |
|---|---|
| docs.gradle.org/current/userguide/gradle_basics.html | 200, 0 redirects, page shows "version 9.9.1" |
| docs.gradle.org/current/userguide/build_lifecycle.html | 200, 0 redirects; the three phases text read; 8.14.6 copy also 200 |
| docs.gradle.org/current/userguide/gradle_wrapper.html | 200, 0 redirects; 8.14.6 copy also 200 |
| docs.gradle.org/current/userguide/kotlin_dsl.html | 200, 0 redirects; 8.14.6 copy also 200 |
| docs.gradle.org/8.14.6/userguide/configuration_cache.html | 200, 0 redirects |
| docs.gradle.org/8.14.6/userguide/build_cache.html | 200, 0 redirects |
| docs.gradle.org/current/userguide/plugins.html, declaring_dependencies.html, command_line_interface.html, directory_layout.html | 200, 0 redirects (fetched; only the first three are cited if used) |
| developer.android.com/build | 200, 0 redirects |
| developer.android.com/build/dependencies | 200, 0 redirects |
| developer.android.com/build/build-variants | 200, 0 redirects |
| developer.android.com/build/configure-app-module | 200, 0 redirects |
| developer.android.com/build/migrate-to-kts | 200 after 1 redirect to /build/migrate-to-kotlin-dsl (cited by its new address) |
| developer.android.com/build/releases/gradle-plugin | 200 after 1 redirect to /build/releases/agp-9-5-0-release-notes (NOT cited: it is a release-notes page for one AGP version) |
| docs.flutter.dev/deployment/android | 200, 0 redirects (fetched; not cited unless used) |

The Gradle "current" pages describe Gradle 9.9.1, while the repo and lab use 8.14.6. Because the 8.14.6 copies exist (200), the lesson cites the 8.14.6 addresses for pages whose text the lab exercised (lifecycle, wrapper, Kotlin DSL, caches). The lifecycle and wrapper text I quote was read on the `current` pages (9.9.1); I did not diff the 8.14.6 copy line by line. The lesson says so with a Verify badge.

## 4. Claims and where they come from

- Gradle concepts (build, project, task, build script, plugin, dependency): gradle_basics page table.
- Wrapper: gradle_wrapper page: `gradlew`/`gradlew.bat` invoke "a declared version of Gradle, downloading it beforehand if necessary"; `gradle-wrapper.properties` stores the distribution server, distribution type (`-bin` has only the runtime, `-all` also has sources and docs), the version, optional timeout and URL validation; "Adding the JAR file to version control is expected." Android build overview page: wrapper "downloads and launches Gradle itself", all projects should use the same Gradle version otherwise Gradle creates a daemon per Gradle version.
- Three phases: build_lifecycle page (quoted; initialization evaluates the settings file and builds Project instances; configuration evaluates build files and builds the task graph; execution runs the selected tasks). Verified by the lab output (section 5).
- Settings vs build files: Android build overview page (settings file "informs Gradle which modules it should include"; the top-level build file with `apply false`), Gradle basics tree.
- Dependency configurations: Android dependencies page table (implementation, api, compileOnly, runtimeOnly, ksp/kapt/annotationProcessor, lintChecks, lintPublish). The text I rely on: "Most app and test modules should use" implementation; api "Use this configuration with caution"; ksp is run by the Kotlin compiler, kapt/annotationProcessor are separate; compile avoidance is disabled when annotation processors sit on the compile classpath.
- Build types and flavors: build-variants page: "Build variants are the result of Gradle using a specific set of rules to combine settings, code, and resources configured by your build types and product flavors"; the "demoDebug" example; you do not configure variants directly.
- Groovy to Kotlin: migrate-to-kotlin-dsl page: Kotlin is "preferred over the Groovy" for readability, compile-time checking and IDE support; "builds using Kotlin tend to be slower than builds using Groovy"; Kotlin is the default for new projects since Android Studio Giraffe (the page's own note).
- Kotlin DSL page (Gradle): "Using the plugins {} block to declare Gradle plugins is highly recommended"; Android Studio is listed as fully supported.
- Configuration cache: 8.14.6 page: caches "the result of the configuration phase", "not enabled by default"; build cache: "By default, the build cache is not enabled"; `--build-cache` for one build or `org.gradle.caching=true`.

## 5. Lab 1: scratch Kotlin JVM project (scratchpad `c3lab/kts`, never in the repo)

Gradle 8.14.6 (the version the repo's wrapper names) `-bin` distribution downloaded from services.gradle.org (HTTP 200 after 2 redirects), SHA-256 compared with the published `.sha256` file: equal (`7988ed07...bd24`). State: GRADLE_USER_HOME, TMPDIR in the scratchpad. JDK: Temurin 21.0.12.1 (the system Java). `~/.gradle` was neither read nor written.

Project: `settings.gradle.kts` (`rootProject.name`, `pluginManagement`, `dependencyResolutionManagement`, `include(":core", ":app")`), root `build.gradle.kts` with `kotlin("jvm") version "2.3.20" apply false` (same version as the repo's Kotlin Gradle plugin, snapshot key `kgp`), `:core` (`kotlin("jvm")`, `java-library`, dependency commons-lang3 3.17.0 from Maven Central) and `:app` (`kotlin("jvm")`, `application`, `implementation(project(":core"))`). Printing `println` lines in each file showed the phases.

Runs (all output saved in `c3lab/logs/`, trimmed in the lesson):
1. `gradle :app:hello` printed: `[settings]` line, then `> Configure project :` and the root/core/app configuration lines, then `> Task :app:hello` with doFirst and doLast. First build took 1m58s (daemon start, plugin and Kotlin downloads); later runs 1 to 3 s.
2. `gradle :app:tasks`, `gradle help --task run` (Type JavaExec, options `--args`, `--debug-jvm`, `--rerun`), `gradle :app:dependencies --configuration runtimeClasspath` (tree printed: kotlin-stdlib 2.3.20, `project :core` with commons-lang3 3.17.0).
3. `gradle :app:build --dry-run`: every task listed `SKIPPED`; the settings and configuration lines still printed (configuration is not skipped by a dry run). `gradle :app:build` run twice: first `7 actionable tasks: 7 executed`, second `7 actionable tasks: 7 up-to-date` (1 s). `gradle :app:run` printed `Hello, Gradle`.
4. Error 1, wrong coordinate (`commons-lang3:9.9.9`): `Execution failed for task ':core:compileKotlin'. > Could not resolve all files for configuration ':core:compileClasspath'. > Could not find org.apache.commons:commons-lang3:9.9.9.` followed by the searched URL. Note: the failure appears at the compile task (resolution happens when the classpath is needed), not at configuration.
5. Error 2, missing plugin id in the root `plugins {}`: `Plugin [id: 'com.example.does-not-exist', version: '1.0', apply: false] was not found in any of the following sources:` listing Gradle Core Plugins, Included Builds, Plugin Repositories, and the plugin marker artifact searched. The error names the build file and line 1 with an absolute path in the scratchpad (the lesson prints `build.gradle.kts` only).
6. `api` versus `implementation`: with `implementation` in `:core`, a use of `org.apache.commons.lang3.StringUtils` in `:app` failed `e: .../app/src/main/kotlin/lab/Main.kt:3:12 Unresolved reference 'apache'.` and `6:41 Unresolved reference 'StringUtils'.`; with `api` it compiled and printed `Hello, Gradle!!!`; `:app:dependencies --configuration compileClasspath` then listed commons-lang3 under `project :core` (with `implementation` the compileClasspath of `:app` does not list it; I printed the runtimeClasspath, which does, in item 2). The files were restored afterwards.
7. Groovy twin (`c3lab/groovy`): same project in `settings.gradle`, `build.gradle`, `core/build.gradle`, `app/build.gradle`. First attempt FAILED: `The pluginManagement {} block must appear before any other statements in the script.` (settings.gradle line 4, after `rootProject.name` and a `println`). The identical order in the Kotlin DSL settings file built without that error in this Gradle version (observed, not explained). After moving `pluginManagement` first, `:app:run` printed `Hello, Gradle` and the phases printed in the same order. `gradle :app:tasks` output of the two builds differs by exactly one line: `kotlinDslAccessorsReport` appears only in the Kotlin DSL build (diff of the saved listings).
8. Configuration cache (`--configuration-cache`): run 1 printed "Calculating task graph as no cached configuration is available", the configuration lines, and "Configuration cache entry stored."; run 2 printed "Reusing configuration cache." and NO settings/configuration lines, then the task output, and "Configuration cache entry reused."
9. Build cache (`--build-cache`): after `clean`, the first build executed all seven tasks; after another `clean`, the second showed `:core:compileKotlin FROM-CACHE` and `:app:compileKotlin FROM-CACHE` and `7 actionable tasks: 5 executed, 2 from cache`.

## 6. Repo facts checked for the lesson (read-only)

- Branch history during this session: Baseline 15 was `main` at `1e92a7b`; the C2 fork found `v2` at `ea4971f`; at the end of this lesson the repo was on `chore/pre-release-cleanup` at `2e4953e`. The five Gradle files above are byte-identical on `v2` and on `chore/pre-release-cleanup` (diff empty). An untracked `android/.kotlin/` folder appeared in the repo at 21:25; a Gradle process started from the repo's `android/` folder (the owner's own build, not a lab process) was running at the time. I never ran Gradle or any build in the repo. Not mine; reported only.
- `git check-ignore -v`: `android/.gitignore` ignores `/gradlew` (line 4), `/gradlew.bat` (5), `gradle-wrapper.jar` (1), `/local.properties` (6) and `key.properties` (12); `gradle-wrapper.properties`, `gradle.properties`, both `.kts` files and the root `build.gradle.kts` are tracked. This matches snapshot key `git_setup`.
- `android/app/src` has `debug`, `main`, `profile` and two flavor folders. Flutter's plugin creates the `profile` build type (`FlutterPlugin.kt` line 206: `buildTypes.create("profile")` with `initWith(debugBuildType)`), so the app has two flavors times three build types = six variants (lab-independent; read from source, not run).
- The Flutter tool restores the wrapper: `gradle_utils.dart` `injectGradleWrapperIfNeeded` copies the cache's `gradle_wrapper` artifact directory into `android/` and "Don't override the existing files". `getExecutable` throws "Unable to locate gradlew script" if it still does not exist.
- The Flutter tool picks the Gradle task: `gradle.dart` lines 487 to 489 (`isBuildingBundle ? getBundleTaskFor : getAssembleTaskFor`) and `_runGradleTask(assembleTask, ...)`.
- `FlutterTask` is the "`flutter assemble` invocation" (comment in `FlutterPlugin.kt`).
- `just_audio` is a direct dependency in `pubspec.yaml` (used as the example of a Flutter plugin that has Android code; I did not open its package folder).
- `local.properties` has the keys `flutter.versionCode` and `flutter.versionName` (snapshot key `android_sdk_setup` lists them). How the Flutter tool fills them from `pubspec.yaml` was not traced (Verify badge in the lesson).
- Side finding, not in the lesson: `git ls-files android` lists many generated build-metadata JSON files under `android/app/.cxx/Debug/...` (tracked). Not investigated; the parent may want to look.
- Existing concept rows `build-flavors` and `app-identity` already point at this lesson (`lessonSlug`). Their `notes` text and snapshot keys `application_id`, `namespace`, `ios_bundle_id` name the renamed identifiers (`nastaqim_dev`, `com.islamic.nastaqim`) and are untouched; on `v2` the identifiers differ (`lnastaqim_dev`, `com.islam.lnastaqim`). The lesson prints no identifiers.
- The `project-manifest` concept row (build.yaml) cites `https://docs.swift.org/swiftpm/documentation/packagemanagerdocs/addingdependencies`, which redirects to a 404 on 2026-11-13. This lesson cites the SwiftPM docs index `https://docs.swift.org/latest/documentation/packagemanagerdocs/` (HTTP 200, 0 redirects; the page is script-rendered and its text was not read). The stale source is for the parent or lesson C4.

## 7. Added data

- Concepts (build.yaml): `gradle-build-model` (verify: ios) and `dependency-configuration` (verify: flutter, ios). Sources opened: docs.gradle.org gradle_basics (current), build_lifecycle (8.14.6), developer.android.com/build, /build/dependencies, docs.gradle.org declaring_dependencies, dart.dev/tools/pub/pubspec (200; only the headings `dependencies` and `dev_dependencies` were checked), Apple "Build system" (DocC JSON read: abstract and first paragraph).
- Snapshot keys: none added; the lesson uses `agp`, `gradle`, `kgp`, `compile_sdk`, `min_sdk`, `jvm_target`, `android_sdk_setup`.
- iOS lab (scratchpad `c3lab/swiftpkg`): a two-target Swift package (`swift-tools-version: 6.0`), Swift 6.2.4. `swift package describe --type text` listed the product and targets; first `swift build` failed with `value of type 'String' has no member 'capitalized'` (missing `import Foundation`), fixed; second `swift build` printed `Build complete! (19.31s)`; the program printed `Hello, Gradle`. Not shown in the lesson: the failed first build.

## 8. Not verified (each has a Verify badge in the lesson text)

- Gradle manual text was read on the `current` pages (Gradle 9.9.1), not diffed against the 8.14.6 copies.
- That a `tasks.register` configuration block runs lazily (observed in the lab: the `[app]` line was missing in a dry run of `:app:build`; the task-configuration-avoidance page was not opened).
- Why the Flutter plugin must be applied after the Android and Kotlin plugins (the file's own comment is quoted).
- How the Flutter tool fills `flutter.versionCode` and `flutter.versionName` from `pubspec.yaml`.
- Whether the `tasks.matching { startsWith("assemble") }` block runs for assemble tasks the project did not intend (reading of the code only).
- Whether Dart warns about importing a package that is only a transitive dependency.
- Why the Kotlin DSL settings file accepted `pluginManagement {}` after other statements while Groovy rejected it (observed on Gradle 8.14.6 only).
- What `android.builtInKotlin=false` and `android.newDsl=false` do (flags named in the repo's `gradle.properties`).
- The iOS column: the claim that a Swift Package manifest has no phase split, and the Xcode-vs-Gradle comparison are the lesson's own reading.
- The Flutter tool behaviours (task choice, wrapper injection) are read from the local SDK source; no Flutter build was run.

## 9. Lab 2: Android library (scratchpad `c3lab/android`, never in the repo)

Project: `settings.gradle.kts` with `com.android.library` 8.13.2 and `org.jetbrains.kotlin.android` 2.3.20 declared `apply false` (the repo's AGP and Kotlin plugin versions, snapshot keys `agp` and `kgp`), one module `:lib` (namespace, compileSdk 36, minSdk 24, one flavor dimension `flavors_type` with flavors `dev` and `prod`, each with a `resValue`, Java and Kotlin target 17, `testImplementation` junit). SDK read through a scratch `local.properties` (`sdk.dir`). `ANDROID_USER_HOME` and `GRADLE_USER_HOME` in the scratchpad.

Attempts:
1. Online run: stalled in a TLS socket read (thread dump: `SSLSocketInputRecord.read`) for 13 minutes with no file changes; stopped (my client and daemon only).
2. Online run with `-Dorg.gradle.internal.http.socketTimeout=60000 -Dorg.gradle.internal.http.connectionTimeout=60000`: the Gradle home grew about 2 MB per minute for about 35 minutes. `curl` against dl.google.com measured 19 661 B/s for a 67 KB jar and 383 713 B in 40 s for the aapt2 jar. The other repositories answered normally (HTTP 200 in under 5 s), so the slowness was the transfer rate of this machine and network at the time (machine load average was 60 to 115 from other processes, including the owner's own Gradle build). Stopped (my client and daemon only).
3. Offline run with `GRADLE_RO_DEP_CACHE` pointing at the owner's existing `~/.gradle/caches` (Gradle 8.14.6 Dependency Caching page: a shared read-only cache is looked up first, is accessed without locking, and anything missing is downloaded into the writable cache; "incubating") plus `--offline`. `gradle :lib:tasks --all` succeeded (478 lines of output). The first `:lib:assembleDevDebug` attempt failed offline with `Could not download lifecycle-runtime-2.6.2.aar ... No cached version available for offline mode` (and the same for profileinstaller-1.3.0): those two came in through `androidx.core:core-ktx:1.16.0`, which I had added to the scratch module, and were not in the cache. Removing that dependency (and its one use) gave `BUILD SUCCESSFUL in 52s, 25 actionable tasks: 25 executed`, output `lib/build/outputs/aar/lib-dev-debug.aar`.

Facts recorded for the lesson (step 7): the assemble tasks of the listing (`assemble`, `assembleDebug`, `assembleRelease`, `assembleDev`, `assembleProd`, `assembleDevDebug`, `assembleDevRelease`, `assembleProdDebug`, `assembleProdRelease`, and `...UnitTest` and `...AndroidTest` variants such as `assembleDevDebugUnitTest` and `assembleDevDebugAndroidTest`); the generated `gradleResValues.xml` with the comment "Value from product flavor: dev" and `<string name="lab_name" translatable="false">lab-dev</string>`; the task `generateDevDebugResValues` ran. `check-all` passes with these snippets.

Not verified: that the repo's app (an application module with Flutter's plugin) lists the same task shapes (it adds the `profile` build type; the lab library did not apply Flutter's plugin).

## 10. Writes outside the scratchpad, and cleanup

- The owner's Gradle dependency cache `~/.gradle/caches/modules-2`: 0 files changed (checked with `find -newer` against a marker created before the offline run). Elsewhere under `~/.gradle`, 15 files changed during the run window: the daemon registry and logs of two daemons that are not mine (PIDs 72686 and 26412), two `*.profile` sets in `kotlin-profile` that report a build duration of 1 282 478 ms (about 21 minutes, much longer than my 52 s build, so they belong to the owner's own repo build) and two lock files under `caches/8.14.6`. None of my builds used `~/.gradle` as its `GRADLE_USER_HOME`.
- The Android SDK folder: one file changed, `.knownPackages` (16 lines), modified at 21:45:19. My second offline build ran from 21:44:47 to 21:45:42 and the owner's long repo build finished at about 21:45:10, so the change cannot be attributed to either. No package was installed, updated or removed (the SDK listing was not re-run to compare; only a marker comparison was made).
- An untracked `android/.kotlin/` folder appeared in the repo at 21:25 (owner's build). The repo's staged deletions under `android/app/src/...` visible in `git status` at the end are the owner's own work on branch `chore/pre-release-cleanup`; nothing under `_study/` is tracked.
- `gradle --stop` with the scratch `GRADLE_USER_HOME` stopped the lab's daemons; afterwards `ps` showed only PIDs 72686 (existed before the lab) and 26412 (owner's build). No qemu or netsimd process runs and `adb devices` is empty. No emulator or device was used by this lesson.
- Scratch folders are left in the session scratchpad (about 520 MB for the Gradle home, the 139 MB Gradle zip, the lab projects and logs).
