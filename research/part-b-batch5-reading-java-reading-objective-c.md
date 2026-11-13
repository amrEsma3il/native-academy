# Part B batch 5 (fork part): reading-java (B22) and reading-objective-c (B23)

Date: 2026-11-12. Toolchain: javac 21.0.12.1 (OpenJDK 21), kotlinc 2.3.20 on Java 21, Dart 3.12.2, Swift 6.2.4 (`-swift-version 5` and `6`), Apple clang 17.0.0 (clang-1700.6.4.2) with `-fobjc-arc -framework Foundation`. Scratchpad: `.../scratchpad/b22/` and `.../scratchpad/b23/`.

## Sources opened (2026-11-12)

| Source | Used for |
|---|---|
| https://docs.oracle.com/javase/tutorial/java/javaOO/anonymousclasses.html | anonymous class definition; capture of final or effectively final locals |
| https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html | functional interface, lambda as short form |
| https://docs.oracle.com/javase/tutorial/essential/exceptions/catchOrDeclare.html | checked exceptions, Catch or Specify, which exceptions are unchecked |
| https://docs.oracle.com/javase/tutorial/java/generics/erasure.html | type erasure rules and the "no runtime overhead" sentence |
| https://docs.oracle.com/javase/tutorial/java/annotations/basics.html | annotation format, `@Override` |
| https://openjdk.org/jeps/358 | Helpful NullPointerExceptions, delivered in release 14 |
| https://kotlinlang.org/docs/java-interop.html | interop sentence, synthetic properties, platform types, nullability annotations, unchecked exceptions, SAM conversions |
| https://developer.android.com/reference/androidx/annotation/Nullable | definition of `@Nullable` (page text only; no Android code compiled) |
| https://dart.dev/language/generics | Dart generic types are reified |
| Apple archive, Programming with Objective-C: Introduction, Defining Classes, Working with Objects, Encapsulating Data, Working with Blocks, Working with Protocols, Customizing Existing Classes (developer.apple.com/library/archive/.../ProgrammingWithObjectiveC/...) | superset of C, .h/.m, no named arguments, nil messaging, property attributes (nonatomic, readonly, copy, weak), blocks, protocols and weak delegates, categories |
| Apple archive, Error Handling Programming Guide: Creating and Returning NSError Objects | NSError out-parameter, direct NO and indirect NSError |
| Apple archive, Transitioning to ARC Release Notes | ARC definition, weak references |
| https://developer.apple.com/documentation/swift/designating-nullability-in-objective-c-apis (DocC JSON) | nonnull, nullable, unannotated imported as implicitly unwrapped, NS_ASSUME_NONNULL regions |
| https://developer.apple.com/documentation/swift/importing-objective-c-into-swift (DocC JSON) | bridging header sentence |

Not found: a page that states the Swift renaming of selectors (`initWithTitle:` to `init(title:)`) or the `NSError **` to `throws` import rule, and when Android moved to Kotlin or Swift replaced Objective-C. The lessons say so and mark the first two with `<Verify />`.

## Snippets compiled and run (output pasted into the lessons)

B22: `Lab.java` (javac + java), `Lab.kt` (kotlinc + java), `lab.dart` (dart run): Java and Kotlin identical, Dart differs only on the erasure line. Probes `E1` to `E5` (unreported exception, `@Override` typo, `instanceof List<String>`, wrong list type, non-effectively-final capture) and `N1` (NullPointerException, with and without `-g`). `Counter.java` plus `use.kt` (Kotlin reading Java: synthetic properties, platform type, run-time NPE). `Predict.java`, `Core.java`/`Core.kt` (identical output), `Challenge.kt`.

