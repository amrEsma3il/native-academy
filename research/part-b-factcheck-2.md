# Part B fact-check 2 (B9-B16), 2026-11-12

Read-only. Tooling: kotlinc 2.3.20 (JRE 21), coroutines 1.11.0, Dart 3.12.2, Swift 6.2.4 (-swift-version 5 and 6). Scratch: /private/tmp/claude-501/-Users-amresmail-work-lnastaqim/a64c53f6-b929-4627-a753-f646e2306190/scratchpad/factcheck2/

Method: every code block and every captured output of all 8 lessons was extracted and compiled/run; outputs diffed against the lesson (all byte-identical, except benign ordering/timing noted). Quotes checked against fetched official pages (Swift book DocC JSON, developer.apple.com DocC JSON, kotlinlang.org, dart.dev, api.dart.dev, swift-evolution raw). All 53 distinct Further-reading links return HTTP 200 (api.dart.dev/stable/... redirect to api.dart.dev/... first). Rows group related claims; counts are of rows.

## Totals

| Lesson | CONFIRMED | WRONG | OUTDATED | UNVERIFIABLE |
|---|---|---|---|---|
| B9 kotlin-errors | 22 | 0 | 0 | 0 |
| B10 kotlin-coroutines-basics | 24 | 1 | 0 | 0 |
| B11 kotlin-flow-basics | 15 | 2 | 0 | 0 |
| B12 swift-first-steps | 16 | 1 | 0 | 0 |
| B13 swift-optionals | 14 | 1 | 0 | 0 |
| B14 swift-value-vs-reference | 13 | 0 | 0 | 0 |
| B15 swift-enums-associated-values | 13 | 0 | 1 | 0 |
| B16 swift-protocols-generics | 15 | 0 | 1 | 0 |
| TOTAL | 132 | 5 | 2 | 0 |

## B9 kotlin-errors

