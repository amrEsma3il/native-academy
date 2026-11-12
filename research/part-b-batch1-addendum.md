# Part B batch 1 addendum (2026-11-12): concepts and repo-snapshot cards for B3 to B6

Repo read at HEAD `534695a` (branch features/batch-1; the owner had renamed the app on 2026-11-08, commit 06f5483 "the Kotlin package, native channels and local keys become nastaqim").

## Concepts added (state.yaml, verified_on 2026-11-12)

Pages opened with curl (HTML) or as DocC JSON (Swift book, cited by the human URL):

| Concept | Lesson | Sources opened | What each source confirmed |
|---|---|---|---|
| null-safety | languages/kotlin-null-safety | https://dart.dev/null-safety ; https://dart.dev/null-safety/understanding-null-safety ; https://kotlinlang.org/docs/null-safety.html ; https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/ | Dart: "enforces sound null safety", types non-nullable by default; Kotlin: nullable vs non-nullable types, `?.`, Elvis `?:`, `!!` (with the NPE explanation), `let`; Swift: "Optionals say either there is a value ... or there isn't a value at all", optional binding, `??`, implicitly unwrapped optionals |
| value-class | languages/kotlin-classes-data-objects | https://dart.dev/language/records ; https://pub.dev/packages/equatable (opened in batch 1, same text) ; https://kotlinlang.org/docs/data-classes.html ; https://docs.swift.org/swift-book/documentation/the-swift-programming-language/classesandstructures/ | Dart records: "anonymous, immutable, aggregate", "automatically define hashCode and == based on the structure of their fields", language version 3.0 (the only `since`); Kotlin data class generates `equals()`/`hashCode()`, `toString()`, `componentN()`, `copy()` and needs a primary constructor with at least one val/var parameter; Swift: "value type ... copied when assigned", memberwise initializer |
| singleton | languages/kotlin-classes-data-objects | https://dart.dev/language/constructors ; https://dart.dev/language/variables ; https://kotlinlang.org/docs/object-declarations.html ; https://docs.swift.org/swift-book/documentation/the-swift-programming-language/properties/ | Dart factory constructor "doesn't always create a new instance" and may return "an existing instance from a cache"; "Top-level and class variables are lazily initialized"; Kotlin object declaration "is thread-safe and done on first access"; Swift "Stored type properties are lazily initialized on their first access ... guaranteed to be initialized only once, even when accessed by multiple threads" |

Not from a docs page (so `verify: [notes]` on `singleton`): the sentence that Swift 6 language mode rejected a `static let shared` of a class with mutable state. It is the B4 lab observation (swiftc 6.2.4). The `value-class` row overlaps `immutable-state-model` on purpose: that row is about replacing state objects, this one about equality by content; both point at B4. All three rows use area `state` because the compare page has no "language" area.

## Repo-snapshot keys added (repo-snapshot.yaml, read at HEAD 534695a)

| Key | Measured with |
|---|---|
| nullable_usage | `grep -n ": [A-Za-z.<>]*?" MainActivity.kt` (2 nullable properties), `grep -n "?\.\|!!\|?:" MainActivity.kt` (safe call at 27, 52, 92; one `!!` at 81), `grep -c "late " prayers_time_model.dart` (6), `grep -n "?" prayers_time_model.dart` (4 nullable fields), `grep -n "guard let\|if let" ios/Runner/AppDelegate.swift` (1) |
| value_class_usage | read `theme_cubit.dart` lines 44-61; `grep -rln "extends Equatable" lib \| wc -l` = 31; `grep -n "freezed\|equatable" pubspec.yaml` (equatable and freezed_annotation are dependencies; no freezed generator in dev_dependencies); `grep -rln "package:freezed" lib` = only lib/core/errors/network_exceptions.dart, plus committed network_exceptions.freezed.dart |
| singleton_usage | `grep -n "_instance\|factory DioClient\|static" lib/core/network/dio_client.dart` (lines 54, 56, 58); `grep -rn "static let shared" ios --include="*.swift"` = AdhanPlayer.swift:8 and AdhanNotificationCenterDelegate.swift:12; `grep -rn "companion object\|object [A-Z]" android/app/src/main/kotlin` = none (MainActivity.kt is the only Kotlin file) |
| state_modelling | `grep -rn "class Hadith(State\|Initial\|Loading\|Loaded\|Error\|DownloadProgress)" lib`; `grep -rn "is Hadith" lib`; `grep -rn "sealed class [A-Za-z]" lib` = 11 declarations in 11 files, all named *Effect; `grep -rl "^enum " lib ... \| xargs grep -h "^enum " \| wc -l` = 64 (batch 1 said 58, so it drifted); `switch (state.effect)` at radio_screen.dart:26, `case null` at :29 |
| interface_ports | `ls lib/core/ports/*.dart \| wc -l` = 14 (batch 1: 11); `grep -rn "abstract interface class" lib \| wc -l` = 26 in 24 files (batch 1: 20); TafseerCubit `implements TafseerAyahPort` at tafseer_cubit.dart:12; the only `mixin` in lib/ is in network_exceptions.freezed.dart; `T pick<T extends Enum>` at calendar_entry.dart:106 |

