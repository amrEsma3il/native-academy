# Part B batch 3: swift-enums-associated-values (B15) and swift-protocols-generics (B16)

Date: 2026-11-12. Toolchain: Dart 3.12.2, kotlinc 2.3.20 on JRE 21, Swift 6.2.4 (every Swift file compiled with `-swift-version 5` and `-swift-version 6`, then run). Scratch: `scratchpad/b15`, `scratchpad/b16` (outside the repo).

## Sources opened on 2026-11-12
- Swift book (DocC JSON, cited by human URL): enumerations, protocols, generics, opaquetypes, functions (earlier), attributes (earlier).
- Apple (DocC JSON): swift/optional, swift/caseiterable.
- Kotlin: enum-classes, sealed-classes, interfaces, generics.
- Dart: enums, class-modifiers, classes, generics.

## Claims taken from docs (quote-checked)
| Claim | Source |
|---|---|
| Enum cases can carry associated values of any type, "much as unions or variants do in other languages"; types can differ per case | Swift book, Enumerations |
| Raw-value enums get an initializer that returns a case or nil; `indirect` for recursive cases; `CaseIterable` gives `allCases`; switch must be exhaustive, exhaustiveness "ensures that enumeration cases aren't accidentally omitted" | Swift book, Enumerations |
| Optional is an enumeration with two cases | Apple, Optional |
| Equatable is synthesized for enums whose associated values are Equatable, by declaring conformance in the same file | Swift book, Protocols |
| Protocol = blueprint; default implementations via protocol extensions; own implementation wins; composition with &; associated type = placeholder name | Swift book, Protocols |
| Generic functions, type constraints, generic where clause | Swift book, Generics |
| Opaque types preserve type identity; boxed protocol types do not | Swift book, Opaque and Boxed Protocol Types |
| Kotlin `valueOf()` throws IllegalArgumentException if no constant matches | Kotlin, Enum classes |
| Kotlin interfaces: abstract methods and bodies, cannot store state | Kotlin, Interfaces |
| Dart `interface` / `abstract interface class`: other libraries can implement, not extend | Dart, Class modifiers |
| Dart generic types are reified | Dart, Generics |

## Snippets compiled and run (all output pasted into the lessons)
B15: `player_lab.dart`, `PlayerLab.kt`, `player_lab.swift` (identical output, Swift 5 and 6); `lookup.dart`, `Lookup.kt`, `lookup.swift`; `extras.swift` (raw values, CaseIterable, mutating, if case, where, indirect, Optional as enum); error files `missing.swift` (switch must be exhaustive), `default.swift` (silent "something else"), `nodefault.swift` (names `.buffering`), `noeq.swift` (Equatable error); task solutions `core.swift` (+ `core_missing.swift` error) and `challenge.swift` / `challenge.dart`.
B16: `port_lab.dart`, `PortLab.kt`, `port_lab.swift` (identical output, Swift 5 and 6); `extras.swift` (associatedtype, where, `&`, conditional conformance, some/any, retroactive Int conformance); error files `notconform.swift`, `bound.swift`, `assoc.swift` (warning only), `noany.swift` (compiles), `dispatch.swift`; task solutions `core.swift` and `challenge.swift` / `challenge.dart`.

## Observed, not from docs (labelled as such in the lessons)
- Extension method that is not a protocol requirement: via `any Greeter` the extension default ran, the type's own version did not (both modes).
- `Repository` (associatedtype) used as a bare parameter type: only a warning ("must be written 'any Repository'; this will be an error in a future Swift language mode") in Swift 5 and Swift 6 mode on 6.2.4. Plain `Clock` as a bare type: no diagnostic.
- Swift 6.2.4 tuple-style matching of a two-value case with one binding was not used (only a deprecation warning, not shown).

## Not verified / limits
- Dart `Enum.values.byName` / `asNameMap` behaviour comes from running, not from a page I opened.
- Kotlin and Swift code needing Android or iOS frameworks: none used. The mention of AVAudioPlayerDelegate, UNUserNotificationCenterDelegate, FlutterPlugin, FlutterStreamHandler is a repo fact (read from class declaration lines), not run.
- Repo facts read at HEAD c98f438: `AdhanSoundLibrary` is the only enum in tracked `ios/Runner` Swift (no cases); no `protocol` or `extension` declarations there; `AdhanNotificationPayload.prayer` is a `String`. These are in prose (no counts) and could drift; proposed as a snapshot key below.

## Proposals (not added)
- Concept ids: `swift-enum-associated-values` (area state; Swift book Enumerations; Kotlin sealed; Dart sealed), `swift-protocol` (area interop; Swift book Protocols; Kotlin interfaces; Dart class modifiers), `swift-generic-constraint` (area interop; Swift book Generics; Kotlin generics; Dart generics), `swift-some-any` (area interop; Swift book Opaque and Boxed Protocol Types; verify Dart/Kotlin columns).
- Snapshot key `ios_swift_types_usage`: "the only enum in tracked ios/Runner Swift files is AdhanSoundLibrary (no cases, used as a namespace); no protocol or extension declarations; classes adopt AVAudioPlayerDelegate, UNUserNotificationCenterDelegate, FlutterPlugin and FlutterStreamHandler; AdhanNotificationPayload.prayer is a String". Source: `git grep` over `ios/Runner/*.swift` and `ios/Runner/Adhan/*.swift`.
