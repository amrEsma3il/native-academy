# Part B batch 5: swift-property-wrappers-macros (B21)

Date: 2026-11-12. Toolchain: Dart 3.12.2, kotlinc 2.3.20 on Java 21, Swift 6.2.4 (swiftc `-swift-version 5` and `6`), macOS 15.8.1 with SDK 26.2. Scratchpad: `.../scratchpad/b21/`.

## Sources opened (2026-11-12)

| Source | Used for |
|---|---|
| Swift book, Properties (DocC JSON, https://docs.swift.org/swift-book/documentation/the-swift-programming-language/properties/) | property wrapper definition ("adds a layer of separation..."), `wrappedValue`, projected value starts with `$`, lazy stored property, `willSet`/`didSet` |
| Swift book, Attributes (.../attributes/) | `propertyWrapper` creates a custom attribute with the type's name; allowed on a local stored variable; not on computed variables, globals or constants; `attached` macro roles |
| Swift book, Macros (.../macros/) | macros transform source at compile time; expansion is additive; freestanding `#` and attached `@`; declaration and implementation are separate; the implementation uses SwiftSyntax |
| Apple, Observable() macro (DocC JSON, https://developer.apple.com/documentation/observation/observable()) | attached roles member, memberAttribute, extension; adds observation support and Observable conformance |
| Apple, SwiftUI State (https://developer.apple.com/documentation/swiftui/state) | "A property wrapper type that can read and write a value managed by SwiftUI" (docs-only) |
| Apple, Combine Published (https://developer.apple.com/documentation/combine/published) | publishes a property marked with the attribute; `$temperature` used with `sink` (docs-only) |
| Kotlin, Delegated properties (https://kotlinlang.org/docs/delegated-properties.html) | `by`, `getValue`/`setValue` operators, `lazy()`, `Delegates.observable` handler runs after the assignment |
| Kotlin, KSP overview (https://kotlinlang.org/docs/ksp-overview.html) | source code generation framework; most common use is generating code from annotations; Dagger, Moshi, Room named (docs-only) |
| Dart, Methods (https://dart.dev/language/methods) | getters and setters |
| Dart, Variables (https://dart.dev/language/variables) | `late` variable initialized at declaration runs its initializer on first use |
| Dart, Metadata (https://dart.dev/language/metadata) | custom annotations |
| Dart, build_runner (https://dart.dev/tools/build_runner) | builders are packages that use the Dart build system to generate output |

## Snippets compiled and run (all output pasted into the lesson)

- `wrap_lab.dart`, `WrapLab.kt`, `wrap_lab.swift`: identical 8 lines; Swift in modes 5 and 6.
- `Obs.kt` (`Delegates.observable`): `changed: 0 -> 3`, `changed: 3 -> 4`.
- `extras.swift` (by-hand desugaring, local-variable wrapper, `Trimmed` with self projection, `willSet`/`didSet`): identical in modes 5 and 6.
- Error probes `e1` to `e5` in both modes (messages quoted in the lesson with the "looked like this" wording).
- `free.swift` (`#function`, `#line`, `#file`): identical in both modes. `#warning` produced a warning and did not stop the build.
- `obs.swift` with `import Observation` and `@Observable`: compiled and ran in both modes (`Corolla true`); expansion dumped with `-Xfrontend -dump-macro-expansions` (macOS only, not iOS).
- `core.swift` and `core.kt`: `count: 7 hit the floor: 2` (Swift in both modes).
- `challenge.swift` and `challenge.kt`: Swift first version failed in Swift 6 mode (see below); fixed version passes in both modes.

## Observed with Swift 6.2.4, not documented Apple behaviour (stated in the lesson text)

- Error and warning texts: `property wrapper type 'NoValue' does not contain a non-static property named 'wrappedValue' [#PropertyWrappers]`; `cannot assign to property: '$volume' is immutable`; `property wrapper can only be applied to a 'var'`; `no macro named 'stringify'`; `unknown attribute 'Observable'`; `main actor-isolated default value in a nonisolated context`.
- A wrapper argument that referred to a top-level `let` store compiled in Swift 5 mode and failed in Swift 6 mode.
- The `@Observable` expansion text (format and helper names are compiler output).

## Not verified / limits

- "Dart has no property-wrapper equivalent" is our reading of the Dart pages (shown with a verify badge in the lesson); no page states the absence.
- SwiftUI `@State`, Combine `@Published` and UIKit/SwiftUI integration: documentation only, nothing run.
- KSP and a custom attached macro (needs a Swift package with a macro target and SwiftSyntax): documentation only, not built.
- The `@Observable` expansion was dumped on macOS 15.8.1 with the macOS SDK, not an iOS SDK.
- Repo facts (read 2026-11-12, no counts): no wrapper, `@State`, `@Published`, `@Observable` or SwiftUI/Combine import in `ios/Runner/AppDelegate.swift` and `ios/Runner/Adhan`; no `by lazy`, `by Delegates`, `lateinit`, `ksp` or `kapt` in the Android native sources and Gradle files searched; `build_runner` and `hive_generator` in `pubspec.yaml` dev_dependencies; generated `part` files exist in `lib/`. Measured with `git grep -nE '@State|@Published|@propertyWrapper|@Observable|@ObservedObject|@Binding|SwiftUI|import Combine' -- ios/Runner/AppDelegate.swift ios/Runner/Adhan` (0 hits) and `git grep -nE 'by lazy|by Delegates|lateinit|ksp|kapt' -- android/app/src/main android/app/build.gradle.kts android/settings.gradle.kts` (0 hits).

## Proposals (not added)

Concept ids:
- `swift-property-wrapper` (area state; Swift book Properties and Attributes; Kotlin delegated properties; Dart methods; the Dart column needs `verify: [flutter]`).
- `swift-projected-value` (area state; Swift book Properties).
- `swift-macro` (area build; Swift book Macros, Apple Observable(); Kotlin KSP and Dart build_runner columns from the pages opened).
- `swift-lazy-property` (area state; Swift book Properties, Kotlin lazy, Dart late variables).

Snapshot keys:
- `ios_wrapper_macro_usage`: no wrapper, `@State`, `@Published`, `@Observable` or SwiftUI/Combine import in the tracked iOS Swift files (command above).
- `dart_generated_code_usage`: `build_runner` and `hive_generator` in dev_dependencies and the number of files with `part '*.g.dart'` or `part '*.freezed.dart'` (measure with `git grep -lE "^part '.*\.(g|freezed)\.dart'" lib | wc -l`; it printed 10 when read, which drifts).
