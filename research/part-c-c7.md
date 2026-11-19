# Part C: lesson app-components-intents (C7)

verified_on: 2026-11-16. Written by the lesson fork. The fork set `status: done` for this lesson only and regenerated CONTENT_MAP. PROGRESS.md was not edited.

## 1. Repo state (read-only)

Branch `feature/smart-khatmas`, HEAD `6f70ea9`.
- `android/app/src/main/kotlin/com/islamic/nastaqim/MainActivity.kt` read in full (the only Kotlin file in the app). Facts used: `class MainActivity : AudioServiceActivity()`; a MethodChannel `qr.nastaqim/channel` handling `initialLink`; an EventChannel `qr.nastaqim/events` whose `onListen` stores a receiver from `createChangeReceiver`; `onCreate` reads `intent.data`; `onNewIntent` calls `validateDeepLink`; `validateDeepLink` calls `invokeMethod("navigateTo", url)`. `grep -n "registerReceiver|sendBroadcast|startActivity|startService|PendingIntent|Intent("` returned only the `onNewIntent` line, so there is no `registerReceiver` call: the receiver is never registered (a reading, not a run).
- `AudioServiceActivity`: read in the pub cache, `~/.pub-cache/hosted/pub.dev/audio_service-0.18.18/.../AudioServiceActivity.java`, line 10 `public class AudioServiceActivity extends FlutterActivity`.
- Manifest facts reused from C6's `manifest_setup`; re-read the activity block (`launchMode="singleTop"`, two filters: MAIN/LAUNCHER and VIEW/DEFAULT/BROWSABLE with `<data android:scheme="qr" android:host=...>`).
- `lib/core/utilits/controller/deep_link_cubit.dart` read (MethodChannel, EventChannel, `navigateTo` handler, `initialLink` call). Dart counts: `MethodChannel(` 2 in 2 files (deep_link_cubit.dart, ios_adhan_bridge.dart), `EventChannel(` 2 in 2 files, `launchUrl(` 1, `SharePlus|Share.share` 8 in 3 files, `AndroidIntent(` 0; pubspec direct dependencies url_launcher, share_plus, workmanager, audio_service, flutter_local_notifications.
- Snapshot key added: `components_intents_usage` (repo-snapshot.yaml). Concepts added (platform.yaml): `app-component`, `intent`, `intent-filter`, `pending-intent`. Reused: `exported-component`, `package-visibility`, `platform-channel`, `deep-links`.

## 2. Documentation pages opened (curl -sL, 2026-11-16)

| Page | Result |
|---|---|
| developer.android.com/guide/components/fundamentals | 200, r=0 |
| developer.android.com/guide/components/intents-filters | 200, r=0 |
| developer.android.com/guide/components/intents-common | 200, r=0 (fetched, not cited) |
| developer.android.com/guide/topics/providers/content-provider-basics | 200, r=0 |
| developer.android.com/guide/components/broadcasts | 200 after 1 redirect to developer.android.com/develop/background-work/background-tasks/broadcasts (cited by the new address) |
| developer.android.com/training/sharing/send | 200 after 1 redirect to developer.android.com/develop/ui/compose/sharing/send (cited by the new address) |
| developer.android.com/training/sharing/shareheet | 200 after 1 redirect to developer.android.com/develop/ui/compose/sharing (fetched, not cited) |
| developer.android.com/guide/components/services-overview | 404, not cited |
| developer.android.com/topic/security/risks/implicit-intent | 404, not cited |
| Apple DocC JSON: swiftui/view/onopenurl(perform:), swiftui/sharelink, xcode/defining-a-custom-url-scheme-for-your-app | 200, cited by the human URL (D-009) |
| Apple DocC JSON: foundation/nsuseractivity, appintents, uikit/uiapplication/open(_:options:completionhandler:), uikit/uiactivityviewcontroller, usernotifications/unusernotificationcenterdelegate, swiftui/app | 200; the last two are cited only inside concept rows (sources), the first four are not cited in the lesson text |

Claims and sources: no `main()`, components as entry points, "your app can't directly activate a component from another app. However, the Android system can", intent activates three of four types, provider via ContentResolver: fundamentals and provider-basics pages. Explicit vs implicit, intent filter definition, "intent filter isn't a secure way", exported=false advice, services need explicit intents and `bindService` exception since Android 5.0, `CATEGORY_DEFAULT` automatically added by `startActivity`, the three tests (action/category/data and the data rules a to d), `createChooser`, PendingIntent creators and the Android 12 mutability flags and `IllegalArgumentException`: intents-filters page (read in the extracted text, lines 60 to 830). Android 8.0 manifest-receiver limit: broadcasts page. Sharesheet quote: sharing page. Apple quotes: abstracts in the DocC JSON of onOpenURL, ShareLink and the custom-URL-scheme article.

