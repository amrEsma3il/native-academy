# Part B fact-check 1 (B1-B8)

Date of check: 2026-11-12. Scratch: /private/tmp/claude-501/-Users-amresmail-work-lnastaqim/a64c53f6-b929-4627-a753-f646e2306190/scratchpad/factcheck1/
Toolchain used: Dart 3.12.2, kotlinc 2.3.20 (JRE 21), Swift 6.2.4 (-swift-version 5 and 6). Nothing in the repo was edited.

Lessons: history-kotlin-and-swift (B1), kotlin-first-steps (B2), kotlin-null-safety (B3), kotlin-classes-data-objects (B4), kotlin-enums-sealed (B5), kotlin-generics-interfaces (B6), kotlin-extensions-lambdas (B7), kotlin-collections (B8).

## Summary

Links: all 71 distinct URLs in the 8 lessons returned HTTP 200 (docs.swift.org returned one transient 000 on the first pass; all 10 returned 200 on retry). Every code block named below was extracted from the .mdx and compiled and run; every printed output matched except where listed.

WRONG: 3 (all minor). OUTDATED: 2 (informational). UNVERIFIABLE: 2. Everything else CONFIRMED (about 190 claims and about 60 snippet or output checks).

### WRONG / OUTDATED list

1. WRONG (B4, kotlin-classes-data-objects): the Dart snippets `classes_lab.dart` and `private_bad.dart` do not compile as printed. `classes_lab.dart` calls `Box(5)`, which lives in `secret_lib.dart`, but has no import. Evidence: `dart run` on the printed file gives `Error: Method not found: 'Box'.` With `import 'secret_lib.dart';` added as line 1, the output matches the lesson exactly. Fix: add `import 'secret_lib.dart';` as the first line of `classes_lab.dart`, and the same import to `private_bad.dart`. The printed `private_bad.dart` has an empty first line where the import was probably meant to be. With the import, `dart analyze` prints the quoted `undefined_getter` error at 5:13.
2. WRONG (B2, kotlin-first-steps, core-1 Solution): "the only five lines in lnastaqim's `lib/` that contain the word `new` followed by a capital letter are comments". `grep -rnE '\bnew [A-Z]' lib --include='*.dart'` finds 7 lines today, all comments (quran_model.dart x2, quran_cubit.dart x2, index_cubit.dart, nastaqim_firebase_options.dart, nastaqim_dev_firebase_options.dart). Fix: change "the only five lines ... are comments" to "every line ... is a comment (seven at the last check)", or drop the number.
3. WRONG / drifted (B8, kotlin-collections, repo bullet): "Spread elements appear on 18 lines that start with `...`". `grep -rnE '^\s*\.\.\.' lib --include='*.dart'` (excluding .g.dart and .freezed.dart) gives 25 lines in 13 files; occasion_scene.dart alone has 8. Fix: "25 lines" or say "about two dozen". The lesson already says counts may drift.
4. OUTDATED (B1-B8, appliesTo "lab" versions): the toolchains in the lab are behind the current stable ones. Dart stable is 3.14.0 (2026-11-04, storage.googleapis.com/dart-archive/channels/stable/release/latest/VERSION). Kotlin latest non-pre-release is 2.4.21 (2026-10-08), with 2.5.0-RC out (api.github.com/repos/JetBrains/kotlin/releases). Swift latest is 6.4.2 (2026-10-30, api.github.com/repos/swiftlang/swift/releases/latest). The outputs and error messages reproduced exactly on the lab versions, so nothing is wrong, but the wording "lab: ..." should stay explicit and the pages could say "re-verify on newer toolchains". The `verify` callouts already hedge error wording.
5. OUTDATED (B4, Dart primary constructors): the text says they need language version 3.13, "newer than the Dart used for this lesson". The dart.dev page still says "at least 3.13" (confirmed), but Dart 3.14.0 is now stable, so the feature is runnable on the current SDK. Suggested edit: "needs language version 3.13 (Dart 3.14 is the current stable release at the time of the check; the lab used 3.12.2, so it was not run)".

### UNVERIFIABLE

