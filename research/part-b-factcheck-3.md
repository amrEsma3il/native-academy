# Part B fact-check 3 (B17-B23)

Scope: swift-extensions-closures (B17), swift-collections (B18), swift-error-handling (B19), swift-async-await-basics (B20), swift-property-wrappers-macros (B21), reading-java (B22), reading-objective-c (B23).
Toolchain used: Swift 6.2.4 (-swift-version 5 and 6), javac 21.0.12.1, Apple clang 17 (-fobjc-arc), Dart 3.12.2, kotlinc 2.3.20 (+ coroutines 1.11.0 jar). Scratch: /private/tmp/claude-501/-Users-amresmail-work-lnastaqim/a64c53f6-b929-4627-a753-f646e2306190/scratchpad/factcheck3/
Method notes: the Bash sandbox has no DNS, so all web checks used WebFetch (page text or DocC JSON). "Loads" for a link means WebFetch reached the page without an HTTP error; the raw status code is not visible through WebFetch. docs.swift.org and some developer.apple.com HTML URLs are JS shells (title "Documentation" or title only); the matching DocC JSON was read for content. openjdk.org returned 403 to WebFetch (bot block, not a dead link).

## Summary of findings (WRONG / OUTDATED only)

1. B23 reading-objective-c, "The next two compile (the first with a warning) and stop at run time" (unrecognized selector through `id`): WRONG under the lesson's own flags. With `clang -fobjc-arc -framework Foundation`, `id b = ...; [b describe:1];` is a compile ERROR: `error: no known instance method for selector 'describe:'`. It is only a warning (`instance method '-describe:' not found (return type defaults to 'id') [-Wobjc-method-access]`) WITHOUT -fobjc-arc, and then it dies with `-[Box describe:]: unrecognized selector sent to instance 0x...`. Via `[b performSelector:NSSelectorFromString(@"describe:") withObject:nil]` it compiles with `-Warc-performSelector-leaks` under ARC and gives the same run-time exception. Fix: change the sentence to "The next two compile and stop at run time. The first is a warning only when ARC is off (`clang -framework Foundation`) or when the call goes through `performSelector:`; with `-fobjc-arc` a direct message to an `id` with an unknown selector is a compile error (`no known instance method for selector`)." (Also the p2 vs p5 distinction should be stated: p2 uses a typed `Box *`, p5 an `id`.)
2. B23, "We did not find a page that states them [selector renaming and NSError ** to throws]": OUTDATED/incomplete. Apple documents the throws import: https://developer.apple.com/documentation/swift/handling-cocoa-errors-in-swift ("Swift imports Cocoa methods with error parameters as throwing methods, as described in About Imported Cocoa Error Parameters"). Suggested fix: cite that page (and "Improving Objective-C API Declarations for Swift" for renaming) and keep the "observed" note only for the BOOL/object-return condition and the `NSInteger` exception. The `<Verify>` note text should change accordingly.
3. B22 reading-java, "JEP 358 delivered 'helpful NullPointerExceptions' in Java 14, so an error message now says which variable was null": imprecise. JEP 358 was targeted to JDK 14 (mail.openjdk.org jdk-dev Sept 2019), but in 14 it was OFF by default (needed `-XX:+ShowCodeDetailsInExceptionMessages`); it became default-on in JDK 15. Official page https://openjdk.org/jeps/358 gave 403 to the fetcher, so this is verified only through mailing-list/search results. Fix: "JEP 358 added helpful NullPointerExceptions in Java 14 (opt-in flag) and they are on by default from Java 15; our JDK 21 run shows them."

No other WRONG items found. Every compiled/run snippet reproduced the lesson output (timing-dependent lines excepted, see below).

## B17 swift-extensions-closures

