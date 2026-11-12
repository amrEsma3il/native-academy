# Part B batch 2: kotlin-flow-basics (B11) and swift-first-steps (B12)

verified_on: 2026-11-12. Lab files live in the session scratchpad `b11b12/` (kt/, dart/, sw/, err/, gen/).

## Claims and sources

| claim | status | URLs opened | verified_on |
|---|---|---|---|
| Cold flow re-runs its builder per collector; operators map/filter/take/transform; flowOn keeps context | verified (run) + docs | kotlinlang.org/docs/coroutines-flow.html (docs/flow.html only redirected) | 2026-11-12 |
| StateFlow: value/update, equality conflation; SharedFlow no replay loses early emissions; stateIn | verified (run, kotlinx-coroutines-core-jvm 1.11.0) | kotlinlang.org/docs/coroutines-flow.html | 2026-11-12 |
| Android lifecycle-aware collection | docs-only (not run, no device) | labelled in a verify callout | 2026-11-12 |
| Dart single-subscription vs broadcast stream, `Bad state: Stream has already been listened to.` | verified (run, Dart 3.12.2) | none (run output) | 2026-11-12 |
| bloc 9.2.1 Cubit.emit ignores equal state; flutter_bloc 9.1.1 BlocBuilder initial state is bloc.state | verified from local pub-cache source (versions match pubspec.lock) | local files | 2026-11-12 |
| Swift AsyncStream / for await | verified (run, Swift 5 and 6 modes) | Apple DocC pages, cited by human URL | 2026-11-12 |
| let/var, argument labels vs parameter names, `_`, tuples | verified (run) + docs | docs.swift.org The Basics, Functions | 2026-11-12 |
| if/switch expressions: SE-0380, Implemented (Swift 5.9) | verified from proposal | github.com/swiftlang/swift-evolution SE-0380 | 2026-11-12 |
| One entry point per program; `@main` in single file needs -parse-as-library | verified (run) + docs | docs.swift.org Declarations / Attributes | 2026-11-12 |
| Repo: AppDelegate.swift `@main` line 7, `static let adhanTopUpTask` line 11 | read-only check, may drift | local repo | 2026-11-12 |

## Snippets run

| snippet | command | result |
|---|---|---|
| Kotlin FlowLab / CollectErr / ThemeHolder | kotlinc 2.3.20 `-d out`, then java -cp out:kotlin-stdlib.jar:coroutines jar | pass (CollectErr: expected compile error captured) |
| Dart stream_lab / theme_holder | dart run | pass (stream-reuse error captured as expected) |
| Swift flow_lab | swiftc -swift-version 5 and 6, then run | pass both |
| B12 countdown.dart / Countdown.kt / countdown.swift | dart run; kotlinc + java; swiftc v5 and v6 | pass; 12-line outputs identical (diff) |
| err/calls.swift (3 bad calls) | swiftc | fail as intended: missing argument label, extra argument, must precede |
| err/nodefault.swift | swiftc | fail as intended: switch must be exhaustive |
| err/ifmulti.swift | swiftc | fail as intended: non-expression branch |
| err/WhenInt.kt | kotlinc | fail as intended (exit 1): when must be exhaustive |
| err/reassign.dart, Reassign.kt, sw/err_let.swift | dart / kotlinc / swiftc | fail as intended (const reassign) |
| sw/main_attr.swift, main_mix.swift | swiftc, with and without -parse-as-library | attr alone fails, passes with flag; mixed fails both ways |
| MDX compile | mdxc.mjs on the 4 files | OK x4 |
| `node scripts/check-all.mjs parity placeholders bidi content` | | placeholders, bidi, content pass; parity fails only on other forks' `kotlin-errors` (en only) |
