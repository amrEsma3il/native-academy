# Part C: lesson version-catalogs (C4)

verified_on: 2026-11-13. Written by the lesson fork; the parent does not flip anything (the fork set the status and regenerated CONTENT_MAP).

## 1. Repo state at every read (read-only)

All repo reads for this lesson: branch `chore/pre-release-cleanup`, HEAD `2e4953e` (the owner has switched branches during the session: `main` 1e92a7b at the start, `v2` ea4971f, then this branch). The Gradle files read (`android/app/build.gradle.kts`, `android/settings.gradle.kts`, `android/build.gradle.kts`) were found identical on `v2` and this branch by the C3 fork; I did not re-diff them. The lesson prints no ids, flavor names or versions of the repo's own dependencies.

Facts (command, then result):
- `git ls-files | grep -E "libs.versions.toml|\.versions\.toml|gradle.lockfile"` printed nothing: no version catalog and no Gradle lockfile are tracked. `ls android/gradle` shows only `wrapper`.
- `android/app/build.gradle.kts` lines 112 to 125: the `dependencies` block has eight lines: `implementation` of Kotlin stdlib-jdk8 (hard-coded version), two `androidx.window` libraries (hard-coded), `coreLibraryDesugaring` of the desugar tools (hard-coded), `testImplementation` junit (hard-coded), two `androidTestImplementation` (runner, espresso; hard-coded) and `implementation(platform("com.google.firebase:firebase-bom:..."))` with a comment "Import the Firebase BoM". No Firebase library line follows it in that file. Seven versioned lines, one BOM. Versions are not copied into the lesson.
- Repositories: `settings.gradle.kts` `pluginManagement { repositories { google(); mavenCentral(); gradlePluginPortal() } }`; root `build.gradle.kts` `allprojects { repositories { google(); mavenCentral() } }`.
- `pubspec.yaml`: 50 entries under `dependencies:` (two `sdk: flutter`, two with a `path:` or `git:` source), no `dependency_overrides`; `pubspec.lock` is tracked: 228 packages, 50 `direct main`, 172 transitive, 6 other (direct dev). Stored as snapshot key `dependency_management_setup`.
- Not checked: whether FlutterFire's own Android modules import the Firebase BoM themselves, so whether the `platform()` line in the app file constrains the Firebase libraries that the plugins pull in. The lesson says so (Verify badge).

## 2. Documentation pages opened (curl -sL, 2026-11-13; "r" = redirects followed)

| Page | Result |
|---|---|
| docs.gradle.org/8.14.6/userguide/version_catalogs.html | 200, r=0 |
| .../platforms.html, dependency_resolution.html, dependency_versions.html, viewing_debugging_dependencies.html, dependency_locking.html, declaring_repositories.html, dependency_management_terminology.html, dependency_constraints.html (all 8.14.6) | 200, r=0 each |
| developer.android.com/build/migrate-to-catalogs | 200, r=0 |
| developer.android.com/build/dependencies | 200, r=0 |
| developer.android.com/develop/ui/compose/bom | 200, r=0 |
| developer.android.com/develop/ui/compose/bom/bom-mapping | 200, r=0 (opened, not quoted) |
| dart.dev/tools/pub/dependencies, /versioning, /pubspec | 200, r=0 |
| dart.dev/tools/pub/glossary | 200 after 1 redirect to dart.dev/resources/glossary (cited by the new address) |
| dart.dev/tools/pub/cmd/pub-outdated, pub-get and docs.flutter.dev/packages-and-plugins/using-packages | NOT opened: the connection timed out (HTTP code 000) on the first and the second try; not cited |
| firebase.google.com/docs/android/learn-more | 200, r=0 |
| maven.apache.org/guides/mini/guide-naming-conventions.html | 200, r=0 (page says "Last Published: 2026-11-13") |
| maven.apache.org/pom.html | 200, r=0 (opened, not quoted) |

Gradle's "current" documentation describes a newer Gradle than the lab's 8.14.6, so every Gradle page cited is the 8.14.6 copy.

## 3. Claims and where they come from

