# Part B batch 2: kotlin-extensions-lambdas (B7) and kotlin-collections (B8)

verified_on: 2026-11-12. Toolchain: Dart 3.12.2, kotlinc 2.3.20 on JRE 21, Swift 6.2.4 (each Swift file compiled with -swift-version 5 and 6).

## B7 sources (opened pages)
- Kotlin: extensions, lambdas (higher-order functions), scope functions, inline functions.
- Dart: extension methods, extension types, functions, operators.
- Swift book: Closures, Extensions.
Quotes corrected to exact wording (Kotlin "useful when working with third-party libraries you can't modify directly"; Swift closures "similar to closures, anonymous functions, lambdas, and blocks in other programming languages").

## B8 sources (opened pages)
- Kotlin: collections-overview, sequences.
- Dart: collections, iterables, functions (generators).
- Swift book: Collection Types; Apple docs: LazySequenceProtocol.

## Snippets run (all pass)
B7: ExtLab, ExtPrivate (expected compile error), LambdaLab, LambdaErr (expected compile error), ScopeLab, ArabicNums; Dart ext_lab, lambda_lab, cascade, priv/main (expected error); Swift lab, ext, scope, priv (expected error).
B8: CollLab, SeqLab, CollErr (expected compile error), Queue (Kotlin); coll_lab, lazy, coll_err, queue (Dart); coll, lazy, coll_err (Swift, both modes).
Captured outputs: scratchpad b7b8/cap/*.

## Observed, not documented (unverified against docs)
- Dart: a member beats an extension method (observed).
- Kotlin has no collection-if (observed via buildList).
- listOf cast + add throws UnsupportedOperationException on the JVM (observed; the lesson says not to rely on it).
- Dart Iterable re-runs closures per read (observed).

## Repo facts (read-only, 2026-11-12)
player_body_layout.dart `slots.fold<double>`; unified_audio_handler.dart `List.unmodifiable(items)`; app_colors.dart `Map.unmodifiable(_colors)`; 97 `.toList()` calls; 18 lines starting with a spread.
