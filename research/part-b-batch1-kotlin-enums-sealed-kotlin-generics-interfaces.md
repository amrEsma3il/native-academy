# Part B batch 1: B5 kotlin-enums-sealed and B6 kotlin-generics-interfaces

verified_on 2026-11-07. Scratch work: `<scratchpad>/b5b6/` (`b5/`, `b6/` source files, `cap/` captured outputs, `pages/` fetched doc text). Every code block and every output in the lessons is inserted by script from those files, so lesson text equals what ran.

Toolchain: Dart 3.12.2 (`dart run`), kotlinc 2.3.20 on JRE 21.0.12 (`~/tools/kotlinc/bin/kotlinc file.kt -d out`, then `java -cp out:~/tools/kotlinc/lib/kotlin-stdlib.jar <Name>Kt`), swiftc 6.2.4 (full `swiftc -swift-version 5|6 file.swift -o bin`, then run; D-025).

## Snippets run

| Lesson | File | Command | Result |
|---|---|---|---|
| B5 | dart/state_lab.dart | `dart run` | pass: 3 Prayer lines, `fajr`, `3`, `spinner`, `list of 2: a, b`, `error: offline` |
| B5 | kt/StateLab.kt | kotlinc, java | pass: same plus `FAJR` |
| B5 | sw/state_lab.swift | swiftc -swift-version 5 and 6, run | pass; the two binaries print identical output (diff empty) |
| B5 | dart/missing_branch.dart | `dart run` | expected compile error: not exhaustively matched, `Failure()` |
| B5 | kt/MissingBranch.kt | kotlinc | expected error: `'when' expression must be exhaustive. Add the 'is Failure' branch or an 'else' branch.` |
| B5 | sw/missing_case.swift | swiftc -swift-version 6 (and 5) | expected error: `switch must be exhaustive`, note `add missing case: '.failure(_)'`; mode 5 printed the same |
| B5 | kt/StatementWhen.kt | kotlinc | expected error (a `when` statement on a sealed value is also exhaustive-checked) |
| B5 | kt/EnumWhen.kt, dart/enum_switch_missing.dart | kotlinc, dart run | expected errors naming `MAGHRIB` / `Prayer.maghrib` |
| B5 | kt/ElseHides.kt | kotlinc, java | pass (compiles): prints `something else` for the new `Empty` state |
| B5 | kt/AddEmpty.kt, dart/add_empty.dart, sw/add_empty.swift | each compiler | expected errors naming `Empty` / `.empty` |
| B5 | kt/HadithState.kt, dart/hadith_state.dart | kotlinc+java, dart run | pass: `start, loading, 2 hadiths, error: offline, bukhari 50%`; Kotlin data class equality printed `true` |
| B6 | kt/ContractLab.kt | kotlinc, java | pass |
| B6 | dart/contract_lab.dart | `dart run` | pass; last line is the real runtime `type 'int' is not a subtype of type 'String' of 'value'` |
| B6 | sw/contract_lab.swift | swiftc 5 and 6, run | pass, identical |
| B6 | kt/BoundError.kt, dart/bound_error.dart, sw/bound_error.swift | each | expected compile errors (bound violated) |
| B6 | kt/InvarianceError.kt | kotlinc | expected error `initializer type mismatch: expected 'Cell<Any>', actual 'Cell<String>'` |
| B6 | kt/Delegation.kt, kt/DelegationFixed.kt | kotlinc, java | pass: first version prints no `all() called` for `first()`; the fixed one does |
| B6 | kt/PortFake.kt, dart/port_fake.dart, sw/port_fake.swift (5 and 6) | each | pass, identical three lines |

Not run: nothing in these two lessons is docs-only (no Android or iOS framework code).

## Claims and sources (all pages opened; Swift book read as DocC JSON, cited by the human URL)