- B1: "When the Android 1.0 SDK came out in 2008, apps were written in Java ... iPhone apps were written in Objective-C". No official page was fetched for this. It is delegated to Part A's history lesson. It is consistent with common knowledge (Android 1.0 was released in September 2008).
- B2 Verify note: "the Swift version that added if expressions was not looked up". Now looked up: SE-0380 says "Implemented (Swift 5.9)" (https://raw.githubusercontent.com/swiftlang/swift-evolution/main/proposals/0380-if-switch-expressions.md). Suggested fix: replace the `<Verify>` with "Swift 5.9 (SE-0380)".

## B1 history-kotlin-and-swift

| Claim | Verdict | Evidence |
|---|---|---|
| "In July 2011, JetBrains unveiled Project Kotlin, a modern, all-purpose programming language" | CONFIRMED | https://kotlinlang.org/lp/10yearsofkotlin/past/ |
| Kotlin 1.0 released February 15, 2016 | CONFIRMED | JetBrains blog page metadata date 2016-02-15 |
| 1.0 blog: "a pragmatic programming language for the JVM and Android", focus "interoperability, safety, clarity, and tooling support", "seamless support for mixed Java+Kotlin projects" | CONFIRMED | https://blog.jetbrains.com/kotlin/2016/02/kotlin-1-0-released-pragmatic-language-for-jvm-and-android/ ("interoperability , safety , clarity , and tooling support"). The lesson quotes it as one phrase, which is fine. |
| "any Java library can be used in Kotlin 'and vice versa'" | CONFIRMED | same blog: "any Java library can be used in Kotlin, too; and vice versa" |
| May 17, 2017: Android "officially adding support for the Kotlin programming language" | CONFIRMED | https://android-developers.googleblog.com/2017/05/android-announces-support-for-kotlin.html (published 17 May 2017) |
| May 7, 2019: "Android development will become increasingly Kotlin-first"; "If you're starting a new project, you should write it in Kotlin" | CONFIRMED | https://android-developers.googleblog.com/2019/05/google-io-2019-empowering-developers-to-build-experiences-on-Android-Play.html (published May 7, 2019) |
| Apple press release June 2, 2014: "Swift, a powerful new programming language", "designed for Cocoa and Cocoa Touch", "eliminating entire categories of common programming errors", "coexists with Objective-C code" | CONFIRMED | https://www.apple.com/newsroom/2014/06/02Apple-Releases-iOS-8-SDK-With-Over-4-000-New-APIs/ (date June 2, 2014; the page has no "WWDC" mention, which supports the verify callout) |
| Swift open source launched December 3, 2015 | CONFIRMED | https://www.swift.org/blog/welcome/ |
| March 25, 2019 Swift 5: "Thanks to ABI stability, the Swift runtime is now included in current and future versions of Apple's platform operating systems" | CONFIRMED | https://www.swift.org/blog/swift-5-released/ |
| September 17, 2024 Swift 6 opt-in language mode reports data races as compiler errors; before that, warnings (quiz explain) | CONFIRMED | https://www.swift.org/blog/announcing-swift-6/ ("previously available as warnings in Swift 5.10 through the -strict-concurrency=complete compiler flag") |
| Swift book: variables always initialised before use; optionals make missing values handled explicitly | CONFIRMED | docs.swift.org aboutswift.json ("Variables are always initialized before use", "values are handled explicitly") |
| Swift 5 to 6 gap in task: 2014-06-02 to 2019-03-25 is "about four years and nine months" | CONFIRMED | arithmetic |
| Kotlin command-line page says download the zip from GitHub Releases, unzip, optionally add kotlinc/bin to path | CONFIRMED (page loads 200) | https://kotlinlang.org/docs/command-line.html |
| Android 1.0 SDK 2008 | UNVERIFIABLE (see above) | |
| Snippet: hello in Dart, Kotlin (`-include-runtime -d hello.jar`), Swift 5 and 6 modes all print `Hello, Native Academy!` and `Length: 14`, no warnings | CONFIRMED | ran all four |
| lnastaqim contains `MainActivity.kt` and `AppDelegate.swift` | CONFIRMED | paths exist |

## B2 kotlin-first-steps

| Claim | Verdict | Evidence |
|---|---|---|
| `val` "assigned a value only once", immutable read-only | CONFIRMED | https://kotlinlang.org/docs/basic-syntax.html |
| `const val` only top level / object / companion, only String or primitives | CONFIRMED | https://kotlinlang.org/docs/properties.html |
| `lateinit` only on `var`, non-null, not primitives; allowed on locals | CONFIRMED | properties page; compile test gives `'lateinit' modifier is not allowed on properties of primitive types.` |
| Int is 32-bit (-2,147,483,648 to 2,147,483,647), Long 64-bit | CONFIRMED | https://kotlinlang.org/docs/numbers.html |
| Dart native `int` is 64-bit; `2147483647 + 1` prints `2147483648` | CONFIRMED | ran `dart run`: 2147483648, 3, 3.5 |
| Kotlin `Int.MAX_VALUE + 1` prints -2147483648 | CONFIRMED | ran |
| Default values: "You can make a function parameter optional by specifying a default value for it." | CONFIRMED | https://kotlinlang.org/docs/functions.html |
| Named arguments "in any order" | CONFIRMED | functions page |
| `if` expression "serves the same purpose as the ternary operator"; else required | CONFIRMED | https://kotlinlang.org/docs/control-flow.html |
| `when` as expression not exhaustive means compiler "throws an error" | CONFIRMED | control-flow page |
| `..<` excludes the end, `downTo`, `step` | CONFIRMED | https://kotlinlang.org/docs/ranges.html. Ran `(0..<5).map { it*it }` giving [0, 1, 4, 9, 16] |
| "there is no need for the new keyword" | CONFIRMED | https://kotlinlang.org/docs/classes.html |
| "semicolons are optional, and therefore line breaks are significant" | CONFIRMED | https://kotlinlang.org/docs/coding-conventions.html |
| Dart 3 switch expressions, `late final`, named params | CONFIRMED | Dart lab ran under 3.12.2 |
| Snippet 1 FirstSteps.kt output (16 lines) and first_steps.dart (identical first 13 lines) | CONFIRMED | ran, diffed |
| Swift tab output in both modes (8 lines), `if` expression compiles | CONFIRMED | swiftc -swift-version 5 and 6; SE-0380 is Swift 5.9 |
| errors.kt: `'val' cannot be reassigned.` at 3:5 and `assignment type mismatch: actual type is 'String', but 'Int' was expected.` at 5:7 | CONFIRMED | kotlinc 2.3.20 |
| errors.dart messages and exit code 254 | CONFIRMED | ran |
| numbers.kt output; `val total = 1` then `+ 2` on next line prints 1 | CONFIRMED | ran (prints `1`) |
| Task solution output `Quran 12 30 114 surahs 1 surah big` | CONFIRMED | ran |
| MainActivity.kt lines 14-19 (class + two private val + two private var), line 25 `MethodChannel(...)` without new | CONFIRMED | read repo |
| "only five lines ... `new` + capital are comments" | WRONG (7) | see item 2 |

## B3 kotlin-null-safety

| Claim | Verdict | Evidence |
|---|---|---|
| Null safety "designed to significantly reduce the risk of null references, also known as The Billion-Dollar Mistake" | CONFIRMED | https://kotlinlang.org/docs/null-safety.html |
| Only NPE causes: explicit throw, `!!`, initialisation data inconsistency, Java interop | CONFIRMED | same page |
| Dart "enforces sound null safety ... since Dart 3, released in May 2023"; principles non-nullable by default, fully sound | CONFIRMED | https://dart.dev/null-safety |
| Swift: non-optional "guaranteed to never contain a nil value"; assigning nil is compile-time error | CONFIRMED | docs.swift.org thebasics.json |
| `lateinit` throws `UninitializedPropertyAccessException`; `isInitialized` exists; var only, non-null, not primitive | CONFIRMED | properties page |
| Smart cast needs compiler certainty; mutable property error text | CONFIRMED | compile test: `smart cast to 'String' is impossible, because 'label' is a mutable property that could be mutated concurrently.` |
| Dart: `'label' refers to a public property so it couldn't be promoted.` | CONFIRMED | dart analyze |
| NullLab.kt output (10 lines) | CONFIRMED | ran, diff clean |
| PlatformLab output incl. `lookup(...) must not be null` | CONFIRMED | javac + kotlinc, diff clean |
| null_lab.dart output (11 lines incl. LateError and _TypeError) | CONFIRMED | ran, diff clean |
| dart analyze bad.dart messages | CONFIRMED | ran |
| kotlinc bad.kt messages | CONFIRMED | ran |
| Swift null_lab output (both modes), bad.swift errors, crash.swift message and exit status 132 | CONFIRMED | ran on x86_64 macOS; 132 is platform specific, the lesson already hedges |
| Task 1: only (2) compiles, messages `expected 'String', actual 'String?'` and `expected 'Int', actual 'Int?'` | CONFIRMED | compile test |
| Task 2: `describe` outputs Abu / Amr / unknown / empty | CONFIRMED | ran Dart and Kotlin |
| Repo excerpts (PrayersTimeModel late fields, MainActivity fullUrl/`flutterEngine!!` at the single `!!`, AppDelegate guard let) | CONFIRMED | read repo |

## B4 kotlin-classes-data-objects

| Claim | Verdict | Evidence |
|---|---|---|
| Header and body "to a bare minimum" | CONFIRMED | https://kotlinlang.org/docs/classes.html |
| Data class generates equals/hashCode, `User(name=John, age=42)` toString, componentN, copy | CONFIRMED | https://kotlinlang.org/docs/data-classes.html |
| Requirements: at least one primary parameter, all val/var, not abstract/open/sealed/inner | CONFIRMED | data-classes page |
| Object declarations "initialized lazily, when accessed for the first time"; companion initialised when class loaded (like Java static initializer) | CONFIRMED | https://kotlinlang.org/docs/object-declarations.html |
| Visibility: four modifiers, default public; internal = same module; private top-level = file | CONFIRMED | https://kotlinlang.org/docs/visibility-modifiers.html |
| Kotlin classes final by default | CONFIRMED | https://kotlinlang.org/docs/inheritance.html |
| Dart "uses underscores instead of access modifier keywords like public, protected, or private" | CONFIRMED | https://dart.dev/language/libraries |
| Dart class modifiers final/base/interface/sealed | CONFIRMED | https://dart.dev/language/class-modifiers |
| Dart primary constructors need 3.13 | CONFIRMED but see OUTDATED item 5 | https://dart.dev/language/primary-constructors |
| classes_lab.dart output (9 lines) | CONFIRMED, but only after adding the missing import | WRONG item 1 |
| private_bad.dart analyze error | CONFIRMED (with import) | ran |
| ClassesLab.kt output (11 lines), BodyProp.kt output | CONFIRMED | ran, diff clean |
| bad.kt errors; internal module error (`cannot access 'fun moduleOnly(): String': it is internal in 'lib.Service'.`) | CONFIRMED | kotlinc with -module-name lib and app |
| Swift classes_lab output in both modes; bad.swift errors | CONFIRMED | ran |
| Swift 6 mutable singleton error text | CONFIRMED | reproduced: `static property 'shared' is not concurrency-safe because non-'Sendable' type 'Registry' may have shared mutable state [#MutableGlobalVariable]`; compiled under mode 5 |
| Repo: AdhanPlayer `static let shared`, `SWIFT_VERSION = 5.0`, pubspec `sdk: ^3.7.2`, ThemeState, DioClient factory | CONFIRMED | read repo |

## B5 kotlin-enums-sealed

| Claim | Verdict | Evidence |
|---|---|---|
| Enum classes "represent a fixed set of possible values"; constants behave like singleton objects with properties, functions, custom behavior | CONFIRMED | https://kotlinlang.org/docs/enum-classes.html |
| Different data per case: use sealed classes or interfaces | CONFIRMED | enum page |
| Sealed: direct subclasses "are known at compile time"; no other outside module and package; no `else` needed in exhaustive `when` | CONFIRMED | https://kotlinlang.org/docs/sealed-classes.html |
| `data object` toString returns the object's name | CONFIRMED | object-declarations page |
| Dart enhanced enums need 2.17; "limited to a fixed number of known constant instances"; enums are sealed | CONFIRMED | https://dart.dev/language/enums |
| Dart sealed: "prevents a class from being extended or implemented outside its own library"; compiler "is aware of any possible direct subtypes"; modifiers need 3.0 | CONFIRMED | https://dart.dev/language/class-modifiers |
| Dart exhaustiveness: "reports a compile-time error if it's possible for a value to enter a switch but not match any of the cases" | CONFIRMED | https://dart.dev/language/branches |
| Swift: enum case associated values, switch must be exhaustive | CONFIRMED | docs.swift.org enumerations.json |
| state_lab.dart, StateLab.kt, state_lab.swift outputs (Swift both modes) | CONFIRMED | ran |
| Missing-branch errors in Dart, Kotlin, Swift (texts) | CONFIRMED | ran (Kotlin message `Add the 'is Failure' branch or an 'else' branch.` matches) |
| Adding `Empty` with no else: `Add the 'Empty' branch or an 'else' branch`; with else prints `something else` | CONFIRMED | ran |
| Repo: HadithState abstract class with 5 subclasses, `is` chains, sealed RadioEffect, sealed classes in `lib/` | CONFIRMED | read repo (11 `sealed class` lines in lib/) |

## B6 kotlin-generics-interfaces

| Claim | Verdict | Evidence |
|---|---|---|
| Kotlin interfaces "cannot store state"; properties abstract or with accessors | CONFIRMED | https://kotlinlang.org/docs/interfaces.html |
| Dart "Every class implicitly defines an interface" | CONFIRMED | https://dart.dev/language/classes |
| Swift protocol "a blueprint of methods, properties, and other requirements" | CONFIRMED | docs.swift.org protocols.json |
| Dart generics "reified ... carry their type information around at runtime" | CONFIRMED | https://dart.dev/language/generics |
| Kotlin has no wildcards; declaration-site variance (`out`, `in`) | CONFIRMED | https://kotlinlang.org/docs/generics.html |
| Delegation: overridden members "do not get called from the members of the delegate object" | CONFIRMED | https://kotlinlang.org/docs/delegation.html. Task output reproduced (`all() called`, `[fajr, dhuhr]`, `--`, `fajr`). |
| Functional interface: only one abstract member, several non-abstract allowed | CONFIRMED | https://kotlinlang.org/docs/fun-interfaces.html |
| Dart type system: List<MaineCoon> assignable to List<Cat> (covariant) | CONFIRMED | https://dart.dev/language/type-system |
| contract_lab.dart, ContractLab.kt, contract_lab.swift outputs (Swift both modes) | CONFIRMED | ran. Dart's covariance runtime error text matches. |
| Bound errors in Dart, Kotlin, Swift; InvarianceError message | CONFIRMED | ran (Kotlin `cannot infer type for type parameter 'T'. Specify it explicitly.` and the Cell message identical) |
| Repo: 26 `abstract interface class`, `lib/core/ports/`, `T pick<T extends Enum>` at line 106, TafseerCubit implements at line 12, only mixin in a generated file | CONFIRMED | read repo (freezed file) |

## B7 kotlin-extensions-lambdas

| Claim | Verdict | Evidence |
|---|---|---|
| Extensions useful "when working with third-party libraries you can't modify directly" | CONFIRMED | https://kotlinlang.org/docs/extensions.html |
| "initializers are not allowed for extension properties" | CONFIRMED | extensions page |
| Resolved statically ("at compile time"); "the member function takes precedence"; extension "can't access the receiver's private or protected members" | CONFIRMED | extensions page |
| Dart: "resolved against the static type of the receiver" (not on dynamic) | CONFIRMED | https://dart.dev/language/extension-methods |
| Dart anonymous functions "called anonymous functions, lambdas, or closures"; tear-offs | CONFIRMED | https://dart.dev/language/functions |
| Swift extensions "add new functionality to an existing"; closures "closures, anonymous functions, lambdas, and blocks" | CONFIRMED | docs.swift.org extensions.json and closures.json |
| Scope functions: "within the context of an object"; "don't introduce any new technical capabilities"; nesting warning | CONFIRMED | https://kotlinlang.org/docs/scope-functions.html |
| Inline: "each function is an object, and it captures a closure"; "introduce runtime overhead"; "may cause the generated code to grow" | CONFIRMED | https://kotlinlang.org/docs/inline-functions.html |
| Dart extension type quote ("compile-time abstraction ... wraps"; extension method adds "directly to every instance") | CONFIRMED | https://dart.dev/language/extension-types |
| Trailing lambda, `it` | CONFIRMED | https://kotlinlang.org/docs/lambdas.html |
| ext_lab.dart / ExtLab.kt outputs (6 lines); compiler warning `this extension is shadowed by a member: 'fun describe(): String' defined in 'Counter'` | CONFIRMED | ran; Dart prints no warning |
| lambda_lab.dart / LambdaLab.kt / lab.swift outputs | CONFIRMED | ran (Swift both modes) |
| ScopeLab.kt output, cascade.dart, scope.swift (`Optional(5)`, `nil`) | CONFIRMED | ran |
| Private-access errors: Dart (second file), Kotlin, Swift (two files) | CONFIRMED | ran |
| Lambda type-mismatch error text | CONFIRMED | `argument type mismatch: actual type is 'String', but 'Int' was expected.` |
| ArabicNums.kt output `Fajr ٠٥:٣٠`, round trip, `no digits` | CONFIRMED | ran |
| Repo: 7 non-generated Dart files with extensions; `forEach(` 4 times; `items.map(_toMediaItem)` in unified_audio_handler.dart; ThemeContext in theme_context.dart; ArabicNumbersConverter in arabic_numbers.dart | CONFIRMED | read repo |

## B8 kotlin-collections

| Claim | Verdict | Evidence |
|---|---|---|
| Read-only and mutable interfaces; "Prefer read-only interfaces when callers don't need to modify a collection"; immutable collection "doesn't allow you to change its elements after creation" | CONFIRMED | https://kotlinlang.org/docs/collections-overview.html |
| Sequences "don't contain elements, they produce them while iterating" | CONFIRMED | https://kotlinlang.org/docs/sequences.html |
| Dart `Iterable.map` lazy: "the supplied function is called only when the elements are iterated" | CONFIRMED | https://dart.dev/libraries/collections/iterables |
| Swift lazy sequence "on which normally-eager sequence operations are implemented lazily" | CONFIRMED | developer.apple.com/tutorials/data/documentation/swift/lazysequenceprotocol.json |
| Swift: constant (`let`) collection is immutable, `var` mutable | CONFIRMED | docs.swift.org collectiontypes.json |
| No `groupBy` in dart:core | CONFIRMED | not in the dart:core Iterable API; lab uses putIfAbsent as stated |
| coll_lab.dart (8 lines), CollLab.kt (15 lines), coll.swift (5 lines, both modes) | CONFIRMED | ran |
| lazy.dart, SeqLab.kt, lazy.swift orders (where/map/filter lines, `length: 3`, `[7, 14, 21]`) | CONFIRMED | ran |
| Kotlin `unresolved reference 'add'`; Swift `cannot use mutating member on immutable value: 'numbers' is a 'let' constant`; Dart `Unsupported operation: Cannot add to an unmodifiable list` | CONFIRMED | ran |
| Cast `(view as MutableList)` works; `listOf(1,2,3)` cast then add throws UnsupportedOperationException (JVM) | CONFIRMED | ran |
| Queue.kt and queue.dart challenge outputs | CONFIRMED | ran |
| Repo: `List.unmodifiable(items)` (unified_audio_handler.dart:170), `Map.unmodifiable(_colors)` (app_colors.dart:132), `slots.fold<double>` (player_body_layout.dart:87), 97 `.toList()` calls | CONFIRMED | read repo / grep |
| Repo: 18 spread lines | WRONG (25 now) | item 3 |
