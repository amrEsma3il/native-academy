# Part B batch 1: B3 kotlin-null-safety and B4 kotlin-classes-data-objects

Task: lessons `languages/kotlin-null-safety` and `languages/kotlin-classes-data-objects`, each as an ar + en pair. Verified on 2026-11-07. Toolchain: Dart 3.12.2, kotlinc 2.3.20 with JRE 21, swiftc 6.2.4 (compiled with `-swift-version 5` and `6`).
Lab sources, raw outputs and fetched source texts live in the session scratchpad (`scratchpad b3b4` = scratchpad `b3b4/`), not in the repo.

## 1. Sources

| Lesson | Claim | Status | URLs opened | verified_on |
|---|---|---|---|---|
| B3 | Kotlin types are non-null by default; `T?` allows null; `?.`, `?:`, `!!`, `let`, `Nothing`, smart casts | confirmed (text in `scratchpad b3b4/k_null.txt`, `k_cast.txt`, `k_exc.txt`) | https://kotlinlang.org/docs/null-safety.html ; https://kotlinlang.org/docs/typecasts.html ; https://kotlinlang.org/docs/exceptions.html | 2026-11-07 |
| B3 | `lateinit` semantics and the `UninitializedPropertyAccessException` message | confirmed by running (`scratchpad b3b4/out/b3_kotlin.txt`) and docs | https://kotlinlang.org/docs/properties.html | 2026-11-07 |
| B3 | Platform types from Java | confirmed (`scratchpad b3b4/k_java.txt`) and by running `b3/jv` | https://kotlinlang.org/docs/java-interop.html | 2026-11-07 |
| B3 | Dart sound null safety, type promotion and its limits | confirmed (`scratchpad b3b4/d_null.txt`, `d_nullintro.txt`) | https://dart.dev/null-safety ; https://dart.dev/null-safety/understanding-null-safety ; https://dart.dev/language/variables | 2026-11-07 |
| B3 | Swift optionals: `if let`, `guard let`, `??`, crash on `!` | confirmed by compiling and running (`b3/sw`), docs in `scratchpad b3b4/sw_*.txt` | https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/ | 2026-11-07 |
| B3 | Dart `_TypeError` runtime class name | docs-only / not asserted; lesson avoids relying on it | n/a | n/a |
| B4 | Primary constructors, properties, `field`, `init` | confirmed (`scratchpad b3b4/k_classes.txt`, `k_props.txt`) | https://kotlinlang.org/docs/classes.html ; https://kotlinlang.org/docs/properties.html | 2026-11-07 |
| B4 | Data class generated members and the constructor-only rule | confirmed (`scratchpad b3b4/k_data.txt`) and by running `BodyProp.kt` | https://kotlinlang.org/docs/data-classes.html | 2026-11-07 |
| B4 | `object` lazy init, `companion object` | confirmed (`scratchpad b3b4/k_object.txt`) and by running | https://kotlinlang.org/docs/object-declarations.html | 2026-11-07 |
| B4 | Visibility modifiers (`public` default, `internal` per module) | confirmed (`scratchpad b3b4/k_vis.txt`) and by compiler errors | https://kotlinlang.org/docs/visibility-modifiers.html | 2026-11-07 |
| B4 | Final by default, `open` | confirmed (`scratchpad b3b4/k_inh.txt`) and by compiler error | https://kotlinlang.org/docs/inheritance.html | 2026-11-07 |
| B4 | Dart constructors, records, libraries, class modifiers | confirmed (`scratchpad b3b4/d_ctors.txt`, `d_records.txt`, `d_libs.txt`, `d_mods.txt`, `d_classes.txt`) | https://dart.dev/language/constructors ; https://dart.dev/language/records ; https://dart.dev/language/libraries ; https://dart.dev/language/class-modifiers | 2026-11-07 |
| B4 | Dart primary constructors need language version 3.13 | docs-only (`scratchpad b3b4/d_prim.txt`); not run on 3.12.2 | https://dart.dev/language/primary-constructors | 2026-11-07 |
| B4 | Swift structs: memberwise init, synthesized Equatable; access control | confirmed by compiling; docs in `scratchpad b3b4/sw_cs.txt`, `sw_eq.txt`, `sw_ac.txt`, `sw_props.txt` | https://docs.swift.org/swift-book/documentation/the-swift-programming-language/classesandstructures/ ; https://docs.swift.org/swift-book/documentation/the-swift-programming-language/accesscontrol/ (Apple/Swift pages read as DocC JSON, cited by human URL) | 2026-11-07 |
| B4 | Swift 6 rejects mutable `static let shared` singleton; Swift 5 accepts | confirmed by real compile in both modes | n/a | 2026-11-07 |
| B4 | Repo facts: ThemeState, DioClient, AdhanPlayer | read-only reads of `lib/config/theme/business_logic/theme_cubit.dart`, `lib/core/network/dio_client.dart`, `ios/Runner/Adhan/AdhanPlayer.swift` | n/a | 2026-11-07 |
| B3 | Repo facts: nullable use and `late` | read-only excerpts (`b3/repo_dart.txt`, `repo_kt.txt`, `repo_sw.txt`) | n/a | 2026-11-07 |