Claims vs sources
- Extensions "add new functionality to an existing class, structure, enumeration, or protocol type" - CONFIRMED (docs.swift.org extensions.json).
- "retroactive modeling" for types without source access - CONFIRMED.
- Similar to ObjC categories; Swift extensions "don't have names" - CONFIRMED.
- Extensions "can't override existing functionality"; can add computed but not stored properties - CONFIRMED.
- Dart "extension methods add functionality to existing libraries" - CONFIRMED (https://dart.dev/language/extension-methods).
- Closures are "self-contained blocks of functionality that can be passed around and used in your code"; similar to closures, anonymous functions, lambdas, blocks in other languages - CONFIRMED (closures.json).
- Capture "constants and variables from the surrounding context" - CONFIRMED (Capturing Values section).
- Functions and closures are reference types; two names refer to the same closure - CONFIRMED (closures.json, "Closures Are Reference Types").
- Without @escaping, storing the closure is a compile-time error - CONFIRMED.
- Closure stored on a class instance capturing self -> strong reference cycle; capture lists break it - CONFIRMED.
- @autoclosure wraps the argument and runs only when called - CONFIRMED (book text + run: "never evaluated" not printed).
- Kotlin: member silently wins over extension (said to come from B7) - UNVERIFIABLE here (B7 claim, not re-fetched).
- Compile errors err1 (`extensions must not contain stored properties`), err2 (`converting non-escaping parameter 'h' to generic parameter 'Element' may allow it to escape`), err3 (`invalid redeclaration of 'describe()'`) - CONFIRMED verbatim on 6.2.4.
- err4 Swift 6 mode `main actor-isolated var 'handlers' can not be mutated from a nonisolated context`; Swift 5 mode compiles and prints 1 - CONFIRMED.
Code runs
- ext_lab (Swift 5 and 6): SALAM! / 3 / 5 is odd, 4 is even / total: 10 - matches. Dart/Kotlin labs: clo_lab Dart and CloLab Kotlin ran, identical to lesson output (counter 1 2 3, second 1, same closure 4, ... twice 16).
- extras17.swift in both modes: output identical to lesson (deinit weak only, ["changed"], 3000.0 m long).
Links (all load): docs.swift.org extensions/ and closures/ (JS shell, content via JSON), dart.dev extension-methods, dart.dev/language/functions, kotlinlang extensions.html, lambdas.html.
Verdict counts B17: CONFIRMED 15, UNVERIFIABLE 1, WRONG 0, OUTDATED 0.

## B18 swift-collections

- "three primary collection types, known as arrays, sets, and dictionaries" and "always clear about the types of values and keys" - CONFIRMED (collectiontypes.json).
- let = immutable, var = mutable collection - CONFIRMED.
- Dart "a set ... is an unordered collection of unique elements" - CONFIRMED (dart.dev/language/collections).
- Kotlin Set "doesn't guarantee iteration order" but implementations can preserve insertion order - CONFIRMED (collections-overview).
- Classes/Structures: arrays, dictionaries, strings use the copy-on-write optimization; copy happens "just before the modification"; "as if a copy took place immediately"; the note names arrays, dictionaries, strings only (lesson correctly says sets are not named) - CONFIRMED.
- Apple Array page: multiple copies share storage until you modify one - CONFIRMED.
- ArraySlice: "Slices maintain the same indices of the larger array for the same elements" - CONFIRMED verbatim.
- Errors err_a (`cannot use mutating member on immutable value: 'nums' is a 'let' constant`) and err_b (`type 'Surah' does not conform to protocol 'Hashable'`) - CONFIRMED.
- Index-out-of-range: Swift prints `Swift/ContiguousArrayBuffer.swift:690: Fatal error: Index out of range` - CONFIRMED on 6.2.4 (exact text; lesson already says not guaranteed). Dart/Kotlin messages not re-run.
- Set order differs between runs (observation) - CONFIRMED (two runs of `Array(Set(1...8))` gave `[1, 5, 8, 4, 3, 6, 7, 2]` and `[6, 4, 2, 5, 3, 1, 7, 8]`; legitimately non-deterministic).
Code runs: coll_lab.swift (Swift 5 and 6) matches all 11 lines incl. `missing key: nil` and `original after copy.append: [1, 2, 3]`; Dart coll_lab matches (`missing key: null`, `[1, 2, 3, 4]`); extras18.swift matches all 12 lines in both modes.
Links (all load): collectiontypes/, classesandstructures/, developer.apple.com Array, ArraySlice, dart.dev collections, kotlinlang collections-overview.
Verdict counts B18: CONFIRMED 15, UNVERIFIABLE 0, WRONG 0, OUTDATED 0 (Kotlin CollLab not executed; Swift+Dart were).

## B19 swift-error-handling

- "first-class support for throwing, catching, propagating, and manipulating recoverable errors at runtime" - CONFIRMED.
- Reason "important that you can quickly identify places in your code that can throw errors" - CONFIRMED.
- Four ways (propagate, do-catch, optional value, assert) - CONFIRMED.
- Result abstract "a value that represents either a success or a failure, including an associated value in each case" - CONFIRMED (Apple result.json; the lesson quote is exact).
- Typed throws: SE-0413 status "Implemented (Swift 6.0)" - CONFIRMED (raw GitHub proposal and blob page).
- Three cases where typed throws is worth it (embedded/no dynamic allocation, library implementation detail, generic parameter propagation) - CONFIRMED.
- SE-0413: closure type inference was removed from 6.0 and moved to Future Directions ("Closure type inference did not get implemented in Swift 6.0") - CONFIRMED.
- try! example of loading an image shipped with the app - CONFIRMED.
- Deferred actions run in reverse order - CONFIRMED.
- Kotlin/Dart treat all exceptions as unchecked (B9 recap) - CONFIRMED (kotlinlang exceptions.html; dart error-handling "all of Dart's exceptions are unchecked").
- Compile errors: missing try `call can throw but is not marked with 'try'` (inside a throwing function; in a non-throwing function the text is `call can throw, but it is not marked with 'try' and the error is not handled`), non-exhaustive catch `errors thrown from here are not handled because the enclosing catch is not exhaustive` - CONFIRMED.
- try! failure: `Fatal error: 'try!' expression unexpectedly raised an error: p3.E.a`, exit status 132 - CONFIRMED.
- `Result<Int, ParseError> = Result { try parseTyped(...) }` -> `invalid conversion of thrown error type 'any Error' to 'ParseError'` - CONFIRMED (6.2.4, both modes would behave the same; ran Swift 6).
Code runs: errors_lab (Swift 5/6) matches incl. `bad notANumber("abc")`; Dart prints `bad NotANumber`; extras.swift matches all lines (module-name prefix `extras_5.`/`extras_6.` appears only because the test binary names differ; lesson's `extras.ParseError` is right for a file named extras); core.swift and Dart core.dart match; challenge.swift matches all four lines in both modes.
Links (all load): errorhandling/ (JS shell), Apple Result (title only returned), github SE-0413 blob, kotlinlang exceptions.html and Result API, dart.dev error-handling.
Verdict counts B19: CONFIRMED 15, UNVERIFIABLE 0, WRONG 0, OUTDATED 0.

## B20 swift-async-await-basics

- Swift 5.5 announcement dated 2021-09-20 with "newly introduced language capabilities for concurrency, including async/await, structured concurrency, and Actors" - CONFIRMED (swift.org/blog/swift-5.5-released/).
- "the code has to be written as a series of completion handlers" - CONFIRMED.
- "suspension is never implicit or preemptive" / every possible suspension point marked with await - CONFIRMED.
- "All asynchronous code runs as part of some task."; structured concurrency naming; cancellation sentence; async let "if there are enough system resources available, they can run at the same time" - CONFIRMED.
- Actor: "protects access to mutable data by forcing code to take turns" - CONFIRMED.
- Task {} inherits actor isolation, priority, task-locals; Task.detached does not - CONFIRMED.
- "most data races produce a compile-time error" - CONFIRMED.
- Main actor "protects all of the data that's used to show the UI"; @MainActor on a function - CONFIRMED.
- Task.sleep(for:tolerance:clock:) iOS 16.0 / macOS 13.0; Task.sleep(nanoseconds:) iOS 13.0 (not deprecated) - CONFIRMED (Apple DocC JSON).
- Dart Future.timeout: source future can still complete later, result not used - CONFIRMED. Kotlin withTimeout: block cancelled with TimeoutCancellationException - CONFIRMED.
- "Dart API pages show no way to cancel a Future" - UNVERIFIABLE (negative claim; the lesson itself labels it an inference).
- Swift 5 vs 6 mode for q3 (captured var in task group): Swift 5 no diagnostics (0 lines), Swift 6 errors with the quoted `sending` message and note - CONFIRMED (q4 detached-task case not run).
Code runs: async_lab.swift in both modes, `caught: serverDown`, all else equal; Dart async_lab (caught: server down) and Kotlin AsyncLab with coroutines 1.11.0: match (timing booleans all true). extras.swift both modes match; core.swift: `completion order: [3, 2, 1]` both modes (timing-dependent by design); challenge.swift both modes (`timedOut`, `late data`); Dart to.dart (`TimeoutException`) and Kotlin To.kt (`TimeoutCancellationException`) match.
Links (all load): concurrency/ (JS shell), Apple Task, TaskGroup and CancellationError (title only through WebFetch), swift.org 5.5 blog, kotlinlang coroutines-basics and coroutines-cancellation, dart.dev async-await.
Verdict counts B20: CONFIRMED 20, UNVERIFIABLE 1, WRONG 0, OUTDATED 0.

## B21 swift-property-wrappers-macros

- Property wrapper "adds a layer of separation between code that manages how a property is stored and the code that defines a property" - CONFIRMED (properties.json).
- Projected value name = wrapped name with `$`; "your code can't define properties that start with $" - CONFIRMED.
- Wrappers on local stored variables allowed; not on global or computed - CONFIRMED (properties chapter). Attributes chapter: "Computed variables, global variables, and constants can't use property wrappers." - CONFIRMED (so the lesson's gotcha about the attributes chapter is right). Note: for a top-level script `@C var g = 1` the compiler says `property wrappers are not yet supported in top-level code` (not tested by lesson).
- propertyWrapper attribute "creates a custom attribute with the same name as the type" - CONFIRMED.
- Macros "transform your source code when you compile it, letting you avoid writing repetitive code by hand"; expansion "is always an additive operation..."; freestanding `#`, attached `@`; declaration and implementation separate; implementation uses swift-syntax - CONFIRMED (macros.json).
- @Observable roles member, memberAttribute, extension (conforms to Observable) - CONFIRMED (Apple observable().json; availability iOS 17.0/macOS 14.0 not claimed by lesson).
- SwiftUI State: "A property wrapper type that can read and write a value managed by SwiftUI" - CONFIRMED. Combine Published: "A type that publishes a property marked with an attribute"; `$temperature` with `sink` example - CONFIRMED.
- Kotlin Delegates.observable handler called after the assignment - CONFIRMED; lazy - CONFIRMED; KSP "source code generation framework", annotations, Dagger/Moshi/Room - CONFIRMED.
- Dart late variable initializer runs on first use - CONFIRMED; build_runner "builders - packages that use the Dart build system to generate output" - CONFIRMED.
- "Dart has no way to hand getter/setter to a reusable object" - UNVERIFIABLE (lesson marks it as its own reading).
- Compile errors reproduced on 6.2.4: `property wrapper type 'N2' does not contain a non-static property named 'wrappedValue' [#PropertyWrappers]`, `cannot assign to property: '$volume' is immutable`, `property wrapper can only be applied to a 'var'`, `no macro named 'stringify'`, `unknown attribute 'Observable'` - CONFIRMED. `#warning("check this before release")` -> warning, build continues - CONFIRMED.
- `-dump-macro-expansions` for @Observable: `_$observationRegistrar`, `access`, `withMutation`, `shouldNotifyObservers`, `@ObservationIgnored private var _name = "Corolla"`, `Corolla true` - CONFIRMED (macOS host). The trimmed getter/setter text was not diffed line by line.
- Swift 6 gotcha `main actor-isolated default value in a nonisolated context` for `@Stored("fontSize", in: disk)` with a global `let disk` - CONFIRMED (Swift 5 compiles, Swift 6 errors).
Code runs: wrap_lab Swift 5/6, Dart and Kotlin: identical 8 lines; Obs.kt: `changed: 0 -> 3`, `changed: 3 -> 4`; extras.swift both modes match; free.swift prints `running demo() at line 3` / `true` only when the file is really named free.swift (it prints false otherwise, as `#file.hasSuffix` implies); core.swift and Kotlin core.kt: `count: 7 hit the floor: 2`; challenge Swift (both modes) and Kotlin (`{fontSize=24}`) match.
Links (all load): properties/, attributes/, macros/ (JS shells), Apple observable(), SwiftUI State, Combine Published (title only), kotlinlang delegated-properties and ksp-overview, dart.dev methods (has Getters and setters), variables, metadata, build_runner.
Verdict counts B21: CONFIRMED 26, UNVERIFIABLE 1, WRONG 0, OUTDATED 0.

## B22 reading-java

- Kotlin "designed with Java interoperability in mind..." - CONFIRMED (java-interop.html).
- Oracle: checked exceptions = "exceptional conditions that a well-written application should anticipate and recover from"; all exceptions checked "except for those indicated by Error, RuntimeException, and their subclasses" - CONFIRMED (catchOrDeclare.html).
- Oracle erasure: "no new classes are created for parameterized types; consequently, generics incur no runtime overhead"; replace with bounds or Object - CONFIRMED.
- Oracle anonymous classes: "declare and instantiate a class at the same time"; cannot access non-final/effectively-final locals - CONFIRMED.
- Android Nullable: "Denotes that a parameter, field or method return value can be null" - CONFIRMED.
- Kotlin: getters/setters become properties; platform types give no compile-time nullability errors but "the call may fail at runtime"; annotated Java types become real nullable/non-null types - CONFIRMED.
- Dart generics "carry their type information around at runtime" (reified) - CONFIRMED.
- JEP 358 in Java 14 - OUTDATED/imprecise (see finding 3).
- javac messages E1-E5 (`unreported exception Bad; must be caught or declared to be thrown`, `method does not override or implement a method from a supertype`, `Object cannot be safely cast to List<String>`, `incompatible types: ArrayList<Integer> cannot be converted to List<String>`, `local variables referenced from an inner class must be final or effectively final`) - CONFIRMED exactly. NPE: with -g `because "s" is null`, without -g `because "<local2>" is null` - CONFIRMED.
Code runs: Lab.java, Kotlin Lab.kt (identical 7 lines), Dart lab.dart (`same class: false`); Counter.java + use.kt (`3, true, null, null, NullPointerException ... because the return value of "Counter.label(String)" is null`, stack line `UseKt.main(use.kt:12)`) matches; Predict.java (`false true [20] 1`), Core.java vs Core.kt (same 5 lines), Challenge.kt match.
Links: all load except openjdk.org/jeps/358 which returned 403 to WebFetch (bot block; page known to exist). Oracle anonymousclasses, lambdaexpressions, catchOrDeclare, erasure, annotations/basics; kotlinlang java-interop; developer.android.com Nullable: load.
Verdict counts B22: CONFIRMED 17, UNVERIFIABLE 0 (JEP page itself blocked, covered above), WRONG 0, OUTDATED 1.

## B23 reading-objective-c

- Apple guide opening: "Objective-C is the primary programming language you use when writing software for OS X and iOS. It's a superset of the C programming language and provides object-oriented capabilities and a dynamic runtime." - CONFIRMED (curly apostrophe in source).
- Interface "usually placed inside a dedicated file, often referred to as a header file, which generally has the filename extension .h"; implementation in .m; "The order of the parameters in a method call must match the method declaration"; "not the case in Objective-C" for named arguments - CONFIRMED.
- "If you do send a message to nil, obviously nothing happens"; return nil/0/NO (structs zeroed) - CONFIRMED.
- NSError guide: "directly returns NO to indicate failure and indirectly returns (if the client code requests it) an NSError object in the last parameter" - CONFIRMED. (Guide says pass NULL when you do not care; lesson says `nil`, equivalent for a pointer argument.)
- `nonatomic` semantics, weak delegate property and strong reference cycle (Encapsulating Data; Working with Protocols note), `copy`, `readonly` - CONFIRMED.
- Blocks capturing self -> use a weak reference; compiler warns for simple cases - CONFIRMED.
- ARC "automatically inserts appropriate memory management calls" - CONFIRMED.
- Categories add methods to existing classes - CONFIRMED.
- Swift import: nonnull -> non-optional, nullable -> optional, unannotated -> implicitly unwrapped optional - CONFIRMED (Designating Nullability page). Bridging header sentence quoted exactly - CONFIRMED.
- Observed: initWithTitle: -> init(title:), fetchWithCompletion: -> fetch(completion:), BOOL/nullable-object NSError** -> throws, NSInteger method keeps `error: &err` - CONFIRMED by run; documentation claim "no page states it" - OUTDATED (finding 2).
- clang p1 `null passed to a callee that requires a non-null argument [-Wnonnull]` and prints `(null)` - CONFIRMED; p2 `no visible @interface for 'Box' declares the selector 'describe:'` - CONFIRMED; p4 `capturing 'self' strongly in this block is likely to lead to a retain cycle [-Warc-retain-cycles]` - CONFIRMED (with -Wall); nil in NSMutableArray -> `*** -[__NSArrayM insertObject:atIndex:]: object cannot be nil` - CONFIRMED.
- Unrecognized-selector probe described as compiling with a warning under the lesson's ARC flags - WRONG (finding 1).
Code runs: Lab.m lines match (`nil length: 0`, `selector: reminder:didChangeMinutes:`); lab.swift Swift 5/6 (`nil length: nil`); Dart (`nil length: null`); Legacy.h/.m + use.swift in both modes matches all 9 lines; Predict.m (`0 2 1 YES`); Core.m and core.swift (both modes) match; Challenge.m and challenge.swift (both modes) match. The memory address in the unrecognized-selector message differs per run (as lesson says).
Links (all load): the 9 archive.developer.apple.com pages (Introduction, DefiningClasses, WorkingwithObjects, EncapsulatingData, WorkingwithBlocks, WorkingwithProtocols, CustomizingExistingClasses, ErrorHandlingCocoa CreateCustomizeNSError, RN-TransitioningToARC), plus developer.apple.com Designating Nullability and Importing Objective-C into Swift (title only returned).
Verdict counts B23: CONFIRMED 21, UNVERIFIABLE 0, WRONG 1, OUTDATED 1.

## Totals (claim-level, approximate: each bullet above counted once)

CONFIRMED 129, UNVERIFIABLE 3 (Kotlin member-wins from B7; "Dart pages show no Future cancel"; "Dart has no property-wrapper equivalent"; last two are flagged as inferences by the lesson itself), WRONG 1, OUTDATED 2.
Links checked: 64 distinct Further-reading URLs; 63 loaded through WebFetch, 1 (openjdk.org/jeps/358) returned 403 to the fetcher (bot block).
Timing/ordering-dependent output (legitimately variable): B18 set/dictionary order, B20 completion order `[3, 2, 1]`, B20 duration booleans, B23 selector memory address.
