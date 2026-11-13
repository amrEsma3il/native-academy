# Part B batch 4: swift-error-handling (B19) and swift-async-await-basics (B20)

Date: 2026-11-12. Toolchain: Dart 3.12.2, kotlinc 2.3.20 on JRE 21, kotlinx-coroutines-core-jvm 1.11.0 (SHA-1 3d57dc678bd8d72a60e7adf0eca5c54e3f4f4b79, re-checked), Swift 6.2.4 compiled with `-swift-version 5` and `-swift-version 6`. Repo read at HEAD 5b0e148, read-only.

## Sources opened (verified_on 2026-11-12)

| URL | Used for |
|---|---|
| https://docs.swift.org/swift-book/documentation/the-swift-programming-language/errorhandling/ (DocC JSON) | four ways to handle an error, try?, try!, defer reverse order, Specifying the Error Type (three cases for typed throws), do throws(...) example |
| https://developer.apple.com/documentation/swift/result (DocC JSON) | Result definition sentence |
| https://github.com/swiftlang/swift-evolution/blob/main/proposals/0413-typed-throws.md (raw file) | "Implemented (Swift 6.0)"; note that FullTypedThrows inference changes were not implemented in 6.0 |
| https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/ (DocC JSON) | completion-handler nesting, suspension points, async let, tasks and task groups, cooperative cancellation, unstructured tasks and detached, actors, @MainActor, data races sentence, Sendable |
| https://developer.apple.com/documentation/swift/task, /taskgroup, /checkedcontinuation (DocC JSON) | Task definition, cancelAll, continuation |
| https://developer.apple.com/documentation/swift/task/sleep(for:tolerance:clock:) (DocC JSON) | throws if cancelled; iOS 16.0 / macOS 13.0 availability |
| https://developer.apple.com/documentation/swift/task/sleep(nanoseconds:) (DocC JSON) | iOS 13.0 availability |
| https://developer.apple.com/documentation/swift/cancellationerror (DocC JSON) | "thrown automatically by ... if the current task has been canceled" |
| https://www.swift.org/blog/swift-5.5-released/ | async/await, structured concurrency and Actors in 5.5; post dated September 20, 2021 |
| https://kotlinlang.org/docs/exceptions.html, https://dart.dev/language/error-handling | both treat exceptions as unchecked |
| https://kotlinlang.org/docs/coroutines-basics.html, /coroutines-cancellation.html, https://dart.dev/libraries/async/async-await | opened for further reading (pages load; cancellation page has a "cancellation is cooperative" section) |
| https://api.dart.dev/stable/latest/dart-async/Future/timeout.html | source future can still complete later |
| https://kotlinlang.org/api/kotlinx.coroutines/kotlinx-coroutines-core/kotlinx.coroutines/with-timeout.html | block is cancelled with TimeoutCancellationException |

## Snippets compiled and run

B19 (`scratchpad/b4/b19`): `errors_lab.dart`, `ErrorsLab.kt`, `errors_lab.swift` (Swift 5 and 6 identical; only difference: Swift prints the enum case, not a class name); `extras.swift` (try?, map propagation, Result, get(), typed throws, defer; Swift 5 = Swift 6 once the module name is fixed with `-module-name extras`); probes `p1` (missing try), `p2` (non-exhaustive catch), `p3` (try! crash, exit status 132 in both modes), `p4` (non-exhaustive switch under typed throws); `core.swift` and `core.dart` (HH:MM parser); `challenge.swift` (AdhanPlayer recovery shape with fake steps). All outputs pasted into the lessons.

B20 (`scratchpad/b4/b20`): `async_lab.dart`, `AsyncLab.kt`, `async_lab.swift` (timings printed as booleans; same lines in all three, Swift prints `serverDown`); `extras.swift` (task group, actor with 100 increments, continuation, unstructured Task, cancelled sleep; Swift 5 = Swift 6); probes `q1`, `q2` (same errors in both modes), `q3`, `q4` (Swift 5 compiles with no diagnostics, Swift 6 errors); `core.swift` (throwing task group, completion order `[3, 2, 1]`); `challenge.swift`, `to.dart`, `To.kt` (timeouts). A first `challenge.swift` draft warned `converting non-Sendable function value to '@Sendable ...'`; the final one passes a closure and compiles without diagnostics.

## Observed only (stated in the lesson text as "observed with Swift 6.2.4, not documented Apple behaviour")

- B19: `Result { try typedFn() }` annotated as `Result<Int, ParseError>` fails with `invalid conversion of thrown error type 'any Error' to 'ParseError'`; spelling the closure type `() throws(ParseError) -> Int` fixes it. SE-0413 only says some inference changes were not implemented in 6.0.
- B20: `q3` and `q4` compile silently in Swift 5 mode and are errors in Swift 6 mode (messages quoted). The Swift 5 binaries were not run (they race).
- B20: task group completion order `[3, 2, 1]` is timing-dependent (lesson says so).

## Unverified or docs-only

- `@MainActor` behaviour: documentation only (needs UIKit/SwiftUI); labelled in the lesson.
- "A Dart Future has no cancel" is inferred from API pages (same caveat as B10), stated in the lesson.
- Kotlin `runCatching`/Result details are not re-tested here (B9 covers them); the lab only uses `fold`.
- Whether `Task.sleep(for:)` availability affects lnastaqim: the iOS target is shown through a RepoSnapshot card (`ios_deployment_target`), not hard-coded.
- Repo facts are read-only prose without counts: AdhanPlayer.play uses `do`/`try`/`catch` and one `throw NSError(...)`; AdhanSoundLibrary uses `try?` and `do`/`catch`; no function marked `throws`, no `Result`, no `async`/`await`/`Task`; one `DispatchQueue.main.async` in IosAdhanBridge.register.

## Proposed (not added)

Concept ids: `swift-throws-try` (sources: Swift book Error Handling; Kotlin exceptions page; Dart error-handling page), `swift-typed-throws` (Swift book Specifying the Error Type; SE-0413; verify: notes for the closure-inference observation), `swift-task-group` (Swift book Concurrency; TaskGroup page), `swift-actor` (Swift book Concurrency; Kotlin and Dart columns would need `verify`), `swift-task-cancellation` (Swift book; Task.sleep and CancellationError pages; Kotlin cancellation page).
Snapshot keys: `ios_error_handling_usage` (the do/try/catch, try? and one throw in the Adhan files; source `git grep -nE "\btry[?!]?\b|\bthrows\b|catch|Result<" ios/Runner`), `ios_async_usage` (no async/await/Task; one DispatchQueue.main.async; source `git grep -nE "async |await |Task \{|DispatchQueue" ios/Runner`).
