# Part B batch 3: swift-optionals (B13) and swift-value-vs-reference (B14)

Date: 2026-11-12. Toolchain: Dart 3.12.2, kotlinc 2.3.20 on Java 21, Swift 6.2.4 (swiftc `-swift-version 5` and `6`). Scratchpad: `.../scratchpad/b13/` and `.../scratchpad/b14/`.

## Sources opened (2026-11-12)

| Source | Used for |
|---|---|
| https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/ (DocC JSON) | optionals definition, nil is not a pointer (Objective-C comparison), `nil` not allowed on non-optionals, optional binding, `??`, forced unwrapping triggers a runtime error, implicitly unwrapped optionals |
| .../optionalchaining/ (DocC JSON) | chaining returns an optional, fails gracefully |
| .../controlflow/ (DocC JSON) | early exit: a `guard` statement always has an `else` clause |
| https://developer.apple.com/documentation/swift/optional (DocC JSON) | Optional is an enumeration with `none` and `some`; `Int?` equals `Optional<Int>` |
| .../classesandstructures/ (DocC JSON) | value types copied, all structs and enums are value types, basic types are structs, collections copy lazily, classes are reference types, `let` reference vs instance, identity operators `===`, memberwise initializer, "prefer structures" guideline |
| .../methods/ (DocC JSON) | `mutating` |
| https://developer.apple.com/documentation/swift/choosing-between-structures-and-classes (DocC JSON) | use structures by default; classes for Objective-C interoperability and identity |

## Snippets compiled and run (all output captured)

B13: `opt.dart`, `Opt.kt`, `opt.swift` (identical 9 lines in all, Swift in both modes); `crash.dart`, `Crash.kt`, `crash.swift` (`!` crash messages); `extra.swift` (both modes identical); `payload.swift` (both modes); compile-error probes `e1.dart`, `E1.kt`, Swift `e1` to `e4`, `pr.swift`, `w.swift` (interpolation warning); Dart and Kotlin interpolation of `int?` both printed `5`.

B14: `vr.dart`, `Vr.kt`, `vr.swift` (identical 7 lines, Swift in both modes, no warnings); `m.swift` (both modes); `Id.kt` (data class identity: `true false true`); error probes `e1.dart`, `E1.kt`, Swift `e1` to `e5`.

## Unverified or docs-only

- The Swift version that introduced the `if let m` shorthand was not looked up (lab compiled it in both modes); marked with `<Verify />` in B13 (both languages).
- "In Dart a promoted local looks plain after a null check" is Dart behaviour not re-tested here; the Swift side (still an error after `m != nil`) was run.
- Kotlin interpolation of `Int?` printing `5` and Dart printing `5` were run.
- Repo facts (read-only, 2026-11-12, HEAD c98f438): `ios/Runner/Adhan` classes, the `AdhanNotificationPayload` struct with five `let` properties, `AdhanSoundLibrary` an enum with no `case`, a failable `init?(userInfo:)`, no `x!` force unwrap found by regex in `ios/Runner/*.swift`; grep can miss patterns, so the lesson says "a search found none".
- The "mostly classes" reading was reduced to the declaration facts; no claim is made about why the author chose classes.
- Swift 6 strict-concurrency behaviour of these types was not compiled (AdhanPlayer etc. need iOS frameworks); the lab files are framework-free.

## Proposed (not added)

Concept ids: `swift-optional-binding` (if let / guard let; sources thebasics + controlflow), `swift-failable-init` (declarations/initialization chapter, not opened), `swift-struct-vs-class` (classesandstructures + choosing page; area state; overlaps `value-class`), `swift-mutating` (methods chapter), `swift-identity-operator` (classesandstructures).
Snapshot keys: `ios_adhan_type_kinds` (3 classes per `ios/Runner/Adhan`, 1 struct, 1 enum; measure with `git grep -nE "^\s*(public |final )*(struct|class|enum) " -- ios/Runner`), `ios_optional_usage` (if let / guard let / as? / try? sites; same grep family).
