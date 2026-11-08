# Part B batch 1, lessons B1 and B2: sources and runs (verified_on 2026-11-07)

Lab files: scratchpad `b1b2/lab/` (hello.*, first_steps.dart, FirstSteps.kt, first_steps.swift, errors.*, numbers.*, Warmup.kt, Challenge.kt, challenge.dart, Lines.kt).
Tools: Dart 3.12.2, kotlinc 2.3.20 on JRE 21 (`~/tools/kotlinc/bin/kotlinc`), Swift 6.2.4 (`swiftc`, compiled with `-swift-version 5` and `-swift-version 6`).

## B1 history-kotlin-and-swift: claims and sources

| Claim | Status | Source opened |
|---|---|---|
| "In July 2011, JetBrains unveiled Project Kotlin, a modern, all-purpose programming language" | confirmed (quote) | https://kotlinlang.org/lp/10yearsofkotlin/past/ |
| Kotlin 1.0 released February 15, 2016; "a pragmatic programming language for the JVM and Android ... interoperability, safety, clarity, and tooling support"; "seamless support for mixed Java+Kotlin projects"; any Java library usable in Kotlin "and vice versa" | confirmed (quotes) | https://blog.jetbrains.com/kotlin/2016/02/kotlin-1-0-released-pragmatic-language-for-jvm-and-android/ and the history page |
| 17 May 2017: Android team "officially adding support for the Kotlin programming language" | confirmed | https://android-developers.googleblog.com/2017/05/android-announces-support-for-kotlin.html |
| 7 May 2019: "Android development will become increasingly Kotlin-first"; "If you're starting a new project, you should write it in Kotlin" | confirmed | https://android-developers.googleblog.com/2019/05/google-io-2019-empowering-developers-to-build-experiences-on-Android-Play.html |
| June 2, 2014: iOS 8 SDK press release introduces "Swift, a powerful new programming language", "Designed for Cocoa and Cocoa Touch", "eliminating entire categories of common programming errors", "coexists with Objective-C code" | confirmed (quotes) | https://www.apple.com/newsroom/2014/06/02Apple-Releases-iOS-8-SDK-With-Over-4-000-New-APIs/ |
| Swift was shown at WWDC 2014 | NOT confirmed: the press release does not mention WWDC; swift.org/about and developer.apple.com/swift did not state it. Not claimed; verify callout in both languages | pages opened, no match |
| Swift "replaced" Objective-C / Objective-C deprecated | NOT confirmed by any opened page. Not claimed; verify callout | n/a |
| Open source project launched December 3, 2015 | confirmed | https://www.swift.org/blog/welcome/ |
| Swift 5 released March 25, 2019; "thanks to ABI stability, the Swift runtime is now included in current and future versions of Apple's platform operating systems"; "ABI is now declared stable for Swift 5 on Apple platforms" | confirmed (quotes) | https://www.swift.org/blog/swift-5-released/ |
| Swift 6 announced September 17, 2024; opt-in language mode diagnoses data races as compiler errors; previously warnings via `-strict-concurrency=complete` in Swift 5.10 | confirmed | https://www.swift.org/blog/announcing-swift-6/ |
| Swift book: variables always initialized before use; optionals make missing values handled explicitly | confirmed (paraphrase; the inline `nil` is stripped in the DocC JSON) | https://docs.swift.org/swift-book/documentation/the-swift-programming-language/aboutswift/ |
| Kotlin command-line compiler: download zip from GitHub Releases, unzip, optionally add `kotlinc/bin` to path; `kotlinc hello.kt -include-runtime -d hello.jar` | confirmed | https://kotlinlang.org/docs/command-line.html |
| Android 1.0 SDK 2008, apps in Java on a virtual machine | from `src/data/timeline.yaml` (android-1, source the Android Developers Blog 2008 post, verified 2026-11-03); not re-opened today | timeline.yaml |
| iPhone apps were written in Objective-C | covered by lesson A1, not re-verified here | A1 |

## B2 kotlin-first-steps: claims and sources

