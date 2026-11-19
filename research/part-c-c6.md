# Part C: lesson manifest (C6)

verified_on: 2026-11-16. Written by the lesson fork. The fork set `status: done` for this lesson only and regenerated CONTENT_MAP. PROGRESS.md was not edited.

## 1. Repo state (read-only)

Branch `feature/smart-khatmas`, HEAD `6f70ea9`. Commands and results:
- `android/app/src/main/AndroidManifest.xml` (read in full): 15 `<uses-permission` lines, of which 4 carry `tools:node="remove"` (RECORD_AUDIO, WRITE_EXTERNAL_STORAGE, READ_EXTERNAL_STORAGE, the advertising-id permission); 2 `<uses-feature` lines (camera `required=false`; camera.any `required=false` with `tools:replace="android:required"`); 1 `<activity` (`.MainActivity`, `exported=true`, `launchMode=singleTop`, `configChanges` with 11 values, 2 intent filters: MAIN/LAUNCHER and VIEW/DEFAULT/BROWSABLE with a custom scheme and host); 1 `<service` and 1 media-button `<receiver` (audio_service plugin, both `exported=true`, one intent filter each); 3 flutter_local_notifications `<receiver`s with `exported=false` (one with a boot filter); `<queries>` with 4 `<intent>` entries (PROCESS_TEXT, VIEW https, DIAL tel, SENDTO mailto); application attributes `label`, `name="${applicationName}"`, `icon`, `networkSecurityConfig`, `enableOnBackInvokedCallback="true"`; no `package`/`applicationId` in the file; exported true 3 / false 3. `grep -c` on element names for every count.
- `src/debug/AndroidManifest.xml` and `src/profile/AndroidManifest.xml`: only the INTERNET permission (with the Flutter template comment).
- `android/app/build.gradle.kts`: `namespace = "com.islamic.nastaqim"`; `applicationId` `com.islamic.nastaqim` (prod) and `com.islamic.nastaqim.dev` (dev flavor); `targetSdk = flutter.targetSdkVersion` (value not read); no `manifestPlaceholders` and no `applicationName` in any tracked android Gradle file (`git grep applicationName -- android` only matches the manifest). Who sets `${applicationName}` was NOT checked.
- Owner's existing build output (read only, I ran no build): `build/app/intermediates/merged_manifest/nastaqim_prodDebug/processNastaqim_prodDebugMainManifest/AndroidManifest.xml` (modified 2026-11-16 20:40) and the prodRelease one (2026-11-15 17:53): both 14 uses-permission, 2 uses-feature, 5 activity, 12 service, 17 receiver, 3 provider, 18 intent filters; `package="com.islamic.nastaqim"`; no RECORD_AUDIO or advertising-id permission; `android:name="android.app.Application"`. These files may lag HEAD; counts are stated as the owner's existing output in the lesson.
- `ios/Runner/Info.plist` key names via `/usr/libexec/PlistBuddy -c Print` (names only, values not copied): CFBundleIdentifier, CFBundleDisplayName, CFBundleShortVersionString, NSCameraUsageDescription, NSLocationWhenInUseUsageDescription, UIBackgroundModes, LSApplicationQueriesSchemes, UISupportedInterfaceOrientations and others. `git ls-files ios` shows `Runner/Info.plist` and `Runner/Runner.entitlements`.
- Snapshot key added: `manifest_setup`. Concepts added (build.yaml): `app-manifest`, `manifest-merge`, `exported-component`, `package-visibility`. `app-identity` reused. `exported-component` and `package-visibility` have `area: platform` but live in build.yaml (the `data` check passes; move them if you prefer the files split by area).

## 2. Documentation pages opened (curl -sL, 2026-11-16; "r" = redirects followed)