| # | Claim | Verdict | Evidence / fix |
|---|---|---|---|
| 1 | Kotlin docs: "Kotlin treats all exceptions as unchecked by default" | CONFIRMED | kotlinlang.org/docs/exceptions.html (exact) |
| 2 | Dart docs: "all of Dart's exceptions are unchecked exceptions", methods don't declare, no required catch | CONFIRMED | dart.dev/language/error-handling (exact) |
| 3 | Dart page shows `throw 'Out of llamas!'` | CONFIRMED | dart.dev/language/error-handling |
| 4 | Dart: assert ignored in production code | CONFIRMED | dart.dev/language/error-handling ("In production code, assertions are ignored") |
| 5 | Exception "is intended to be caught"; RangeError/StateError extend Error; FormatException is Exception | CONFIRMED | api.dart.dev Exception-class + Error-class; also lab output 2. |
| 6 | Kotlin Result since 1.3, "a discriminated union that encapsulates a successful outcome with a value of type T or a failure with an arbitrary Throwable exception" | CONFIRMED | kotlinlang.org/api/core/kotlin-stdlib/kotlin/-result/ (exact, "Since Kotlin 1.3") |
| 7 | Swift Result: "a value that represents either a success or a failure, including an associated value in each case" | CONFIRMED | developer.apple.com/tutorials/data/documentation/swift/result.json (exact) |
| 8 | Dart core libraries have no result type (dart:core, dart:async list none) | CONFIRMED | api.dart.dev/stable/dart-core/ and dart-async/ index pages contain no "Result" identifier |
| 9 | "a common approach" for try as expression (Kotlin) | CONFIRMED | kotlinlang.org/docs/exceptions.html |
| 10 | require -> IllegalArgumentException, check -> IllegalStateException, error -> IllegalStateException | CONFIRMED | exceptions.html precondition table + lab line 3 |
| 11 | runCatching catches "any Throwable exception that was thrown from the block" | CONFIRMED | kotlinlang.org/api/core/kotlin-stdlib/kotlin/run-catching.html |
| 12 | Kotlin cancellation docs say always rethrow cancellation exceptions | CONFIRMED | kotlinlang.org/docs/cancellation-and-timeouts.html ("Always rethrow cancellation exceptions!") |
| 13 | Swift: throwing call must be marked try; errors conform to Error | CONFIRMED | swift-book errorhandling.json (consistent); lab compiles |
| 14 | Dart lab output (all 6 sections, 17 lines) | CONFIRMED | `dart run` 3.12.2: byte-identical (diff empty). NOTE: the 'assert' map entry prints no line because `dart run` does not enable asserts without --enable-asserts; lesson does not mention it |
| 15 | Kotlin lab output (19 lines) incl. toString Success(735)/Failure(java.lang.IllegalArgumentException...) | CONFIRMED | kotlinc 2.3.20 + java 21: byte-identical |
| 16 | Swift lab output in Swift 5 and Swift 6 mode (incl. range("out of range: \'12:75\'")) | CONFIRMED | swiftc 6.2.4 -swift-version 5 and 6: byte-identical |
| 17 | Compile error `initializer type mismatch: expected 'Int', actual 'Result<Int>'` | CONFIRMED | kotlinc 2.3.20: same message (line:col differs only because scratch file differs) |
| 18 | Challenge9.kt compiles and prints the 3 lines shown | CONFIRMED | kotlinc+java: byte-identical |
| 19 | Core task: adding data object Empty gives "'when' expression must be exhaustive" naming Empty | CONFIRMED | kotlinc: "Add the 'Empty' branch or an 'else' branch." |
| 20 | Coroutines block 8 output (JobCancellationException, isActive=false) with kotlinx-coroutines 1.11.0 | CONFIRMED | re-run via CoroLab.kt: identical |
| 21 | Repo: Failure is `abstract class ... implements Exception`; SurahPlaybackFailure/RadioPlaybackFailure implement Exception; Left( 65, Right( 46, .fold( 28, 15 dartz files; 0 kotlinx.coroutines imports | CONFIRMED | grep on repo today: 65/46/28/15/0 |
| 22 | All 9 Further-reading links | CONFIRMED | HTTP 200 (the Dart API /stable/ URLs 301 to api.dart.dev/dart-core/...; final status 200) |

## B10 kotlin-coroutines-basics

| # | Claim | Verdict | Evidence / fix |
|---|---|---|---|
| 1 | Coroutine = "a suspendable computation that lets you write concurrent code in a clear, sequential style"; on JVM all concurrent code runs on OS-managed threads | CONFIRMED | kotlinlang.org/docs/coroutines-basics.html |
| 2 | Dart isolate "has its own isolated memory, and its own event loop" | CONFIRMED | dart.dev/language/concurrency (exact) |
| 3 | Apple Task: "A unit of asynchronous work"; iOS introducedAt 13.0 | CONFIRMED | developer.apple.com/tutorials/data/documentation/swift/task.json |
| 4 | kotlinx-coroutines-core-jvm 1.11.0 exists, is the latest release, SHA-1 3d57dc67...b79 | CONFIRMED | repo1.maven.org maven-metadata (latest/release 1.11.0) and .sha1; shasum of local jar identical |
| 5 | "You can only call a suspending function from another suspending function" | CONFIRMED | kotlinlang.org/docs/coroutines-basics.html (exact) |
| 6 | delay: "without blocking a thread" | CONFIRMED | kotlinx.coroutines delay.html (exact) |
| 7 | runBlocking: "blocking the current thread until its completion" | CONFIRMED | run-blocking.html (exact) |
| 8 | Parent waits for children; if it "fails or gets canceled, all its child coroutines are recursively canceled too" | CONFIRMED | coroutines-basics.html (exact) |
| 9 | "coroutine cancellation is cooperative"; Thread.sleep not interrupted, use runInterruptible | CONFIRMED | kotlinlang.org/docs/cancellation-and-timeouts.html |
| 10 | Dispatchers.Default "backed by a shared pool of threads", max threads = CPU cores, at least two | CONFIRMED | -dispatchers/-default.html (exact) |
| 11 | Dispatchers.IO API page "shares threads with the Default dispatcher" (presented as a quote) | WRONG | Real text: "This dispatcher and its views share threads with the Default dispatcher". Fix: write `the API page says it and its views "share threads with the Default dispatcher"` |
| 12 | Builders: launch propagates exceptions automatically, async exposes them (paraphrase, not quoted) | CONFIRMED | kotlinlang.org/docs/exception-handling.html ("two flavors: propagating exceptions automatically (launch) or exposing them to users (async and produce)") |
| 13 | Dispatchers.Main "may throw an IllegalStateException if no main dispatchers are present" | CONFIRMED | -dispatchers/-main.html (exact) |
| 14 | Android viewModelScope "automatically canceled if the ViewModel is cleared" | CONFIRMED | developer.android.com/topic/libraries/architecture/coroutines (exact) |
| 15 | Isolate.run needs Dart 2.19+ | CONFIRMED | api.dart.dev Isolate/run.html (@Since.new("2.19")) |
| 16 | Future API page lists no cancel method | CONFIRMED | api.dart.dev Future-class.html: no "cancel" |
| 17 | Future.wait default eagerError false waits for all | CONFIRMED | Future/wait.html (eagerError = false; "will complete once all the provided futures have completed") |
| 18 | Dart lab output (7 lines, timings 600/300) | CONFIRMED | dart run: byte-identical |
| 19 | Kotlin lab output (all 8 sections) | CONFIRMED | kotlinc+java with 1.11.0 jar: identical except benign ordering within section 4 (rude/polite interleave: "polite 1" before "rude 1" in my run) and timing; section 8 JobCancellationException/isActive=false reproduced |
| 20 | Swift output in Swift 5 and 6 mode | CONFIRMED | identical, timings 600/300 |
| 21 | Suspend compile error text | CONFIRMED | kotlinc: identical wording |
| 22 | Core10.kt output (3 cities ~300 ms) | CONFIRMED | reproduced |
| 23 | Challenge10.kt output (busy to step 4, polite stops after step 2) | CONFIRMED | reproduced (interleaving order may legitimately differ) |
| 24 | Repo: Future.wait in 7 places, 0 Isolate.run/spawn/compute, 3 files import dart:isolate, 0 kotlinx.coroutines files | CONFIRMED | grep today: 7/0/3/0 |
| 25 | All 13 Further-reading links | CONFIRMED | HTTP 200 |

## B11 kotlin-flow-basics

| # | Claim | Verdict | Evidence / fix |
|---|---|---|---|
| 1 | Cold flow: "like sequences" lazy; "doesn't run until a collector collects it"; "each new collector starts a new execution" | CONFIRMED | kotlinlang.org/docs/coroutines-flow.html ("Like sequences, cold flows are lazy. The code block of a cold flow builder doesn't run until a collector collects it. Each new collector starts a new execution of the flow.") |
| 2 | "StateFlow is a specialized SharedFlow that always holds the latest state value" | CONFIRMED | same page (exact) |
| 3 | Intermediate operator flow "doesn't start processing values until it's collected" | CONFIRMED | same page (exact) |
| 4 | flowOn is context-preserving: "only the coroutine context of the upstream flow while keeping the downstream flow in the caller's context" | CONFIRMED | same page (exact) |
| 5 | StateFlow "always has a value"; updates conflated; conflation via equals like distinctUntilChanged | CONFIRMED | kotlinx.coroutines StateFlow API page (exact) |
| 6 | SharedFlow keeps a replay cache; new subscribers get it first | CONFIRMED | SharedFlow API page |
| 7 | Dart single-subscription stream "can only be listened to once" | CONFIRMED | dart.dev/libraries/async/using-streams (exact) |
| 8 | Dart async* body starts when stream is listened to | CONFIRMED | dart.dev/libraries/async/creating-streams |
| 9 | flutter_bloc 9.1.1 sets `_state = _bloc.state` in initState; bloc 9.2.1 emit "does nothing if the state being emitted is equal to the current state" | CONFIRMED | ~/.pub-cache flutter_bloc-9.1.1/lib/src/bloc_builder.dart:153; bloc-9.2.1 bloc_base.dart:86 |
| 10 | Dart output (24 lines), Kotlin output, Swift output in both modes | CONFIRMED | dart run / kotlinc+java / swiftc 5 and 6: all byte-identical to the lesson |
| 11 | ThemeHolder Kotlin and Dart results ([system, dark, light] vs [dark, light]) | CONFIRMED | reproduced exactly |
| 12 | Kotlin collect compile error; Swift `'async' in a function that does not support concurrency` (both modes) | CONFIRMED | reproduced |
| 13 | `-parse-as-library` needed for @main file | CONFIRMED | flow_lab.swift compiled with it in both modes |
| 14 | ThemeCubit emits state.copyWith(preference: preference); radio_cubit.dart has two StreamSubscription fields and states.listen / errors.listen; 0 async* | CONFIRMED | repo grep (theme_cubit.dart:21; radio_cubit.dart:108,113) |
| 15 | Repo: "59 tracked files under lib/ declare extends Cubit" | WRONG | `git ls-files lib | xargs grep -l "extends Cubit" | wc -l` = 60. Fix: "60 tracked files" (or drop the number) |
| 16 | Repo: "uses StreamController in three files (unified_audio_handler.dart, location_service.dart, adhan_notification_taps.dart)" | WRONG | 9 files in lib/ construct a StreamController (also adhan_schedule_coordinator.dart, calendar_preferences_repository.dart, favourite_repository.dart, camera_pose_source.dart, motion_source.dart, radio_audio_player.dart). Fix: "nine files" and list them or say "for example in ..." |
| 17 | All 9 Further-reading links | CONFIRMED | HTTP 200 |

## B12 swift-first-steps

| # | Claim | Verdict | Evidence / fix |
|---|---|---|---|
| 1 | Quote "associate a name with a value of a particular type" | WRONG | Real (thebasics.json): "associate a name (such as maximumNumberOfLoginAttempts or welcomeMessage) with a value of a particular type". Fix: use an ellipsis: "associate a name ... with a value of a particular type" |
| 2 | Constant value "can't be changed once it's set" | CONFIRMED | thebasics.json (curly apostrophes) |
| 3 | "both an argument label and a parameter name"; label used at call, name inside; default label = parameter name | CONFIRMED | functions.json |
| 4 | "a simple C-style function with no parameter names to a complex Objective-C-style method with names and argument labels for each parameter" | CONFIRMED | functions.json (exact) |
| 5 | Underscore to omit label; defaults go at the beginning of parameter list | CONFIRMED | functions.json |
| 6 | SE-0380 status "Implemented (Swift 5.9)" | CONFIRMED | raw.githubusercontent.com/swiftlang/swift-evolution/main/proposals/0380-if-switch-expressions.md |
| 7 | Tuple "to return multiple values from a function as a single compound value" | CONFIRMED | thebasics.json (exact) |
| 8 | A program can contain at most one top-level entry point: top-level code file, main.swift, main attribute (plus NSApplicationMain/UIApplicationMain) | CONFIRMED | declarations.json (exact list); attributes.json repeats the sentence |
| 9 | switch must be exhaustive; Int needs default; stride(from:to:by:); ..< half-open | CONFIRMED | controlflow.json; swiftc `error: switch must be exhaustive` + `note: add a default clause` |
| 10 | Dart/Kotlin/Swift programs print the same 12 lines | CONFIRMED | dart run, kotlinc+java, swiftc -swift-version 5 and 6: all identical, no warnings |
| 11 | Reassign errors in Dart/Kotlin/Swift | CONFIRMED | reproduced (Dart message identical; lesson uses 'Giza' single quotes, trivial) |
| 12 | Four formatDuration calls: messages for calls 2,3,4 (missing argument label 'minutes:' / extra argument 'total' + missing argument for parameter 'minutes' / argument 'minutes' must precede argument 'short') | CONFIRMED | reproduced in swiftc 6.2.4 (columns differ only by file layout) |
| 13 | if-expression with side effect: `non-expression branch of 'if' expression may only end with a 'throw'` | CONFIRMED | reproduced |
| 14 | @main experiments: 'main' attribute cannot be used in a module that contains top-level code; -parse-as-library fixes it; adding print then gives "expressions are not allowed at the top level"; note "pass '-parse-as-library'..." | CONFIRMED | reproduced all four messages |
| 15 | Kotlin `'when' expression must be exhaustive. Add an 'else' branch.` | CONFIRMED | kotlinc 2.3.20 identical |
| 16 | AppDelegate: @main line 7, `static let adhanTopUpTask` line 11, labelled calls register(with:), registerAppChannels(with:), registerPeriodicTask(withIdentifier:frequency:), install(forwardingTo:), extends FlutterAppDelegate | CONFIRMED | ios/Runner/AppDelegate.swift |
| 17 | All 6 Further-reading links (incl. SE-0380 github blob) | CONFIRMED | HTTP 200 |

## B13 swift-optionals

| # | Claim | Verdict | Evidence / fix |
|---|---|---|---|
| 1 | Quote "there is a value, and it is x" | WRONG | Real (thebasics.json): "there is a value, which is x" (and "there isn't a value at all" is exact). Fix: "there is a value, which is x" |
| 2 | Optionals ensure code checks for missing value; non-optional guaranteed never missing | CONFIRMED | thebasics.json |
| 3 | Objective-C nil = "a pointer to a nonexistent object"; Swift nil is the absence of a value of a certain type; optionals of any type | CONFIRMED | thebasics.json |
| 4 | Optional is an enumeration with two cases none and some(Wrapped); Int? is another way of writing Optional<Int> | CONFIRMED | developer.apple.com/tutorials/data/documentation/swift/optional.json |
| 5 | nil-coalescing operator (??); force unwrapping nil triggers a runtime error | CONFIRMED | thebasics.json |
| 6 | guard always has an else clause | CONFIRMED | controlflow.json (exact) |
| 7 | IUO: use only when clear from program structure it always has a value (paraphrase) | CONFIRMED | thebasics.json ("Sometimes it's clear from a program's structure...", "Don't use an implicitly unwrapped optional when there's a possibility of a variable becoming nil") |
| 8 | Dart/Kotlin/Swift 9-line output (both Swift modes) | CONFIRMED | reproduced byte-identical |
| 9 | extra.swift output (8 lines) and payload.swift output (2 lines), both Swift modes | CONFIRMED | reproduced byte-identical |
| 10 | Compile errors Dart/Kotlin/Swift for Int? to Int | CONFIRMED | reproduced |
| 11 | Crash messages (Dart "Null check operator used on a null value", Kotlin NPE at Crash.kt:4, Swift "Fatal error: Unexpectedly found nil while unwrapping an Optional value") | CONFIRMED | reproduced |
| 12 | Gotcha messages: print(m + 1), s.count on String?, `let k: Int = nil` -> `'nil' cannot initialize specified type 'Int'`; interpolation warning text | CONFIRMED | reproduced (also with `if m != nil { let n: Int = m }` still an error) |
| 13 | Lesson's Verify note: version that added `if let m {}` shorthand not checked | CONFIRMED | Resolved: SE-0345, "Implemented (Swift 5.7)" (raw.githubusercontent.com/swiftlang/swift-evolution/main/proposals/0345-if-let-shorthand.md). Suggested edit: replace the Verify with "needs Swift 5.7 (SE-0345)" |
| 14 | Repo: ios/Runner has no force unwrap; one guard let in AppDelegate (actually the lesson says "the one guard let"); if let in AdhanNotificationCenterDelegate; guard let in AdhanPlayer; as?/?? in IosAdhanBridge; init?(userInfo:) at IosAdhanBridge.swift:81; try? ?? -1 in AdhanSoundLibrary | CONFIRMED | grep: all present; force-unwrap regex found no hits |
| 15 | All 4 Further-reading links | CONFIRMED | HTTP 200 |

## B14 swift-value-vs-reference

| # | Claim | Verdict | Evidence / fix |
|---|---|---|---|
| 1 | "a type whose value is copied when it's assigned to a variable or constant, or when it's passed to a function" | CONFIRMED | classesandstructures.json (exact) |
| 2 | Basic types (ints, floats, Booleans, strings, arrays, dictionaries) are value types implemented as structures; all structs and enums are value types | CONFIRMED | classesandstructures.json |
| 3 | Reference types "are not copied" on assignment/passing | CONFIRMED | classesandstructures.json (exact) |
| 4 | Guideline: prefer structures because "easier to reason about", classes when "appropriate or necessary"; most custom types are structs/enums | CONFIRMED | classesandstructures.json (exact) |
| 5 | Collections share storage and copy just before modification; "as if a copy took place immediately" | CONFIRMED | classesandstructures.json (exact; strings included) |
| 6 | Constant reference: it is the property of the underlying instance that changes | CONFIRMED | classesandstructures.json |
| 7 | Apple "Choosing Between Structures and Classes": structures by default; classes for Objective-C interoperability or to control identity | CONFIRMED | developer.apple.com/tutorials/data/documentation/swift/choosing-between-structures-and-classes.json |
| 8 | mutating lets a struct method change properties | CONFIRMED | methods.json |
| 9 | 7-line output in Dart/Kotlin/Swift (both modes); m.swift output "2 4 / 1" | CONFIRMED | reproduced byte-identical |
| 10 | Kotlin data class: a===b true, a===c false, a==c true | CONFIRMED | reproduced |
| 11 | Compile errors: Dart record setter, Kotlin val, Swift let struct, parameter is a let, `left side of mutating operator isn't mutable: 'self' is immutable`, `binary operator '==' cannot be applied to two 'Slot' operands`, `===` on struct error text | CONFIRMED | reproduced |
| 12 | Repo: AdhanPlayer, AdhanNotificationCenterDelegate, IosAdhanBridge are NSObject subclasses; AdhanNotificationPayload struct with five `let` properties; AdhanSoundLibrary is a case-less enum; AppDelegate is a class | CONFIRMED | ios/Runner/Adhan/*.swift |
| 13 | All 3 Further-reading links | CONFIRMED | HTTP 200 |

## B15 swift-enums-associated-values

| # | Claim | Verdict | Evidence / fix |
|---|---|---|---|
| 1 | Associated values "to be stored along with each different case value, much as unions or variants do in other languages"; "discriminated unions, tagged unions, or variants" | CONFIRMED | enumerations.json (exact) |
| 2 | Raw-value init takes rawValue and "returns either an enumeration case or nil" | CONFIRMED | enumerations.json (exact) |
| 3 | "Requiring exhaustiveness ensures that enumeration cases aren't accidentally omitted" | CONFIRMED | enumerations.json (exact) |
| 4 | indirect for recursive cases; CaseIterable gives allCases | CONFIRMED | enumerations.json |
| 5 | Optional is an enum with two cases | CONFIRMED | optional.json |
| 6 | Synthesized Equatable for enums whose associated values are Equatable; must declare conformance in the file containing the original declaration | CONFIRMED | protocols.json ("declare conformance to Equatable in the file that contains the original declaration") |
| 7 | Kotlin valueOf() throws IllegalArgumentException if no constant matches | CONFIRMED | kotlinlang.org/docs/enum-classes.html (exact) |
| 8 | player_lab Dart/Kotlin/Swift outputs; lookup.* outputs (3/ArgumentError/null, 3/IllegalArgumentException/null, 3/nil); extras.swift 7 lines | CONFIRMED | reproduced byte-identical (Swift 5 and 6) |
| 9 | Deleting .failed branch: `switch must be exhaustive` + `note: add missing case: '.failed(_)'`; adding buffering(progress:) gives `'.buffering(progress: let progress)'` | CONFIRMED | reproduced |
| 10 | Removing Equatable: `referencing operator function '==' on 'Equatable' requires that 'PlayerState' conform to 'Equatable'` | CONFIRMED | reproduced |
| 11 | Dart `Prayer.values.asNameMap()` returns the case / null | CONFIRMED | ran in Dart 3.12.2 |
| 12 | Repo: only enum in ios/Runner Swift is AdhanSoundLibrary (no cases); payload keeps prayer as String | CONFIRMED | grep |
| 13 | "These facts were read on 2026-11-12 at HEAD c98f438" | OUTDATED | Commit c98f438 exists but current HEAD is 274bf9a (5+ newer commits). Facts re-checked at the current HEAD still hold. Fix: "at commit c98f438" (not "HEAD") or update the hash |
| 14 | All 8 Further-reading links (kotlinlang sealed-classes/enum-classes, dart enums/class-modifiers, Apple Optional/CaseIterable, swift-book enumerations/protocols) | CONFIRMED | HTTP 200 |

## B16 swift-protocols-generics

| # | Claim | Verdict | Evidence / fix |
|---|---|---|---|
| 1 | Protocol "defines a blueprint of methods, properties, and other requirements" adoptable by class/struct/enum | CONFIRMED | protocols.json (exact) |
| 2 | Protocol extensions give default implementation; the type's own implementation wins | CONFIRMED | protocols.json (exact) |
| 3 | Associated type: "gives a placeholder name to a type that's used as part of the protocol"; actual type not specified until adopted | CONFIRMED | generics.json (Associated Types section). Note: it is in the Generics chapter, not Protocols; both are linked, so fine |
| 4 | Generics: "work with any type"; constraints "inherit from a specific class, or conform to a particular protocol"; generic where clauses | CONFIRMED | generics.json |
| 5 | Boxed protocol types "don't preserve type identity"; opaque types preserve it | CONFIRMED | opaquetypes.json (exact) |
| 6 | Dart interface class: outside libraries can implement but not extend; abstract interface class = pure interface | CONFIRMED | dart.dev/language/class-modifiers (exact) |
| 7 | Kotlin interfaces can hold abstract methods and bodies but "cannot store state" | CONFIRMED | kotlinlang.org/docs/interfaces.html (exact) |
| 8 | Dart generic types are reified (carry type info at run time) | CONFIRMED | dart.dev/language/generics (exact) |
| 9 | port_lab outputs (Dart, Kotlin, Swift both modes, 6 lines) and extras.swift (5 lines) | CONFIRMED | reproduced byte-identical |
| 10 | Compile errors: BrokenClock does not conform + note protocol requires function 'now()'; `global function 'larger' requires that 'Thing' conform to 'Comparable'` | CONFIRMED | reproduced |
| 11 | Dispatch gotcha: hello/bye output "hello (Polite)  | CONFIRMED |  hello (Polite)" / "bye (Polite) | bye (default)" (Swift 5 and 6)|reproduced exactly |
| 12 | Associated-type protocol as bare type: warning `use of protocol 'Repository' as a type must be written 'any Repository'; this will be an error in a future Swift language mode`; plain `Clock` no warning | CONFIRMED | reproduced in both modes (warning also carries tag [#ExistentialAny]) |
| 13 | Challenge: resolve(some)/Player(any) prints azan, azan_fajr; boxed any passes to some parameter | CONFIRMED | compiled and ran, Swift 6 mode |
| 14 | Repo: no protocol/extension declared in tracked Swift under ios/Runner; AdhanPlayer sets newPlayer.delegate = self; TafseerCubit implements TafseerAyahPort | CONFIRMED | grep |
| 15 | "These facts were read on 2026-11-12 at HEAD c98f438" | OUTDATED | Same stale hash as B15: current HEAD is 274bf9a; facts still hold. Fix: say "at commit c98f438" or update |
| 16 | All 7 Further-reading links | CONFIRMED | HTTP 200 |
