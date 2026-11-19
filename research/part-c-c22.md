---
verified_on: 2026-11-19
---

# Part C, C22 `android/networking-retrofit-okhttp` (2026-11-19)

Repo reads were read-only at HEAD `53fe292` on `v3`, through `git grep` and `git show 53fe292:<path>` (not the working tree, which had the owner's unrelated uncommitted edits during the session; none of them was read or relied on). Counts and commands are in the snapshot key `network_client_usage`. Nothing was written outside `_study/native-academy/` and the scratchpad; no Flutter or Gradle command ran in the repo (the Dart twin ran in a scratch project, the Android lab in a scratch Gradle project, the Swift twin as one `swiftc` file).

## Pages opened (cited only these, final URLs)

Re-opened on 2026-11-19 with `curl -L` (user agent set) as a last pass over every URL in both lesson files: HTTP 200, 0 redirects, so each cited URL is its own final URL. Apple pages were fetched as DocC JSON (D-009) and cited by the human URL; all four returned 200 with 0 redirects (the `cancel()` page was fetched during research into `apple_foundation_urlsessiontask_cancel__.json`; the last-pass URL rewrite for the parenthesised name was wrong, so that one is covered by the research fetch, not by the last pass).

| URL | Facts used |
|---|---|
| lysine.dev/okhttp/ | project root; OkHttp and Retrofit moved from `square.github.io` to `lysine.dev`, repositories to the `lysine-dev` GitHub organisation |
| .../okhttp/features/interceptors/ | application vs network interceptors, the properties of each, `proceed` more than once, closing earlier response bodies |
| .../okhttp/features/calls/ | `execute()` vs `enqueue()`, dispatcher policy applies to asynchronous calls, cancel, the four timeouts, "no timeout for complete calls" by default |
| .../okhttp/features/connections/ | address and route, `ConnectionPool`, reuse of HTTP/1.x connections |
| .../okhttp/features/caching/ | cache is optional and off by default, `Cache(directory, maxSize)`, conditional requests |
| .../okhttp/features/https/ | TLS versions, `ConnectionSpec`, certificate pinning, custom trust (read only, nothing run) |
| .../okhttp/recipes/ | recipe style examples for calls, headers and auth |
| .../okhttp/changelogs/changelog/ | 5.x releases and dates, 5.5.0 Encrypted Client Hello option and its TLS-stack requirement, 5.5.1 |
| .../okhttp/5.x/okhttp/okhttp3/-ok-http-client/ | defaults for connect, read and write timeouts, `callTimeout`, `retryOnConnectionFailure`, `newBuilder()` sharing |
| .../okhttp/5.x/okhttp/okhttp3/-authenticator/ | contract: follow-up request or null, check prior attempts |
| .../okhttp/5.x/logging-interceptor/.../-http-logging-interceptor/ | levels NONE, BASIC, HEADERS, BODY, `redactHeader`, log format not stable |
| .../okhttp/5.x/mockwebserver3/.../-mock-web-server/ | `mockwebserver3` package, `enqueue`, `takeRequest` |
| .../retrofit/ | introduction: interface plus annotations |
| .../retrofit/declarations/ | the eight HTTP annotations, Kotlin `suspend` returning body or `Response`, `HttpException` for non-2xx, callbacks on the main thread on Android |
| github.com/lysine-dev/retrofit/blob/trunk/CHANGELOG.md | 2.6.0 suspend support, 3.0.0 (2025-05-15) with OkHttp 4.12 |
| developer.android.com/privacy-and-security/security-config | cleartext off by default from API 28, `domain-config`, `cleartextTrafficPermitted`, debug overrides |
| developer.android.com/develop/connectivity/network-ops/connecting | `INTERNET` is a normal permission, blocking network call on main throws `NetworkOnMainThreadException` |
| pub.dev/packages/dio | interceptors, cancellation, timeouts listed as features |
| pub.dev/documentation/dio/latest/dio/CancelToken-class.html | `CancelToken`, `cancel`, `isCancelled` |
| pub.dev/documentation/dio/latest/dio/DioException-class.html | `DioExceptionType` values |
| pub.dev/packages/retrofit | Dart `retrofit` is a generator for Dio clients, different from the Android library |
| developer.apple.com/documentation/foundation/urlsession | session and task model (DocC JSON) |
| .../urlsessionconfiguration/timeoutintervalforrequest | wait for more data, timer resets on new data, default 60 s (DocC JSON) |
| .../urlsessionconfiguration/timeoutintervalforresource | whole-resource timeout, default 7 days (DocC JSON) |
| .../urlsessiontask/cancel() | cancelling a task (DocC JSON) |

Opened during research but **not cited**: `pub.dev/packages/http`, `github.com/lysine-dev/okhttp`, `lysine.dev/retrofit/3.x/retrofit/`, `.../converter-gson/`, `.../configuration/`, `.../download/`, `.../okhttp/features/events/`, the Apple `urlcache`, `urlsessionconfiguration` and `urlerror` pages.

**Pages that returned 404 and are not cited:** `square.github.io/retrofit/` and `square.github.io/okhttp/` (moved to lysine.dev; the lesson says so), `developer.android.com/.../asynchronous/kotlin-coroutines`, `developer.android.com/privacy-and-security/risks/unprotected-cleartext`, `dart.dev/libraries/async/futures-async-await`.

## Versions chosen (rule: newest stable release at least 14 days old on 2026-11-19)

| Library | Chosen | Date | Note |
|---|---|---|---|
| Retrofit and `converter-gson` | 3.0.0 | 2025-05-15 | newest stable; declares OkHttp 4.12.0 but Gradle resolved 5.5.1 (`okhttp:4.12.0 -> 5.5.1`) |
| OkHttp (`okhttp-bom`, `logging-interceptor`, `mockwebserver3`) | 5.5.1 | 2026-10-22 | changelog and Maven Central |
| kotlinx.coroutines | 1.10.2 | not date-checked | |
| AAR metadata `minCompileSdk` of `okhttp-android` | 5.3.2 = 1, 5.4.0 = 36, 5.5.0 and 5.5.1 = 37 | read from the AAR in Maven Central | the reason the lab needed `compileSdk` 37 and AGP 9.1 or newer |

Toolchain reused from C20/C21: Gradle 9.7.1, AGP 9.2.1 with `android.builtInKotlin=false` and `android.newDsl=false`, Kotlin plugin 2.3.20, JDK 21, `compileSdk` 37. Gradle ran with `--no-daemon`, a scratch `GRADLE_USER_HOME` and `GRADLE_RO_DEP_CACHE` pointing to the owner's cache (read-only).

## Real (run or built)

Lab (scratchpad `c22lab`, one module, two flavors `strict` and `open`) on emulator `Medium_Phone_API_37.0` (Android 17), every adb with `-s emulator-5554`. A local Python server (`c22server.py`, fake tokens only) was reached at `10.0.2.2`. Logs are in the scratchpad `c22logs/`.

- First build on AGP 8.13.2 and `compileSdk` 36 failed in `checkStrictDebugAarMetadata` (okhttp-android 5.5.1 needs 37). Rebuilt on the C20 toolchain: succeeded.
- Cleartext: `strict` flavor threw `UnknownServiceException: CLEARTEXT communication to 10.0.2.2 not permitted by network security policy` in 321 ms with nothing at the server; `open` flavor (domain-config for `10.0.2.2`) returned 200.
- Defaults of a bare `OkHttpClient()`, interceptor order (302 redirect, cache hit with no network line), four timeout scenarios, cache sequence of five calls (ETag, 304, `no-cache` on the request), connection reuse by client port plus `evictAll`, dispatcher peak with `execute()` vs `enqueue()` at 5 and 2 per host.
- Retrofit: suspend body, suspend `Response`, `Call` with `enqueue`, 404 as `HttpException` and as value, error-body parsing with Gson, thread names, `NetworkOnMainThreadException` from `execute()` on main.
- Cancellation of a coroutine at 500 ms and of a streaming call (server saw `BrokenPipeError` on its next write).
- Authenticator: single-flight (1 refresh, all 200), naive (3 refreshes, one 401), always-401 with the guard (stopped after one refresh) and without (`Too many follow-up requests: 21`, 22 refreshes).
- Retry interceptor honoring `Retry-After`; no retry without it (503 returned as is).
- `HttpLoggingInterceptor` at HEADERS with and without `redactHeader("Authorization")`.
- Six JVM tests with `mockwebserver3` passed.
- Dart twin: `dart run` with Dio 5.x against the same server (`dart.txt`); `dart analyze` clean. The parallel-refresh race differed between runs (one unhandled 401, one run with 3 refreshes and all 200).
- Swift twin: one `swiftc` file run on the macOS host (`swift.txt`), also type-checked in Swift 6 mode. This is a host tool, not an iPhone and not an app, so App Transport Security was not exercised.

## Docs only (marked with `<Verify />` or listed in the "not verified" callout)

TLS, pinning and custom trust; HTTP/2; request and response size limits; WebSockets and SSE; real `@Streaming` downloads, multipart and progress; converters other than Gson; R8 and ProGuard rules; `HttpLoggingInterceptor` at BODY; `retryOnConnectionFailure` on a truly dropped connection; DNS and Encrypted Client Hello; Android versions below 17; the Dart `retrofit` and `dio_cache_interceptor` packages; URLSession and ATS inside an app on a device; the combined condensed Android client in the tab (its parts ran separately).

## Open issues and notes

- `repo-snapshot.yaml` key `network_setup` (read at `c98f438`) disagrees with the new key `network_client_usage` (read at `53fe292`) on `usesCleartextTraffic` and the count of cleartext domains. I left the older key unchanged; the lesson cites only the new one.
- No Authenticator equivalent was found in the Dio pages read; the lesson hedges ("I did not find") rather than claiming none exists.
- Retrofit 3.0.0 declares OkHttp 4.12.0 while the lab ran on 5.5.1 through Gradle's resolution; the lesson says so.
- The machine was loaded and the emulator slow: timings are ordering evidence, not benchmarks.
- Cleanup: mock server stopped, emulator shut down, lab packages uninstalled, scratch build data deleted.