| Page | Result |
|---|---|
| developer.android.com/guide/topics/manifest/manifest-intro | 200, r=0 |
| developer.android.com/guide/topics/manifest/manifest-element | 200, r=0 |
| developer.android.com/guide/topics/manifest/application-element | 200, r=0 (read only for the file list; not cited) |
| developer.android.com/guide/topics/manifest/activity-element | 200, r=0 |
| developer.android.com/guide/topics/manifest/uses-feature-element | 200, r=0 |
| developer.android.com/guide/topics/manifest/uses-permission-element | 200, r=0 (not cited) |
| developer.android.com/guide/topics/manifest/queries-element | 200, r=0 |
| developer.android.com/training/package-visibility | 200, r=0 |
| developer.android.com/about/versions/12/behavior-changes-12 | 200, r=0 |
| developer.android.com/studio/build/manage-manifests | 200 after 1 redirect to developer.android.com/build/manage-manifests (cited by the new address, which returned 200 with r=0) |
| developer.apple.com/tutorials/data/documentation/bundleresources/information-property-list.json | 200 (DocC JSON, cited by the human URL, D-009) |
| developer.apple.com/tutorials/data/documentation/uikit/uiapplication/canopenurl(_:).json | 200 (cited by the human URL) |
| developer.apple.com/.../bundleresources/information-property-list/lsapplicationqueriesschemes.json | 404: the key's own page was NOT opened, and the lesson says so |