## 3. The lab (scratch, never in the repo)

Location: `<scratchpad>/c7lab/` (copy of `c6lab` without the library module, build outputs and Gradle caches), logs in `c7logs/`. Same toolchain as C5/C6: Gradle 8.14.6 from the owner's existing wrapper distribution (read-only), `GRADLE_USER_HOME` = `<scratchpad>/c5-guh`, `GRADLE_RO_DEP_CACHE` = `~/.gradle/caches`, always `--offline`, AGP 8.13.2, Kotlin plugin 2.3.20, JDK 21, compileSdk 36, no libraries.

1. Components written: MainActivity (explicit intent, implicit VIEW with `resolveActivity`, SEND with `createChooser`, `startService`, a package-limited `sendBroadcast`, a `PendingIntent.getActivity` with `FLAG_IMMUTABLE`), DetailActivity, ShareActivity, LinkActivity, ReminderService, BootReceiver, NotesProvider; manifest with the filters shown in the lesson and a `<queries>` entry for VIEW https.
2. First `assembleDebug` FAILED after 6 m 28 s: Kotlin error in NotesProvider (`arrayOf(1, "first note")` inferred an intersection type). Fixed with `arrayOf<Any>`. Quoted in the lesson as a Kotlin rule, not an Android one.
3. Second `assembleDebug`: BUILD SUCCESSFUL in 51 s. APK 880 336 bytes. `aapt2 dump xmltree --file AndroidManifest.xml app-debug.apk` (build-tools 36.0.0) gave the components, filters and `exported` values quoted; `aapt2 dump badging` gave `package: name='dev.example.anatomy.debug'` and `launchable-activity: name='dev.example.anatomy.MainActivity'`. The merged manifest (`processDebugMainManifest`) agrees.
4. Missing-declaration experiment: DetailActivity removed from the manifest only. `lintDebug` first aborted on an unrelated MissingTranslation error (the lab's `values-ar` has no `app_name`); with `lint { abortOnError = false; textReport = true }` it printed 1 error and 3 warnings, none about DetailActivity (OldTargetApi, MissingTranslation, two SetTextI18n). `assembleDebug` was BUILD SUCCESSFUL and `aapt2 dump xmltree ... | grep -c DetailActivity` printed 0. The manifest was restored afterwards (`c7logs/manifest-good.xml`). The runtime failure of starting an undeclared activity was NOT run.
5. JVM model (`c7model/IntentModel.kt`): documented action, category and data tests, written from the intents-filters page, run with kotlinc 2.3.20 on JRE 21 (`java -jar model.jar`, output in `c7logs/model-run.txt`). One unused-`!!` warning was fixed. It is labelled as a model in the lesson. Known simplifications: no port or path, no priority ordering, no wildcard beyond `type/*`, MIME inference from URIs not modelled.
6. Swift: `c7swift/Links.swift` (`Link`, `ShareLink`, `.onOpenURL`) type-checked against the iPhone simulator SDK with `-target arm64-apple-ios17.0-simulator`, `-swift-version 5` and `6`, Swift 6.2.4: no diagnostics (`c7logs/swift-typecheck.txt`). Not run.

## 4. Docs-only or unverified (labelled in the lesson text)

- Whether `resolveActivity` returns null without a `<queries>` entry on a real Android 11 device.
- That a missing activity declaration fails at run time (implied by the fundamentals page, not run).
- Delivery of a SEND or VIEW intent to the lab's activities by a real device; the filters are real (read from the APK), the matching is a model.
- Whether the model's consequence for `startActivity` with MAIN + LAUNCHER (no match) and a direct query (match) holds on a device.
- Which broadcasts are exempt from the Android 8.0 manifest-receiver limit, and whether BOOT_COMPLETED is one.
- Whether the system protects BOOT_COMPLETED from other senders to an exported receiver.
- That `share_plus` and `url_launcher` build SEND and VIEW intents internally (plugin Kotlin not read).
- `onNewIntent` semantics with `singleTop` (launch-mode page not opened).
- The unregistered receiver in lnastaqim's MainActivity (static reading).
- Everything about the Apple side beyond the DocC abstracts: nothing was run on a simulator.

## 5. Cleanup

- Only `_study/native-academy/` and the session scratchpad were written (no `/tmp`). No Gradle or Flutter command ran in the repo.
- The attached phone was not touched: `adb devices` only listed it; no install, no display change. No emulator was started.
- `gradle --stop` with the scratch `GRADLE_USER_HOME`; `ps` shows no process with `c5-guh`.
- Repo state at the end: HEAD moved to the owner's newer commit (4eceb33) and `git status --porcelain` was empty: the owner committed their khatma work during the lab. Nothing in the repo was written by this lesson.
- Scratch folders in the scratchpad: c7lab, c7logs, c7model, c7swift, c7docs.