Existing keys reused instead of new ones: `dart_sdk_constraint` (re-checked: `sdk: ^3.7.2`, `flutter: ">=3.44.0"`) in B3, `ios_swift_version` (re-checked: `SWIFT_VERSION = 5.0` in 12 build configurations) in B4.

## Lesson edits (en and ar, same structure)

- B3 `kotlin-null-safety`: `concepts: [null-safety]` (was empty); `<ConceptTable ids={['null-safety']} />` under "Dart vs Kotlin vs Swift"; `<RepoSnapshot keys={['nullable_usage', 'dart_sdk_constraint']} />` after the "What does lnastaqim do?" paragraph; the file path `com/example/lnastaqim/MainActivity.kt` became `com/islamic/nastaqim/MainActivity.kt` (excerpt title, Hint grep), because the owner renamed the package. The excerpts themselves still match the current code.
- B4 `kotlin-classes-data-objects`: `concepts: [immutable-state-model, value-class, singleton]`, ConceptTable with the same three, RepoSnapshot keys `value_class_usage`, `singleton_usage`, `ios_swift_version`.
- B5 `kotlin-enums-sealed`: RepoSnapshot `state_modelling` before "Run it yourself" (import added); prose no longer hard-codes "11 files" and "58 enums" (the card holds the counts) and no longer says "checked on 2026-11-07".
- B6 `kotlin-generics-interfaces`: RepoSnapshot `interface_ports` (import added); prose no longer hard-codes "11 files" and "20 declarations", and now says the one `mixin` sits in a generated file.

## Out-of-scope staleness found and fixed minimally (needed for the `data` check to pass)

The 2026-11-08 rename (com.example.lnastaqim to com.islamic.nastaqim, `lib/main_lnastaqim_dev.dart` to `lib/main_nastaqim_dev.dart`) broke four concept `repo:` paths (app-language, deep-links, app-entry-point, flutter-engine-layers) and the snapshot's `main_activity` source and `namespace` value. Only those paths/values were corrected (namespace now `com.islamic.nastaqim`, confirmed in android/app/build.gradle.kts).

## Still stale, not touched (outside the files this task may edit)

- Lessons B1 (`history-kotlin-and-swift`) line 193 and B2 (`kotlin-first-steps`) lines 322 and 351, in en and ar, still cite `android/app/src/main/kotlin/com/example/lnastaqim/MainActivity.kt` in prose.
- `app-startup-first-frame` (A5, en and ar, line 324 and nearby) still names the channels `qr.lnastaqim/channel`; the code now says `qr.nastaqim/channel` and `qr.nastaqim/events`.
- Snapshot keys whose source paths no longer resolve, or never did as written: `cleanup_in_close` (bare file name `prayers_times_cubit.dart`) and `localization_setup` (a glob).
- Many other facts recorded on 2026-11-03 to 2026-11-07 may have drifted (for example any count under `lib/`); a re-scan is advisable.