Claims and sources:
- Manifest purpose, required declarations, components must be declared, leading dot prefixed with namespace, intent filters, permissions must be declared whatever the version, `uses-feature` and Play filtering, `uses-sdk` overridden by Gradle: manifest-intro.
- `package` attribute and "represents ... package name": manifest-element (lines 74-80 of the extracted text; not read further).
- `android:exported` values and default: activity-element (lines 390-405).
- Explicit `android:exported` for intent-filter components on Android 12 and the exact merger error wording: behavior-changes-12 ("Safer component exporting"). The lab's real error text matches the shape of the page's message.
- CAMERA permission implies a required back camera unless `android.hardware.camera` is declared `required=false`: uses-feature-element (lines 259-272, 453-469).
- Merge priorities, Table 1 (attribute outcomes), OR merge for `uses-feature` required, `uses-sdk` from Gradle, markers (`tools:node="remove"`, `tools:replace`), placeholders context, report path `build/outputs/logs/manifest-merger-<variant>-report.txt`: manage-manifests. The Merged Manifest tab description is from the page; Studio was not run.
- Package visibility on Android 11 (API 30): package-visibility (quote checked against the extracted text); `<queries>` children: queries-element.
- Apple: "A resource containing key-value pairs that identify and configure a bundle" (information-property-list abstract); `canOpenURL` false for an undeclared scheme (canopenurl page; the plist key name inside the sentence was stripped in the JSON, so the key name comes from the repo's Info.plist).

## 3. The Android lab (scratch, never in the repo)

Location: `<scratchpad>/c6lab/` (copy of c5lab without build outputs; logs in `c6logs/`). Same setup as C5: Gradle 8.14.6 from the owner's existing wrapper distribution (read-only), `GRADLE_USER_HOME` = `<scratchpad>/c5-guh`, `GRADLE_RO_DEP_CACHE` = `~/.gradle/caches`, always `--offline`, AGP 8.13.2, Kotlin plugin 2.3.20, JDK 21, compileSdk 36. Added a second module `:lib` (com.android.library, a `SyncService` class) and `src/debug/AndroidManifest.xml` (INTERNET), a `debug { applicationIdSuffix = ".debug" }` build type, `manifestPlaceholders["labTag"]` and a `<meta-data android:value="${labTag}">`. Only `processDebugMainManifest` and `processReleaseMainManifest` were run (they merge manifests without compiling or signing): no APK was built in this lesson.

Runs and results:
1. Baseline (C5's project, no library): BUILD SUCCESSFUL in 7 m 14 s (cold, machine under load). Merged debug manifest shows `.MainActivity` expanded to the full name.
2. First attempt to add the library: FAILED at settings: `Plugin [id: 'com.android.library', version: '8.13.2', apply: false] was not found` (the plugin-marker artifact is not in the offline cache). Fixed by dropping the `plugins {}` line in settings and applying `id("com.android.library")` in the library's build file without a version (the plugin is on the classpath through the application plugin's marker). Not in the lesson.
3. With `:lib`, debug overlay, suffix, placeholder: BUILD SUCCESSFUL in 3 m 38 s. Debug merged: `package="dev.example.anatomy.debug"`, `INTERNET` (from src/debug), `CAMERA`, `RECORD_AUDIO`, camera feature `required="true"` and `SyncService` (from :lib), `android:debuggable="true"`, `meta-data` value `lab-main`. Release merged: `package="dev.example.anatomy"`, no INTERNET, no debuggable. The merger report (`app/build/outputs/logs/manifest-merger-debug-report.txt`) printed ADDED/MERGED/INJECTED lines (excerpt in the lesson, paths shortened).
4. E1 (`tools:node="remove"` on RECORD_AUDIO plus app `uses-feature` camera `required=false` without marker): exit 0; merged has no RECORD_AUDIO; feature `required="true"` (OR merge).
5. E2 (`tools:replace="android:required"`): exit 0; feature `required="false"`.
6. E3 (library `<application android:label="Lib label">`): exit 1, `Manifest merger failed : Attribute application@label value=(@string/app_name) from AndroidManifest.xml:7:9-41 is also present at [:lib] AndroidManifest.xml:14:18-43 value=(Lib label). Suggestion: add 'tools:replace="android:label"' to <application> element at AndroidManifest.xml to override.` E3fix (`tools:replace="android:label"`): exit 0; merged label `@string/app_name`.
7. E4 (second activity with a SEND intent filter, no `android:exported`): exit 1, `android:exported needs to be explicitly specified for element <activity#dev.example.anatomy.ShareActivity>. Apps targeting Android 12 and higher are required to specify an explicit value ...`.
8. E5 (placeholder `${missingTag}`): exit 1, `Attribute meta-data#lab.tag@value at AndroidManifest.xml:9:43-72 requires a placeholder substitution but no value for <missingTag> is provided.` (the summary line is "Manifest merger failed with multiple errors, see logs"; the detail is in the task log, which the lesson quotes as the key sentence).
9. Swift: `PlistRead.swift` passed `swiftc -typecheck -swift-version 5` and `-swift-version 6`, compiled and run as a command-line tool: `(no display name): camera usage text missing, 0 query schemes` (a bare tool has no Info.plist).

Lab files were restored to the lesson's baseline manifests after E5. The experiments were done one change at a time; the combined manifest block in the lesson's Android tab was not built as one file (the lesson says so).

## 4. Docs-only or unverified (labelled in the lesson text)

- A wrong class name in `android:name` failing at launch rather than at compile time: my reading, not tested, not in a docs page I opened.
- Why the audio plugin exports its service and receiver; what `enableOnBackInvokedCallback` and `networkSecurityConfig` do (pages not opened); who fills `${applicationName}`.
- The runtime effect of `<queries>` on a device (no device lab).
- `LSApplicationQueriesSchemes` as the Apple key: read from the repo's Info.plist; Apple's key page returned 404 at the slug tried and was not opened.
- Android Studio's Merged Manifest tab; the dates of any manifest feature (none claimed).
- The diff-after-upgrade method for plugins (no upgrade run).
- Repo merged-manifest counts come from the owner's existing build output, not from a fresh merge.

## 5. Writes outside the lab, and cleanup

- Only `_study/native-academy/` and the session scratchpad were written (plus a brief `/tmp/x` file for a status comparison, deleted at once; the project rule says scratchpad, so noted). Nothing in the repo: no Gradle or Flutter command ran in the repo; its `build/` output was only read.
- The attached phone was not touched: `adb devices` was only run to list (one device listed, identifier not recorded). No install, no display change.
- `gradle --stop` (scratch `GRADLE_USER_HOME`) stopped the lab's daemon: "1 Daemon stopped"; `ps` shows no process with `c5-guh`.
- Repo `git status --porcelain` at the end differs from the parent's Baseline 17 by three entries (` M lib/core/constants/images.dart`, `?? assets/images/khatma_feature_icon.svg`, `?? test/features/quran/moshaf_read_tracker_test.dart`): the owner's khatma work, not written by this lesson.
- Scratch folders remain in the scratchpad: c6lab, c6logs, c6docs, c6swift, c6stage.
