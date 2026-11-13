# Part B close-out (2026-11-13)

Scope: B1 to B23 (205-lesson curriculum, Part B "languages"). Independent fact-check reports: `part-b-factcheck-1.md` (B1-B8), `part-b-factcheck-2.md` (B9-B16), `part-b-factcheck-3.md` (B17-B23). The agents' own verdicts are data; every fix below was re-verified by me against the cited page or by running the command.

## Fact-check outcome

Applied (en and ar): B2 `if`-expression Verify badge replaced by SE-0380 "Implemented (Swift 5.9)" (re-fetched); B2 "only five lines contain `new`" reworded (7 lines today, all comments); B8 spread-line count removed ("many lines"; 25 today); B10 Dispatchers.IO quote corrected to "this dispatcher and its views share threads with the Default dispatcher"; B11 Cubit count removed (60 today) and StreamController corrected to nine files (git grep: 9); B12 quote fixed ("associate a name ... with a value of a particular type"); B13 quote fixed ("there is a value, which is x") and Verify badge replaced by SE-0345 "Implemented (Swift 5.7)" (re-fetched); B15 and B16 "at HEAD c98f438" changed to "at commit c98f438"; B23 unrecognized-selector probe described correctly (it goes through `performSelector:`; a direct send is the compile error, under `-fobjc-arc`); B23 cites Apple "Handling Cocoa Errors in Swift" (DocC JSON opened) for the general throws import and keeps the selector-renaming and exact-condition parts as observed; B4 primary-constructor note adds that Dart 3.14.0 is stable (storage.googleapis VERSION file, 2026-11-04) and that the lesson was not re-run on it.
Rejected: B4 "Dart snippets lack `import 'secret_lib.dart'`" is a false positive: both snippets start with that import (lines 109 and 189 of the lesson, both languages). B22 "JEP 358 Java 14 claim": the lesson text makes no Java-version claim for helpful NullPointerExceptions, it only links the JEP (the agent could not open openjdk.org, 403), so there is nothing to change.
Left as is: lab version pins (Dart 3.12.2, kotlinc 2.3.20, Swift 6.2.4) are older than current stable (Dart 3.14.0 verified by me; Kotlin 2.4.21 and Swift 6.4.2 are agent-reported and not verified by me). Every lesson prints its lab versions, so they are labelled, not wrong. B1 "Android 1.0 SDK came out in 2008" is delegated to Part A's history lesson.
Links: 71 + 53 + 64 Further-reading links checked by the agents; all load except openjdk.org/jeps/358 (403 to the agent's fetcher, treated as a bot block, not verified by me).

## Consolidated list of unverified, inferred, observed-only or docs-only claims in Part B

### Docs-only (no code ran; labelled in the lesson)
- B3: the Android API calls in the challenge solution were not compiled.
- B4: Dart primary constructors (Dart 3.13+) not run; the challenge's `AppThemePreference` and `RemoteTheme` Kotlin and Swift versions, and `AdhanPlayer.swift` in Swift 6 mode, not compiled.
- B10 and B11: `Dispatchers.Main`, `viewModelScope`, `repeatOnLifecycle`, Android-lifecycle Flow collection.
- B20: `@MainActor` (needs UIKit or SwiftUI).
- B21: SwiftUI `@State`, Combine `@Published`; KSP; a custom attached macro (needs a Swift package with SwiftSyntax); the `@Observable` expansion was dumped on macOS 15.8.1, not an iOS SDK.
- B22: Android SDK listener code and androidx `@Nullable` behaviour in the Kotlin compiler (from Android and Kotlin pages only).
- B23: UIKit and Flutter iOS code; `GeneratedPluginRegistrant.register(with:)` as the Swift name of `+registerWithRegistry:` is an inference (Verify badge); plugin sources not read.

### Inferred from API pages, not tested
- B9: "Dart has no Result type". B10 and B20: "a Dart Future has no cancel". B21: "Dart has no property-wrapper equivalent" (Verify badge). B17: "Dart and Kotlin need no capture list" (from the automatic-memory concept; no leak test). B18: copy-on-write tested on an array only; the book names strings, arrays and dictionaries, not sets.

### Observed with a tool version, not documented (stated in the lesson text as such, both languages)
- Swift 6.2.4: protocol-extension method not in the protocol runs its default through `any Greeter`; an associatedtype protocol used as a bare type is only a warning (B16); `invalid redeclaration` for a repeated extension member, Swift 6 rejecting a top-level `var` mutated from a function while Swift 5 accepts it (B17); Set and Dictionary order changing between runs, and the exact out-of-range fatal-error and exception texts (B18); `Result { try typedFn() }` needing `() throws(ParseError) -> Int`, task-group completion order, the Swift 5 versus Swift 6 data-race diagnostics (B20); wrapper and macro error texts, a wrapper argument naming a top-level `let` failing only in Swift 6 mode, and the `@Observable` expansion text (B21). B3, B13, B18 and B19 now also say, next to each crash message, that the text is not guaranteed and may change.
- B7 and B8: a Dart member beats an extension method; Kotlin has no collection-if; `listOf` cast plus `add` throws on the JVM; a Dart Iterable re-runs closures per read.
- B10: StateFlow conflation result `[12, 20, 22]` depends on scheduling.
- B22 and B23: every javac and clang message, the NullPointerException variable name with and without `-g` (OpenJDK 21.0.12.1), Swift's import of `initWithTitle:` as `init(title:)` and of `NSError **` as `throws` (only for `BOOL` and nullable-object returns; the `NSInteger` method kept its parameter), which clang warnings need `-Wall`.
- Dart `Enum.values.byName` and `asNameMap` behaviour (B15), exit status 132 for the Swift crash (platform specific).

### Concept rows carrying `verify` markers
- singleton (notes), state-flow (ios, notes), swift-async-stream (android), swift-argument-labels none, swift-entry-point (android, notes), swift-failable-init (flutter, android), swift-mutating (flutter, android), swift-some-any (flutter, android), swift-closure-capture (flutter, android), swift-value-semantics-collections (flutter, android), swift-typed-throws (notes), swift-task-group (flutter, android), swift-actor (flutter, android), swift-task-cancellation (flutter); plus the earlier planning-step rows with their own `verify` (camera-capture, biometric-auth, bluetooth-le, push-notifications, app-attestation, image-cache, http-cache, debugging-tools, crash-reporting, certificate-pinning).

### History claims not backed by an opened page
- B1: "Swift replaced Objective-C" was dropped as unsourced; the Android SDK 1.0 date is delegated to Part A. B22 and B23 make no date claim for Android's move to Kotlin or Swift replacing Objective-C.

### Repo facts (all read-only; counts drift)
- Snapshot keys carry the scan date 2026-11-12; prose repo facts in B13 to B23 name no counts. Facts read at commit c98f438 may have moved since (HEAD is later). Grep-based negatives ("no force unwrap", "no protocol declaration", "no async") can miss patterns, and the lessons word them as search results.