- Catalog file, sections, advantages: version_catalogs page. "The TOML file has four sections: [versions] ... [libraries] ... [bundles] ... [plugins]". Advantages listed: type-safe accessors, centralized version management ("Each catalog is visible to all projects in a build"), dependency bundles, version separation, conflict resolution ("version catalogs declare requested versions but do not enforce them during conflict resolution"). "Gradle automatically imports a catalog in the gradle directory named libs.versions.toml". Aliases: "identifiers separated by a dash, underscore, or dot", normalized to dot notation (`guava` to `libs.guava`, `groovy-core` to `libs.groovy.core`, `androidx.awesome.lib` to `libs.androidx.awesome.lib`). The lab confirms with `commons-lang3` to `libs.commons.lang3`, `kotlin-jvm` to `libs.plugins.kotlin.jvm`, bundle `kotlinx` to `libs.bundles.kotlinx`.
- Android's page: "In your root project's gradle folder, create a file called libs.versions.toml. Gradle looks for the catalog in the libs.versions.toml file by default" and the three sections it lists ([versions], [libraries], [plugins]).
- Version syntax: dependency_versions page: exact versions and `+` ranges (`5.3.+`), `latest.release`, Maven ranges, rich versions (strictly, require, prefer, reject). "Gradle resolves any dependency version conflicts by selecting the greatest version found in the dependency graph." `strictly` can downgrade.
- Platforms and BOMs: platforms page: "Platforms are also commonly published as Maven BOMs (Bill of Materials), which Gradle natively supports. To use a platform, declare a dependency with the platform keyword"; `enforcedPlatform` "can be used to override any versions found in the dependency graph, but should be used with caution as it is effectively transitive and exports forced versions to all consumers".
- Compose BOM page: "The Compose Bill of Materials (BOM) lets you manage all of your Compose library versions by specifying only the BOM's version. The BOM itself has links to the stable versions of the different Compose libraries, in such a way that they work well together." The libraries are declared "without a version definition". Not forced to use it: "No. You can still choose to add each dependency version manually."
- Firebase: learn-more page: "if you want to use the Firebase Android BoM (recommended) ... import the BoM platform. You'll also need to remove the versions from each Firebase library dependency line."
- Locking: dependency_locking page: "To ensure reproducible builds, it's necessary to lock versions of dependencies and their transitive dependencies"; `./gradlew dependencies --write-locks` "will create or update the lock state for each resolved configuration".
- dependencyInsight: viewing_debugging_dependencies page: the `dependencies` task renders the tree; `dependencyInsight` identifies "the selected version" and why.
- Maven coordinates: Maven naming-conventions page: groupId "uniquely identifies a project group", starts with a reversed domain name; artifactId is the artifact's name (lowercase letters, digits, hyphens); version "should follow the rules of Semantic Versioning 1.0.0" as a recommendation.
- pub: pubspec page: `^1.4.0` means "any version from 1.4.0 to 2.0.0 (but not 2.0.0 itself)"; `dependency_overrides` "temporarily override all references to a dependency". Glossary: lockfile is "A file named pubspec.lock that specifies the concrete versions ... for every immediate and transitive dependency"; "Application packages should check their lockfiles into source control".
- Repository names `google()`, `mavenCentral()`, `gradlePluginPortal()`: declaring_repositories page was opened (200) but the lesson only relies on the repo's own files and the lab's output for what each is; the lesson's one-line descriptions are labelled our reading where the page text was not quoted.

## 4. The Android lab (scratch, never in the repo)