| Claim | Status | Sources |
|---|---|---|
| Kotlin enum classes represent a fixed set of values; each is an enum constant behaving like a singleton, with properties and functions; if cases hold different data or structure use sealed classes or interfaces; `entries` exists; a `when` using all constants needs no `else` | confirmed | https://kotlinlang.org/docs/enum-classes.html |
| Sealed: direct subclasses known at compile time; none outside the module and package; same-package rule; no `else` needed in `when` | confirmed | https://kotlinlang.org/docs/sealed-classes.html |
| `data object`: `toString()` returns the name; generates equals/hashCode | confirmed | https://kotlinlang.org/docs/object-declarations.html |
| Dart enhanced enums: fields, methods, const constructors, "limited to a fixed number of known constant instances", language version 2.17; all enums extend `Enum` and are sealed; `values` | confirmed | https://dart.dev/language/enums |
| Dart `sealed`: prevents extending or implementing outside its library, compiler aware of direct subtypes; class modifiers need language version 3.0; `interface` can be implemented but not extended outside its library | confirmed | https://dart.dev/language/class-modifiers |
| Dart exhaustiveness checking reports a compile-time error; enums and sealed types are enumerable | confirmed | https://dart.dev/language/branches |
| Swift: a switch on an enum must be exhaustive; cases can store associated values | confirmed | https://docs.swift.org/swift-book/documentation/the-swift-programming-language/enumerations/ |
| Kotlin interfaces: can have method bodies; cannot store state; properties abstract or with accessors | confirmed | https://kotlinlang.org/docs/interfaces.html |
| Kotlin declaration-site variance, `out`, no Java wildcards | confirmed | https://kotlinlang.org/docs/generics.html |
| Kotlin functional (SAM) interface: one abstract member, several non-abstract allowed, lambda conversion | confirmed | https://kotlinlang.org/docs/fun-interfaces.html |
| Kotlin delegation by `by`; overridden members are not called from the delegate's members | confirmed (and reproduced) | https://kotlinlang.org/docs/delegation.html |
| Dart implicit interfaces; `implements` provides the API | confirmed | https://dart.dev/language/classes |
| Dart generics are reified; bound with `extends` | confirmed | https://dart.dev/language/generics |
| A `List<MaineCoon>` may be assigned to a `List<Cat>` (so generics are covariant); Dart combines static checks and runtime checks | confirmed | https://dart.dev/language/type-system |
| That adding a wrong element to such a list fails at run time with `type 'int' is not a subtype of type 'String' of 'value'` | observed by running (the exact message is not on the page) | lab output |
| `mixin class` needs language version 3.0; typedef is a type alias | confirmed | https://dart.dev/language/mixins , https://dart.dev/language/typedefs |
| Swift protocol is a blueprint; default implementations through protocol extensions; type constraints | confirmed | https://docs.swift.org/swift-book/documentation/the-swift-programming-language/protocols/ , .../generics/ |

Repo facts (read-only, grep, 2026-11-07): 11 files declare a top-level `sealed class` (the `*Effect` types, e.g. `lib/features/radio_stream_channels/business_logic/radio_state.dart:4`); `HadithState` is `abstract class` in `lib/features/7adis/business_logic/a7adiths_state.dart`, read with `is` checks in `lib/features/7adis/presentation/view/a7adith_screen.dart` (lines 23, 33, 46, 161); `switch (state.effect)` with `case null` in `radio_screen.dart:26`; 58 top-level `enum` declarations outside the generated Quran database, `.g.dart`, `.freezed.dart` and l10n files; `lib/core/ports/` has 11 files; 20 `abstract interface class` declarations in `lib/`; `TafseerCubit implements TafseerAyahPort` (`tafseer_cubit.dart:12`); one top-level `mixin`; bounded generic `T pick<T extends Enum>` in `lib/features/calender/models/calendar_entry.dart:106`. These counts drift, so the lessons say "checked on 2026-11-07, counts may drift" and do not use RepoSnapshot (no snapshot keys exist for them).

## Unverified or docs-only
- None of the language claims is unverified. The Swift tabs are deliberately short (B12 to B21 teach Swift).
- The Kotlin port in B6 challenge-1 is synchronous on purpose; the real port is `Future<bool>`, and the lesson says so.

## Proposals for the parent (not done by this fork)
- Optional repo-snapshot keys: `state_modelling` (HadithState abstract + `is` chain; 11 sealed effect classes; 58 enums) and `interface_ports` (11 port files, 20 `abstract interface class`), so the facts could be shown with RepoSnapshot.
- No new concept ids needed (B5 uses `immutable-state-model` and `typed-failure`, B6 uses `dependency-injection`; their `lessonSlug` values point at B4, B9 and C20, not at these lessons).
- `curriculum.yaml`: set B5 and B6 to `done` (the frontmatter check currently fails only on "planned").
- Deviation from the template: the section "Flutter vs Android vs iOS" is "Dart vs Kotlin vs Swift" (ar: "Dart مقابل Kotlin مقابل Swift"), as instructed; `ConceptTable` is kept because the content check requires it, using the closest existing concept rows.
