# Part B batch 4 (first half): swift-extensions-closures (B17) and swift-collections (B18)

Date: 2026-11-12. Toolchain: Dart 3.12.2, kotlinc 2.3.20 on JRE 21, Swift 6.2.4 (every Swift file compiled and run with `-swift-version 5` and `-swift-version 6`). Repo facts read at HEAD 5b0e148 (read-only `git grep`).

## Sources opened (all fetched 2026-11-12)
| URL | Used for |
|---|---|
| https://docs.swift.org/swift-book/documentation/the-swift-programming-language/extensions/ (DocC JSON) | extensions add functionality, retroactive modeling, similar to Objective-C categories, no names, cannot override, no stored properties |
| https://docs.swift.org/swift-book/documentation/the-swift-programming-language/closures/ (DocC JSON) | closure definition, capture, trailing closures, @escaping error, capture lists and strong reference cycles, closures are reference types, autoclosure |
| https://docs.swift.org/swift-book/documentation/the-swift-programming-language/collectiontypes/ (DocC JSON) | three collection types, ordered/unordered, typed, let/var mutability, Hashable |
| https://docs.swift.org/swift-book/documentation/the-swift-programming-language/classesandstructures/ (DocC JSON) | strings, arrays, dictionaries are value types; collections share storage until modified; behaves as if copied immediately |
| https://developer.apple.com/documentation/swift/array (DocC JSON) | copy-on-write sentence |
| https://developer.apple.com/documentation/swift/arrayslice (DocC JSON) | slices maintain the same indices |
| https://dart.dev/language/extension-methods | "Extension methods add functionality to existing libraries" |
| https://dart.dev/language/functions | page opened; named in Further reading |
| https://dart.dev/language/collections | set is an unordered collection of unique elements |
| https://kotlinlang.org/docs/extensions.html, https://kotlinlang.org/docs/lambdas.html | opened for Further reading (the Kotlin behaviour itself was run) |
| https://kotlinlang.org/docs/collections-overview.html | Set does not guarantee iteration order; implementations can preserve it |

## Snippets compiled and run
B17: `ext_lab` (Dart, Kotlin, Swift), `clo_lab` (Dart, Kotlin, Swift), `extras17.swift`, error probes `err1` (stored property in extension), `err2` (non-escaping closure stored), `err3` (same member twice), `err4` (global var mutated, Swift 6 vs 5), task files `task_w.swift`, `task_core.swift` and `.dart`, `task_ch.swift` and `.dart`. Outputs identical across the three languages and across Swift modes, except err4 (Swift 5 compiles, Swift 6 errors).
B18: `coll_lab` (Dart, Kotlin, Swift), `extras18.swift`, `err_a` (mutating a let array), `err_b` (Set of a non-Hashable struct), crash probes (Swift both modes, Dart, Kotlin), `order.swift` (4 runs), `order.dart`, `OrderLab.kt`, task files `task_core` and `task_ch` (Swift both modes, Dart).
Scratchpad: .../scratchpad/b1718/{b17,b18}.

## Observed-only claims (stated plainly in the lesson text, as "observed with Swift 6.2.4, not documented Apple behaviour")
- `invalid redeclaration` error when an extension in the same module repeats a member (B17).
- Swift 6 mode rejects mutating a top-level `var` from a function (`main actor-isolated var ... can not be mutated from a nonisolated context`); Swift 5 mode compiles (B17).
- Swift Set/Dictionary order differs between runs; Dart and Kotlin preserved insertion order in the lab (B18).
- Exact fatal-error and exception texts for an out-of-range index (B18).

## Unverified or docs-only
- Dart and Kotlin do not need a capture list: stated from the `automatic-memory` concept notes, not run (no leak test in Dart or Kotlin).
- Copy-on-write was tested on an array only; the Swift book passage names strings, arrays and dictionaries, not sets (the lesson says so).
- Kotlin `listOf` is backed by `Arrays$ArrayList` on this JVM (seen in the stack trace); not used in the lesson.
- No Android or iOS framework code was compiled; the repo callouts are prose read from the Adhan Swift files.

## Repo facts (read-only, no counts in the lessons)
- ios/Runner Swift files declare no `extension`; `[weak self]` in `AdhanPlayer.observeInterruptions`; `private weak var next` in `AdhanNotificationCenterDelegate`; `@escaping` completion handlers; `AdhanPlayer.shared.emit` closure assigned in `IosAdhanBridge`; `[String: Any?]` payload with `compactMapValues`; `Set<String>` plus `NSLock` in `AdhanSoundLibrary.logMissingOnce`.
- Dart extensions on types the app does not own: `HexColor on String`, `ThemeContext on BuildContext`.

## Proposals (not added)
Concept ids:
- `swift-closure-capture` (Swift book Closures; Dart functions page; Kotlin lambdas page). Dart and Kotlin columns need `verify` unless the pages are read for capture semantics.
- `swift-extension` (Swift book Extensions; Dart extension-methods; Kotlin extensions.html). Kotlin member-wins comes from B7's run.
- `swift-value-semantics-collections` (Swift book Structures and Classes plus Array page; Dart collections; Kotlin collections-overview). The Dart and Kotlin "shared" claim comes from the lab run, so mark it `verify: [flutter, android]`.
Snapshot keys:
- `ios_closure_usage` (qualitative: `[weak self]`, `weak var`, `@escaping` handlers, `emit` closure). Source: `git grep` in `ios/Runner` and `ios/Runner/Adhan`.
- `ios_collection_usage` (`[String: Any?]` payload, `compactMapValues`, `Set<String>` with lock). Source: the same files.
- `dart_extension_usage` (extensions in `lib/`, for example `HexColor`, `ThemeContext`); count with `git grep -E "^extension " lib` and re-measure before use.