## 2. Snippets compiled or run

| Lesson | Snippet | Command | Result | Raw output |
|---|---|---|---|---|
| B3 | Dart `null_lab.dart`, `smart.dart`, `describe.dart` | `dart run <file>` | pass | `out/b3_dart.txt`, `b3_describe_dart.txt` |
| B3 | Dart `bad.dart` (promotion failure) | `dart analyze bad.dart` | expected error shown | in lesson |
| B3 | Kotlin `NullLab.kt`, `smart.kt`, `Describe.kt` | `kotlinc F.kt -d out` then `java -cp out:$HOME/tools/kotlinc/lib/kotlin-stdlib.jar FKt` | pass | `out/b3_kotlin.txt`, `b3_describe_kotlin.txt` |
| B3 | Kotlin `bad.kt`, `bad_nullable.kt` | `kotlinc` | expected compile errors, real text quoted | in lesson |
| B3 | Kotlin platform types (`b3/jv`) | `kotlinc` + `java` | pass | `out/b3_platform.txt` |
| B3 | Swift `null_lab.swift` | `swiftc -swift-version 5` and `-swift-version 6`, then run | pass in both modes | `out/b3_swift.txt` |
| B3 | Swift `crash.swift` (`!` on nil) | compile and run | runtime trap as shown | `b3/sw/crash.out` |
| B4 | Dart `classes_lab.dart` + `secret_lib.dart` | `dart run classes_lab.dart` | pass | `out/b4_dart.txt` |
| B4 | Dart `private_bad.dart` | `dart analyze` | expected error shown | in lesson |
| B4 | Dart `primary_ctor.dart` | not run (language 3.13) | docs-only | n/a |
| B4 | Kotlin `ClassesLab.kt` | `kotlinc` + `java ... ClassesLabKt` | pass | `out/b4_kotlin.txt` |
| B4 | Kotlin `BodyProp.kt` | same, `BodyPropKt` | pass | `out/b4_bodyprop.txt` |
| B4 | Kotlin `mod/Lib.kt` + `mod/App.kt` | `kotlinc Lib.kt -module-name lib`, then `kotlinc App.kt -cp libout -module-name app` | expected `internal` error | in lesson |
| B4 | Kotlin `bad.kt` (private and final errors); `ok_open.kt` | `kotlinc` | expected errors; fix compiles | in lesson |
| B4 | Kotlin task solutions `t/Point.kt`, `Port.kt`, `Outside.kt` | `kotlinc` + `java` | pass (Outside expected error) | `t/` |
| B4 | Swift `classes_lab.swift` (immutable Sendable Registry) | `swiftc -swift-version 5` and `6`, run | pass in both modes | `out/b4_swift.txt` |
| B4 | Swift `classes_lab_swift6err.swift` (mutable singleton) | `swiftc -swift-version 6` | expected error `static property 'shared' is not concurrency-safe ...`; compiles with `-swift-version 5` | `sw/err5` |
| B4 | Swift `bad.swift` | `swiftc` | expected access-control errors shown | in lesson |

## 3. Checks

- `node scripts/check-all.mjs parity placeholders bidi`: pass (all 3).
- `@mdx-js/mdx` compile of all four files: pass.
- Not run (forbidden for forks): `npm run build/check/test`, dev server.

## 4. Unverified or docs-only

- Dart primary constructors (language 3.13): docs only.
- B3 challenge solution Android API calls: not compiled.
- App types in B4 challenge (`AppThemePreference`, `RemoteTheme`): not compiled in Kotlin or Swift.
- `AdhanPlayer.swift` was not compiled in Swift 6 mode; lesson says so in a callout.
- Compiler error wording is tied to kotlinc 2.3.20, Dart 3.12.2, swiftc 6.2.4.