B23: `Lab.m` (clang), `lab.swift` (Swift 5 and 6, identical), `lab.dart`: first seven lines identical. Probes `p1` to `p5` (nonnull warning, undeclared selector, unrecognized selector at run time, strong self in a block, nil in an array). Interop: `Legacy.h`, `Legacy.m`, `use.swift` linked with `Legacy.o` through `-import-objc-header` in both Swift modes (identical). `Predict.m`, `Core.m`/`core.swift` (identical in both modes), `Challenge.m`/`challenge.swift` (identical).

## Observed, not from docs (said as such in the lesson text)

- Every javac and clang message text and the run-time exception texts (they sit in blocks that say "not documented behaviour, not guaranteed strings, may change between versions").
- NullPointerException message with `<local2>` without `-g` and `"s"` with `-g` on OpenJDK 21.0.12.1.
- Swift import: `initWithTitle:` to `init(title:)`, `fetchWithCompletion:` to `fetch(completion:)`, `legacyCall:` to `legacyCall(_:)`; `BOOL` and nullable-object methods with `NSError **` became `throws`; the `NSInteger` method kept its `NSError **` parameter. Marked with `<Verify />`.
- clang `-Warc-retain-cycles` and `-Wnonnull` were seen with `-Wall` for `p4.m` and `p1.m`; `p5.m` warned without it. We make no claim about which warnings are on by default.

## Not verified or docs-only

- Android SDK listener code (`View.OnClickListener` and similar) and androidx `@Nullable` behaviour in the Kotlin compiler were not compiled; the `@Nullable` sentence is from the Android reference page and the Kotlin page only. The "callbacks usually look like this" sentence carries `<Verify />`.
- UIKit and Flutter iOS code were not compiled. `GeneratedPluginRegistrant.register(with:)` as the Swift name of `+registerWithRegistry:` is an inference (`<Verify />`).
- Plugin sources (the Android and iOS parts of adhan_engine) were not read.

## Repo facts (read-only, 2026-11-12; no counts)

- `git ls-files` shows no `.java`, `.m` or `.mm` file. The only tracked `.h` under `ios/` is `ios/Runner/Runner-Bridging-Header.h` with the single line `#import "GeneratedPluginRegistrant.h"`.
- Generated and ignored: `android/app/src/main/java/io/flutter/plugins/GeneratedPluginRegistrant.java` (ignored by `android/.gitignore`), `ios/Runner/GeneratedPluginRegistrant.h` and `.m` (ignored by `ios/.gitignore`, pattern `Runner/GeneratedPluginRegistrant.*`). `git status --ignored` marks them `!!`.
- Java file shape: `@Keep public final class`, `registerWith(@NonNull FlutterEngine)`, one try/catch per plugin with `Log.e(TAG, "Error registering plugin ...", e)`. ObjC shape: `NS_ASSUME_NONNULL_BEGIN` in the header, `+ (void)registerWithRegistry:(NSObject<FlutterPluginRegistry>*)registry` with one `[Plugin registerWithRegistrar:[registry registrarForPlugin:@"..."]]` per plugin.
- No existing RepoSnapshot key fits, so the lessons use read-only prose with no counts.

## Proposals (not added)

Concept ids: `java-checked-exception` (Oracle exceptions tutorial; Kotlin and Dart columns say "unchecked", sourced by the Kotlin java-interop page, Dart needs verify), `java-type-erasure` (Oracle generics tutorial; Dart reified from dart.dev generics), `java-platform-type` (Kotlin java-interop), `objc-message-send` (Apple Working with Objects, Defining Classes), `objc-nil-messaging` (Apple Working with Objects), `objc-nserror-out-parameter` (Apple Error Handling Guide; Swift throws column needs `verify: [ios, notes]`), `objc-nullability-annotations` (Apple DocC nullability page), `objc-block` (Apple Working with Blocks).
Snapshot keys: `android_generated_java` and `ios_generated_objc` (the generated, Git-ignored registrants and the single tracked bridging header; commands: `git ls-files | grep -E '\.(java|m|mm)$'`, `git ls-files ios | grep '\.h$'`, `git check-ignore -v` on the three generated paths).
