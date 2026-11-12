# Part B batch 2: B9 kotlin-errors, B10 kotlin-coroutines-basics (verified_on 2026-11-12)

## Checks run
- node scripts/check-all.mjs parity placeholders bidi content: pass (all 4 checks).
- @mdx-js/mdx compile of ar+en for both lessons: pass.
- Every snippet run: Dart 3.12.2 (dart run); Kotlin kotlinc 2.3.20 + JRE 21 (+ kotlinx-coroutines-core-jvm 1.11.0, SHA-1 3d57dc67...f4f4b79 verified); Swift 6.2.4 in -swift-version 5 and 6. One deliberate Kotlin compile error captured (suspend called from plain main).

## Sources
- Kotlin: exceptions, coroutines-basics, composing-suspending-functions, coroutines-cancellation, exception-handling; kotlinx.coroutines API pages (Dispatchers.IO/Main, coroutineScope).
- Dart: concurrency, Future.wait, Isolate.run API. Swift: Concurrency chapter, Task docs. Android: lifecycle-aware coroutine scopes.

## Unverified / docs-only
- Dispatchers.Main, viewModelScope, repeatOnLifecycle: docs-only.
- "Future has no cancel": inferred from the Future API page.
- "Dart has no Result type": inferred from library pages.

## Proposed
- Concept ids: typed-failure (existing), async-await (existing). Repo facts (counts of Future.wait, Isolate, kotlinx.coroutines imports) read-only on 2026-11-12; parent to turn into snapshot keys.
- Deviation: section named "Dart vs Kotlin vs Swift"; appliesTo keys flutter/android/ios kept.