| Claim | Status | Source opened |
|---|---|---|
| `val` assigned once, read-only, cannot be reassigned; `var` can change; function expression body with inferred return type; string templates; `fun main()` | confirmed | https://kotlinlang.org/docs/basic-syntax.html |
| Default parameter values ("You can make a function parameter optional by specifying a default value"); named arguments "in any order" | confirmed | https://kotlinlang.org/docs/functions.html |
| `if` as expression, serves the same purpose as the ternary operator, `else` required; `when` as expression must cover all cases or the compiler "throws an error" | confirmed | https://kotlinlang.org/docs/control-flow.html |
| `..` includes both ends, `..<` excludes the end, `downTo`, `step` | confirmed | https://kotlinlang.org/docs/ranges.html |
| Template syntax `$name` | confirmed | https://kotlinlang.org/docs/strings.html |
| `const val`: top-level or in object/companion, only String/primitive; `lateinit` on `var` properties and locals | confirmed | https://kotlinlang.org/docs/properties.html |
| `Int` is 32 bits (-2,147,483,648 to 2,147,483,647), `Long` 64 | confirmed | https://kotlinlang.org/docs/numbers.html |
| "there is no need for the new keyword" | confirmed (quote) | https://kotlinlang.org/docs/classes.html |
| Semicolons optional, "line breaks are significant" | confirmed (quote) | https://kotlinlang.org/docs/coding-conventions.html |
| Dart: `final` set once, `const` compile-time constant, `late` uses | confirmed | https://dart.dev/language/variables |
| Dart: named parameters in braces, optional unless `required`, default must be a compile-time constant | confirmed | https://dart.dev/language/functions |
| Dart: switch expressions | confirmed (exists) | https://dart.dev/language/branches |
| Dart `int` is 64-bit on native platforms | confirmed | https://dart.dev/language/built-in-types |
| The Swift version that added `if` expressions | UNVERIFIED (compiled in 6.2.4 both modes; verify badge in lesson) | n/a |
| `_` in a Swift parameter drops the call label | observed in the lab (call `describe(114)` compiled); not looked up | n/a |
| Repo: MainActivity.kt lines 14-19, 25 (class, two `private val`, two `private var`, `MethodChannel(...)` without `new`) | checked read-only | android/app/src/main/kotlin/com/example/lnastaqim/MainActivity.kt |
| Repo: lnastaqim `lib/` never uses `new` as a keyword (`git grep -n "\bnew [A-Z]" -- 'lib/*.dart'` finds 5 lines, all comments) | checked read-only | lib/features/quran/... |

## Snippets compiled and run

| File | Command | Result |
|---|---|---|
| hello.dart | `dart run hello.dart` | exit 0: `Hello, Native Academy!` / `Length: 14` |
| hello.kt | `kotlinc hello.kt -include-runtime -d hello.jar` then `java -jar hello.jar` (earlier also `-d out` + `java -cp out:kotlin-stdlib.jar HelloKt`) | exit 0, same two lines |
| hello.swift | `swiftc -swift-version 5 hello.swift -o hello_s5` and `-swift-version 6 ... -o hello_s6`, then run both | both exit 0, no warnings, same two lines |
| first_steps.dart | `dart run first_steps.dart` | exit 0, 14 lines ending `[0, 1, 4, 9, 16]` |
| FirstSteps.kt | `kotlinc FirstSteps.kt -include-runtime -d fs.jar`, `java -jar fs.jar` | exit 0, same 14 lines then `down=10`, `down=6`, `down=2` |
| first_steps.swift | both language modes, run | both exit 0; `Quran: 15`, `114 surahs`, `1 surah`, `3 SURAHS`, `size=big`, `i=1..3` |
| errors.kt | `kotlinc errors.kt -d out_err` | exit 1: `errors.kt:3:5: error: 'val' cannot be reassigned.` and `errors.kt:5:7: error: assignment type mismatch: actual type is 'String', but 'Int' was expected.` |
| errors.dart | `dart run errors.dart` | exit 254: `Can't assign to the final variable 'a'.` and `A value of type 'String' can't be assigned to a variable of type 'int'.` |
| numbers.kt | kotlinc + java | `-2147483648`, `2147483648`, `3 3.5` |
| numbers.dart | `dart run numbers.dart` | `2147483648`, `3`, `3.5` |
| Warmup.kt | kotlinc + `java -jar` | `Quran 12 30 114 surahs 1 surah big` |
| Challenge.kt / challenge.dart | kotlinc + java; `dart run` | both: `Fajr: now`, `Dhuhr: in 45 min (soon)`, `Asr: in 2 h 10 min` |
| Lines.kt | kotlinc + java | `val total = 1` then `+ 2` on the next line prints `1` |

Not run: nothing in these two lessons is docs-only. The Swift tab of B2 is intentionally short (formal Swift starts at B12); its `if` expression is marked with a verify badge.

## Proposals for the parent

- check-all `content` requires `<Tabs syncKey="platform">` and `<ConceptTable>` in every lesson, so all four files fail it as written (Part B uses `syncKey="language"`; B2 has no concept row). Suggested: accept `syncKey="(platform|language)"` and make `<ConceptTable>` optional when the folder is `languages`, or add a concept row (area `build`) such as `variable-declarations` (Dart final/const/late, Kotlin val/const val/lateinit, Swift let/lazy) with sources from the pages above.
- curriculum.yaml: flip B1 and B2 to `done`; `milestones` M1 used in `feedsInto`.