Location: `<scratchpad>/c4lab/` (`hard/`, `catalog/`). Gradle 8.14.6 from the C3 lab's scratch download, JDK 21 (Temurin), `GRADLE_USER_HOME` = the C3 scratch Gradle home, `GRADLE_RO_DEP_CACHE` = the owner's `~/.gradle/caches` (read-only shared cache, as in C3), always `--offline`. Online downloads stalled in C3, so nothing was downloaded: every dependency came from a cache. Limits: only the libraries that were already in a cache can be resolved. The lab therefore uses kotlinx-serialization-json 1.8.1 (with its BOM), kotlinx-coroutines-core 1.9.0 (with its BOM) and commons-lang3 3.16.0 and 3.17.0, with Kotlin Gradle plugin 2.3.20 (same as the repo's `kgp` key). The Compose BOM itself could not be resolved offline (it is not in any cache), which is why the lesson's BOM runs use the kotlinx BOMs and the Compose BOM is described from its page and from C12's research.

Runs (logs in `c4lab/logs/`, trimmed in the lesson):
1. `hard/`: three hard-coded `implementation("group:artifact:version")` lines; `gradle --offline run` printed `Gradle`.
2. `gradle dependencies --configuration runtimeClasspath`: tree shows `kotlin-stdlib:2.1.20 -> 2.3.20` (from serialization), `kotlin-stdlib:2.0.0 -> 2.3.20` (from coroutines), `annotations:13.0 -> 23.0.0`, and the two BOMs as nodes with `(c)` constraint lines.
3. `dependencyInsight --dependency kotlin-stdlib`: `Selection reasons: - By conflict resolution: between versions 2.3.20, 2.1.20 and 2.0.0`.
4. `catalog/`: `gradle/libs.versions.toml` with `[versions]` (4), `[libraries]` (5, two of them BOMs and two versionless), `[bundles]` (1) and `[plugins]` (1); `build.gradle.kts` uses `alias(libs.plugins.kotlin.jvm)`, `platform(libs.coroutines.bom)`, `platform(libs.serialization.bom)`, `libs.bundles.kotlinx`, `libs.commons.lang3`. `gradle --offline run` printed `Gradle`. The versionless libraries print as `kotlinx-coroutines-core -> 1.9.0`; `dependencyInsight --dependency kotlinx-coroutines-core` printed `kotlinx-coroutines-core:1.9.0 (by constraint)` and the path through `kotlinx-coroutines-bom:1.9.0`.
5. Errors: (a) `libs.commons.lang` (alias not in the catalog): `e: ... build.gradle.kts:10:33: Unresolved reference: lang`, `Script compilation error: Line 10: implementation(libs.commons.lang)`; (b) removing the `commons-lang3` entry from the toml: `Unresolved reference: commons`; (c) `version.ref = "lang"` with no such version: `InvalidUserDataException: Invalid catalog definition: ... version reference 'lang' doesn't exist ... Possible solutions: 1. Declare 'lang' in the catalog. 2. Use one of the following existing versions: 'coroutines', 'kotlin', 'lang3', or 'serialization'.` and a link to `docs.gradle.org/8.14.6/userguide/version_catalog_problems.html#undefined_version_reference` (that page was NOT opened; the link is printed output only and is not cited as a source).
6. Conflict: `libs.commons.lang3` (3.16.0) plus `runtimeOnly("...:commons-lang3:3.17.0")`: `dependencyInsight` printed `org.apache.commons:commons-lang3:3.17.0`, `Selection reasons: - By conflict resolution: between versions 3.17.0 and 3.16.0` and `3.16.0 -> 3.17.0`. This shows a catalog does not pin: the highest request wins.
7. Dynamic version: `commons-lang3:3.+` offline: `FAILED`; `Could not resolve org.apache.commons:commons-lang3:3.+. - No cached version listing for org.apache.commons:commons-lang3:3.+ available for offline mode.` Honest limit: this proves that a dynamic version needs a version listing (so a network or a cached listing); it does NOT show which version `3.+` would have picked, because that listing was not available.
8. Locking: added `dependencyLocking { lockAllConfigurations() }`; `gradle --offline dependencies --write-locks` created `gradle.lockfile` (and `settings-gradle.lockfile`) with lines such as `org.apache.commons:commons-lang3:3.16.0=compileClasspath,runtimeClasspath,testCompileClasspath,testRuntimeClasspath` and `kotlin-stdlib:2.3.20=...` for the compile, runtime and Kotlin compiler classpaths. Stale lock: after changing `lang3` to 3.17.0 in the toml without updating the lock, `gradle dependencies` printed `org.apache.commons:commons-lang3:3.17.0 FAILED` and `org.apache.commons:commons-lang3:{strictly 3.16.0} FAILED` (the lock acts as a strict constraint). `--write-locks` rewrote the lock to 3.17.0; I changed the toml back and wrote the lock again (3.16.0). The exact long error text was not captured (only the two tree lines above).
9. A catalog entry plus the Kotlin plugin: the plugin alias `libs.plugins.kotlin.jvm` resolved the plugin 2.3.20 from the C3 scratch cache.

## 5. The Dart lab (scratch pure-Dart project in `c4lab/dartpub`, outside the repo)

`dart pub get --offline` against the owner's existing pub cache (`~/.pub-cache`, read only; PUB_CACHE not changed). pubspec: `collection ^1.19.0`, `equatable ^2.0.7`, `path ^1.9.0`. Output: `+ collection 1.19.1`, `+ equatable 2.1.0`, `+ meta 1.19.0`, `+ path 1.9.1`, `Changed 4 dependencies!`. `pubspec.lock` was generated with `dependency: "direct main"` for three and `dependency: transitive` for `meta`, with `version` and a `sha256` per package. The pub cache had equatable 2.0.7 and 2.1.0 and the solver chose 2.1.0 (observed: the newest version the constraints allow, among the versions in the cache; I did not find a docs sentence for the rule, so the lesson states it as observed). `dart pub deps` printed the tree. Unsolvable constraint (`path: ^2.0.0`): `Because c4_pub_lab depends on path ^2.0.0 which doesn't match any versions, version solving failed.` plus a suggestion `dart pub add path:^1.9.1`. `dependency_overrides: meta: 1.17.0`: `! meta 1.17.0 (overridden) (1.19.0 available)`, `Got dependencies!`, and the lock now says `dependency: "direct overridden"`, version 1.17.0. `dart pub outdated` and `dart pub deps` have no `--offline` flag in Dart 3.12.2 (`Could not find an option named "--offline"`); `dart pub outdated` was not run, so the lesson shows no output for it and says so.

## 6. The iOS lab (scratch SwiftPM, `c4lab/spm`)

A library package `Lib` in a throwaway git repo (`GIT_CONFIG_GLOBAL` and `GIT_CONFIG_SYSTEM` set to `/dev/null`, per D-029) with tags 1.2.0 and 1.3.0, and an executable `App` with `.package(url: "file://<scratch>/spm/Lib", from: "1.2.0")`. `swift package resolve` (with `--cache-path`, `--config-path`, `--security-path` in the scratchpad) printed `Computed <scratch>/spm/Lib at 1.3.0` and wrote `Package.resolved` with `"version" : "1.3.0"` and a revision hash. `swift build` printed `Build complete!`; the program printed `Hello 1.3.0`. Swift 6.2.4. Not run: a remote package; Xcode's own package UI; `swift package update`.

## 7. Writes outside the scratchpad

- `~/.swiftpm/security` has a modification time inside the lab window although `--security-path` pointed at the scratchpad. `~/.swiftpm` already existed (its `cache` and `configuration` entries are symlinks dated April 2026); nothing else under `~/.swiftpm`, `~/Library/Caches/org.swift.swiftpm` or `~/Library/org.swift.swiftpm` changed in the last 30 minutes. Whether SwiftPM created or only touched the `security` directory was not determined.
- Gradle: all builds used the scratch `GRADLE_USER_HOME` and `--offline`; the owner's `~/.gradle/caches` was read only through `GRADLE_RO_DEP_CACHE`. I did not run a before/after file comparison of `~/.gradle` for this lesson (C3 did one); the owner's own Gradle builds were running on this machine during the session, so such a comparison would not have been attributable anyway.
- Dart: `dart pub get --offline` read `~/.pub-cache` (no downloads, `--offline`); it wrote only `pubspec.lock` and `.dart_tool` inside the scratch project. TMPDIR was the scratchpad.
- No Gradle, Flutter or Dart command was run inside the lnastaqim repo.

## 8. Not verified (each has a Verify badge or a plain statement in the lesson text)

- Whether the FlutterFire plugins' own Gradle modules import the Firebase BoM, so whether the app file's `platform()` line affects them.
- That the repo's `kotlin-stdlib-jdk8` line is raised by conflict resolution to the Kotlin plugin's stdlib in the real build (the lab shows the rule on a scratch project; the repo build was not run).
- Which version a dynamic `3.+` would select (offline: no version listing).
- The Compose BOM could not be resolved offline; its mapping page was opened but not quoted. The version coupling example (newest BOM needed AGP 9.1 or higher) is C12's own lab result (research/part-c-responsive-adaptive-android.md section 4), not repeated here.
- The rule that pub picks the newest allowed version is observed in one lab, not read from a page.
- The iOS column of the three concept rows (SwiftPM requirement kinds, `Package.resolved`, no BOM) is the lesson's own reading plus the one-package lab; the SwiftPM documentation pages were not read (the index page is script-rendered).
- `dart pub outdated` output (no `--offline` flag, not run) and the pages for `pub get`/`pub outdated` (timeouts).

## 9. Added data

- Concepts (build.yaml): `version-catalog`, `bom-platform`, `dependency-lockfile` (verify: ios, or flutter and ios; sources listed in the rows, all opened).
- Snapshot key: `dependency_management_setup` (HEAD 2e4953e).
- Reused concept: `dependency-configuration`, `gradle-build-model`.

## 10. Cleanup

See the end of the lesson fork's report: `gradle --stop` with the scratch `GRADLE_USER_HOME`; no emulator or device used.
