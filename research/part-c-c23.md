---
verified_on: 2026-11-19
---

# Part C, C23 `android/networking-ktor-serialization` (2026-11-19)

Repo reads were read-only at HEAD `53fe292` on `v3` (`git grep` and `git show`), not the working tree, which had the owner's unrelated uncommitted edits (none read or relied on). Counts and commands are in the snapshot key `json_models_usage`. Nothing was written outside `_study/native-academy/` and the scratchpad; no Flutter or Gradle command ran in the repo.

## Pages opened (cited only these, final URLs; all HTTP 200, 0 redirects, fetched 2026-11-19)

- ktor.io/docs/: client-create-and-configure, client-engines, client-serialization, client-timeout, client-request-retry, client-bearer-auth, client-logging, client-testing, client-responses, client-requests (all `.html`).
- kotlinlang.org/docs/: serialization, serialization-json-configuration, serialization-configure-json-serialization, serialization-polymorphism, serialization-create-and-use-serializers, serialization-customization-options, serialization-json-elements, serialization-transform-json, serialization-json-io-sources, serialization-serialize-builtin-types, multiplatform (all `.html`).
- lysine.dev/retrofit/ and github.com/lysine-dev/retrofit/tree/trunk/retrofit-converters/kotlinx-serialization (README read through raw).
- pub.dev/packages/{dio, json_serializable, json_annotation, freezed}; dart.dev/libraries/serialization/json.
- developer.android.com/privacy-and-security/security-config; developer.android.com/reference/android/security/NetworkSecurityPolicy.
- developer.apple.com/documentation/swift/decodingerror, swift/codable, foundation/jsondecoder, foundation/jsondecoder/keydecodingstrategy-swift.enum (DocC JSON, cited by human URL).

**404 or redirect, not cited:** ktor.io `client-retry.html` (meta-refresh to `client-request-retry.html`), `client-http-timeout.html` (404); kotlinlang.org `serialization-custom-serializers.html` and `serialization-formats.html` (404); GitHub `Kotlin/kotlinx.serialization/blob/master/docs/*.md` (stubs saying "moved to kotlinlang.org"); developer.android.com `privacy-and-security/risks/cleartext` (404).

## Versions chosen (newest stable at least 14 days old on 2026-11-19)

| Library | Chosen | Date | Note |
|---|---|---|---|
| Ktor | 3.6.1 | 2026-10-29 | |
| kotlinx-serialization-json | 1.12.0 | 2026-10-19 | 1.13.0 (2026-11-11) skipped, too new |
| serialization compiler plugin / Kotlin | 2.3.20 | | |
| converter-kotlinx-serialization | 3.0.0 | 2025-05-15 | same release as Retrofit 3.0.0 |
| json_serializable | 6.15.2 | 2026-10-20 | |
| freezed / freezed_annotation | 3.2.5 / 3.1.0 | | freezed 4.x needs Dart 3.13, Dart here is 3.12.2 |
| dio | 5.11.1 | 2026-09-04 | |
| json_annotation / build_runner | 4.12.0 / 2.15.1 | | |

Resolved by Gradle (dependency report): `ktor-client-okhttp` 3.6.1 brings okhttp 5.5.1 (Retrofit's declared 4.12.0 resolves to 5.5.1); kotlinx-coroutines 1.11.0 (declared 1.10.2); kotlin-stdlib 2.4.10 (plugin 2.3.20); serialization-core 1.12.0. Toolchain as C22: Gradle 9.7.1, AGP 9.2.1, JDK 21, compileSdk 37.

## Real (run or built)

- Android lab (scratch Gradle project, flavors `strict` and `open`) on the Android 17 emulator, every adb with `-s emulator-5554`, local Python mock server at `10.0.2.2`, fake tokens only. Eleven scenario groups: matrix (13 decode inputs plus encoding, polymorphism, custom serializers), engines, bodies, timeouts, retry, auth, logging, stream, post, retrofit, share.
- Nine MockEngine JVM tests passed.
- Dart twin (`dart run`, same server), `dart analyze` clean. Swift twin: one `swiftc` file on a macOS 15 host, type-checked with `-swift-version 6` (a host tool, not an iPhone; ATS not exercised).
- Findings stated in the lesson: unknown key breaks default Json; `"41"` accepted for Int; `coerceInputValues` does not rescue null without default; `json()` default instance has `encodeDefaults` and `isLenient`; JSON labelled `text/plain` refused by Ktor but accepted by Retrofit, Dio (as String) and URLSession; CIO ignores the cleartext rule while the OkHttp engine honors it; retry installed before timeout gives 3 requests versus 1; retry replays a POST; bearer refresh is single flight; serialization exceptions are not IOExceptions; one OkHttpClient shared by Ktor and Retrofit used one socket.

## Docs only (marked with `<Verify />` or in the "not verified" callout)

Kotlin Multiplatform and the Darwin engine; a real `ConnectTimeoutException`; TLS, HTTP/2, WebSockets; R8 and ProGuard rules; the Android engine and other engines; Dio adapters; `LogLevel.ALL` and `Logger.DEFAULT` with SLF4J; large downloads; other serialization formats; JSONDecoder on other OS versions; 1.13.0 and Ktor releases after 3.6.1; the condensed combined client in the Android tab (its parts ran separately).

## Open issues and notes

- Timings on the loaded emulator are ordering evidence, not benchmarks; the first OkHttp-engine timeout call included cold start (3.7 s).
- The CIO cleartext result is a lab observation backed by the NetworkSecurityPolicy reference page ("best effort").
- The Swift trailing-comma acceptance is specific to the macOS 15 host.
- Counts in `json_models_usage` (jsonDecode on 16 lines in 12 files) come from different greps than the C22 key `network_client_usage` (jsonDecode 37 lines); both are kept and each states its command.
- The Arabic file was written natively in one pass; a native-speaker read is advisable.
- Cleanup: server stopped, emulator killed (no qemu, no adb device), lab packages uninstalled, no setting changed (night mode no, font_scale 1.0, hide_error_dialogs null), scratch build data deleted at the end.
