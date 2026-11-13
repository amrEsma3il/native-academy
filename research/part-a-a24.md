# A24 `fundamentals/api-design-auth-pagination`: research notes

Written 2026-11-13. Lesson files: `src/content/docs/{en,ar}/fundamentals/api-design-auth-pagination.mdx`.

## Sources opened (all verified_on 2026-11-13)
- RFC 9110 (June 2022): 401 must send `WWW-Authenticate`; 503 may send `Retry-After` (HTTP-date or delay-seconds); idempotent methods are PUT, DELETE and the safe methods.
- RFC 6749 (October 2012), section 6: refresh; the server MAY issue a new refresh token and the client MUST then discard the old one.
- RFC 6750 (October 2012): the `invalid_token` error value.
- RFC 9457 (July 2023): problem details, `application/problem+json`, members type, title, status, detail, instance.
- OkHttp `Authenticator.kt` (GitHub raw): follow-up request with credentials or null; give up if the request already tried to authenticate. OkHttp `OkHttpClient.kt`: `retryOnConnectionFailure` defaults to true; a 503 is not retried. The Dokka pages for OkHttp 5.x returned 404, so the GitHub source is cited.
- Android Keystore page; `EncryptedSharedPreferences` reference (deprecated; not for Auto Backup); Android Paging library overview.
- Apple DocC JSON: Keychain Services, URLSession.
- pub.dev Dio page (QueuedInterceptor exists).
- MDN 429; AWS Builders' Library "Timeouts, retries, and backoff with jitter"; Stripe idempotent requests.
- IETF datatracker `draft-ietf-httpapi-idempotency-key-header`: an Internet-Draft (version -08 when opened), not an RFC.

## Snippets run (scratch lab, server on port 8090, killed after each run; nothing written outside `_study/native-academy/` except the scratchpad)
- `server.py` (Python 3.9.6): cursor and offset pagination, login, rotating refresh, `/me`, `/flaky`, `/orders` with `Idempotency-Key`.
- `client.dart` (Dart 3.12.2, `dart:io`), `Client.kt` (kotlinc 2.3.20, Java 21, `java.net.http`), `main.swift` (Swift 6.2.4, modes 5 and 6, URLSession). Scenarios `paginate`, `refresh`, `refresh naive`, `retry`: identical output in all four runs except the naive race loser (Dart and Swift 6: request B; Kotlin and Swift 5: request A).
- `drift.sh`, `idem.sh`, curl captures: offset page 2 after an insert is `[8, 7, 6]` (duplicate 8); after a delete of 9 it is `[6, 5, 4]` (item 7 skipped); the cursor page after the same delete is `[7, 6, 5]`.
- Correction to the brief: an insert causes a duplicate and a delete causes a skip, not the reverse.
- A bug found and fixed in the lab: Dart sent a chunked body, which the lab server does not read; fixed with `req.contentLength`. Swift 6 rejected `[String: Any]` in a `Sendable` struct; fixed by storing `Data`.

## Docs-only or unverified (labelled in the lesson)
- OkHttp `Authenticator` sketch: not compiled (needs OkHttp and a Gradle project). The `X-Retried` header is invented for the sketch.
- Paging 3, Android Keystore, EncryptedSharedPreferences, iOS Keychain: docs-only, nothing run.
- Dio built-in retry behaviour: not opened, so the lesson makes no claim. Concept rows carry `verify` flags for flutter (pagination, retry, idempotency), ios (pagination, token refresh, retry, idempotency, error shape) and android (idempotency, error shape).
- iOS bearer-token refresh: no Apple page opened that describes it; `<Verify />` in the iOS tab.
- Printed texts (curl lines, HTTP/1.0, error strings, retry waits, race outcome) are stated in the lesson as one-run observations, not guaranteed.

## Repo facts (read-only, HEAD dbfe535, snapshot key `api_design_usage`)
- `git grep -nE 'Authorization|Bearer|refreshToken|Idempotency|Retry-After' -- lib`: no hits outside Firebase options and one Quran data file.
- `git grep -n queryParameters -- lib`: the memorial repository and the iTunes version check only.
- `lib/core/network/dio_client.dart`, `network_service.dart`, `lib/core/errors/network_exceptions.dart`, `lib/core/utilits/models/error_model.dart` read for the status mapping.

## Concept ids added (data.yaml)
`api-pagination`, `token-refresh`, `retry-backoff`, `idempotency-key`, `error-body-shape`. Reused: `secure-storage`, `http-client`, `typed-failure`. Snapshot key added: `api_design_usage`.
